import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidOperationExceptionSchema,
  CapabilitySchema,
  TagSchema,
  AccountSchema,
  AccountListSchema,
  AccountsUrlSchema,
  OrganizationalUnitIdListSchema,
  AccountFilterTypeSchema,
  RegionSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
  StackSetNotFoundExceptionSchema,
  OperationInProgressExceptionSchema,
  OperationIdAlreadyExistsExceptionSchema,
  StaleRequestExceptionSchema,
  StackInstanceNotFoundExceptionSchema,
  UpdateStackSetOutputSchema,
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

export const actionUpdateStackSetHandler = new Hono()
  .get(
    '/#Action=UpdateStackSet',
    describeRoute({
      operationId: 'GET_UpdateStackSet',
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StackSetNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationIdAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationIdAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'StaleRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleRequestExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidOperationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)) },
          },
        },
        '485': {
          description: 'StackInstanceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StackInstanceNotFoundExceptionSchema)),
            },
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
          UsePreviousTemplate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          OperationPreferences: Type.Optional(
            Type.Object(
              {
                RegionConcurrencyType: Type.Optional(
                  Type.Intersect([
                    RegionConcurrencyTypeSchema,
                    Type.Any({
                      description:
                        'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    }),
                  ]),
                ),
                RegionOrder: Type.Optional(
                  Type.Intersect([
                    RegionListSchema,
                    Type.Any({
                      description:
                        'The order of the Regions where you want to perform the stack operation.',
                    }),
                  ]),
                ),
                FailureToleranceCount: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    }),
                  ]),
                ),
                FailureTolerancePercentage: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 100,
                        () => 'must be <= 100',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    }),
                  ]),
                ),
                MaxConcurrentCount: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    }),
                  ]),
                ),
                MaxConcurrentPercentage: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 100,
                        () => 'must be <= 100',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
              },
            ),
          ),
          AdministrationRoleARN: Type.Optional(Type.String({ minLength: 20, maxLength: 2048 })),
          ExecutionRoleName: Type.Optional(
            Type.String({ pattern: '[a-zA-Z_0-9+=,.@-]+', minLength: 1, maxLength: 64 }),
          ),
          DeploymentTargets: Type.Optional(
            Type.Object(
              {
                Accounts: Type.Optional(
                  Type.Intersect([
                    AccountListSchema,
                    Type.Any({
                      description:
                        'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                    }),
                  ]),
                ),
                AccountsUrl: Type.Optional(
                  Type.Intersect([
                    AccountsUrlSchema,
                    Type.Any({
                      description: 'Returns the value of the <code>AccountsUrl</code> property.',
                    }),
                  ]),
                ),
                OrganizationalUnitIds: Type.Optional(
                  Type.Intersect([
                    OrganizationalUnitIdListSchema,
                    Type.Any({
                      description:
                        'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                    }),
                  ]),
                ),
                AccountFilterType: Type.Optional(
                  Type.Intersect([
                    AccountFilterTypeSchema,
                    Type.Any({
                      description:
                        '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
              },
            ),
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
          OperationId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
          ),
          Accounts: Type.Optional(Type.Array(AccountSchema)),
          Regions: Type.Optional(Type.Array(RegionSchema)),
          CallAs: Type.Optional(
            Type.Union([Type.Literal('SELF'), Type.Literal('DELEGATED_ADMIN')]),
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
          Action: Type.Literal('UpdateStackSet'),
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
    '/#Action=UpdateStackSet',
    describeRoute({
      operationId: 'POST_UpdateStackSet',
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UpdateStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StackSetNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationIdAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationIdAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'StaleRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleRequestExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidOperationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)) },
          },
        },
        '485': {
          description: 'StackInstanceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StackInstanceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UpdateStackSet'),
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
