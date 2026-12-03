import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const actionCreateStackSetHandler = new Hono()
  .get(
    '/#Action=CreateStackSet',
    describeRoute({
      operationId: 'GET_CreateStackSet',
      description: 'Creates a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateStackSetOutputSchema) } },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(NameAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: { 'text/xml': { schema: resolver(CreatedButModifiedExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackSetName: z.string(),
        Description: z.string().min(1).max(1024).exactOptional(),
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        StackId: z.string().exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  ParameterKey: z
                    .intersection(
                      ParameterKeySchema,
                      z
                        .any()
                        .meta({
                          description:
                            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                        }),
                    )
                    .exactOptional(),
                  ParameterValue: z
                    .intersection(
                      ParameterValueSchema,
                      z
                        .any()
                        .meta({ description: 'The input value associated with the parameter.' }),
                    )
                    .exactOptional(),
                  UsePreviousValue: z
                    .intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                        }),
                    )
                    .exactOptional(),
                  ResolvedValue: z
                    .intersection(
                      ParameterValueSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'The Parameter data type.' }),
            ),
          )
          .exactOptional(),
        Capabilities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CapabilitySchema),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).max(50),
          )
          .exactOptional(),
        AdministrationRoleARN: z.string().min(20).max(2048).exactOptional(),
        ExecutionRoleName: z
          .string()
          .regex(/[a-zA-Z_0-9+=,.@-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        PermissionModel: z.enum(['SERVICE_MANAGED', 'SELF_MANAGED']).exactOptional(),
        AutoDeployment: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                  }),
              )
              .exactOptional(),
            RetainStacksOnAccountRemoval: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
          })
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        ManagedExecution: z
          .object({
            Active: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          })
          .exactOptional(),
        Action: z.literal('CreateStackSet'),
        Version: z.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'text/xml': { schema: resolver(CreateStackSetOutputSchema) } },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(NameAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: { 'text/xml': { schema: resolver(CreatedButModifiedExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateStackSet'), Version: z.literal('2010-05-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
