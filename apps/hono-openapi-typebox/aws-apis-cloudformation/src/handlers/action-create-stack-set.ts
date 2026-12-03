import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CapabilitySchema,
  TagSchema,
  LimitExceededExceptionSchema,
  CreateStackSetOutputSchema,
  NameAlreadyExistsExceptionSchema,
  CreatedButModifiedExceptionSchema,
  ParameterKeySchema,
  ParameterValueSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionCreateStackSetHandler = new Hono()
  .get(
    '/#Action=CreateStackSet',
    describeRoute({
      operationId: 'GET_CreateStackSet',
      description: 'Creates a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NameAlreadyExistsExceptionSchema)) },
          },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreatedButModifiedExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          StackSetName: Type.String(),
          Description: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
          TemplateBody: Type.Optional(Type.String({ minLength: 1 })),
          TemplateURL: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
          StackId: Type.Optional(Type.String()),
          Parameters: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  ParameterKey: Type.Optional(
                    Type.Intersect([
                      ParameterKeySchema,
                      Type.Any({
                        description:
                          "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                      }),
                    ]),
                  ),
                  ParameterValue: Type.Optional(
                    Type.Intersect([
                      ParameterValueSchema,
                      Type.Any({ description: 'The input value associated with the parameter.' }),
                    ]),
                  ),
                  UsePreviousValue: Type.Optional(
                    Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                      }),
                    ]),
                  ),
                  ResolvedValue: Type.Optional(
                    Type.Intersect([
                      ParameterValueSchema,
                      Type.Any({
                        description:
                          'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                      }),
                    ]),
                  ),
                },
                { description: 'The Parameter data type.' },
              ),
            ),
          ),
          Capabilities: Type.Optional(Type.Array(CapabilitySchema)),
          Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
          AdministrationRoleARN: Type.Optional(Type.String({ minLength: 20, maxLength: 2048 })),
          ExecutionRoleName: Type.Optional(
            Type.String({ pattern: '[a-zA-Z_0-9+=,.@-]+', minLength: 1, maxLength: 64 }),
          ),
          PermissionModel: Type.Optional(
            Type.Union([Type.Literal('SERVICE_MANAGED'), Type.Literal('SELF_MANAGED')]),
          ),
          AutoDeployment: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                    }),
                  ]),
                ),
                RetainStacksOnAccountRemoval: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
              },
            ),
          ),
          CallAs: Type.Optional(
            Type.Union([Type.Literal('SELF'), Type.Literal('DELEGATED_ADMIN')]),
          ),
          ClientRequestToken: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
          ),
          ManagedExecution: Type.Optional(
            Type.Object(
              {
                Active: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
              },
            ),
          ),
          Action: Type.Literal('CreateStackSet'),
          Version: Type.Literal('2010-05-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateStackSet',
    describeRoute({
      operationId: 'POST_CreateStackSet',
      description: 'Creates a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NameAlreadyExistsExceptionSchema)) },
          },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreatedButModifiedExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateStackSet'),
          Version: Type.Literal('2010-05-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
