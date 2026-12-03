import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  RegionSchema,
  RegionConcurrencyTypeSchema,
  StackSetNotFoundExceptionSchema,
  OperationInProgressExceptionSchema,
  OperationIdAlreadyExistsExceptionSchema,
  StaleRequestExceptionSchema,
  ImportStacksToStackSetOutputSchema,
  StackIdSchema,
  OrganizationalUnitIdSchema,
  StackNotFoundExceptionSchema,
} from '../components'

export const actionImportStacksToStackSetHandler = new Hono()
  .get(
    '/#Action=ImportStacksToStackSet',
    describeRoute({
      operationId: 'GET_ImportStacksToStackSet',
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportStacksToStackSetOutputSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '483': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '484': {
          description: 'OperationIdAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(OperationIdAlreadyExistsExceptionSchema) } },
        },
        '485': {
          description: 'StackNotFoundException',
          content: { 'text/xml': { schema: resolver(StackNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'StaleRequestException',
          content: { 'text/xml': { schema: resolver(StaleRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackSetName: z
          .string()
          .regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        StackIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StackIdSchema),
          )
          .exactOptional(),
        StackIdsUrl: z
          .string()
          .regex(/(s3:\/\/|http(s?):\/\/).+/)
          .min(1)
          .max(5120)
          .exactOptional(),
        OrganizationalUnitIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OrganizationalUnitIdSchema),
          )
          .exactOptional(),
        OperationPreferences: z
          .object({
            RegionConcurrencyType: z
              .intersection(
                RegionConcurrencyTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                  }),
              )
              .exactOptional(),
            RegionOrder: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RegionSchema),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The order of the Regions where you want to perform the stack operation.',
                  }),
              )
              .exactOptional(),
            FailureToleranceCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                  }),
              )
              .exactOptional(),
            FailureTolerancePercentage: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(100),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                  }),
              )
              .exactOptional(),
            MaxConcurrentCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                  }),
              )
              .exactOptional(),
            MaxConcurrentPercentage: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                ),
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
          })
          .exactOptional(),
        OperationId: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('ImportStacksToStackSet'),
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
    '/#Action=ImportStacksToStackSet',
    describeRoute({
      operationId: 'POST_ImportStacksToStackSet',
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportStacksToStackSetOutputSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '483': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '484': {
          description: 'OperationIdAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(OperationIdAlreadyExistsExceptionSchema) } },
        },
        '485': {
          description: 'StackNotFoundException',
          content: { 'text/xml': { schema: resolver(StackNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'StaleRequestException',
          content: { 'text/xml': { schema: resolver(StaleRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ImportStacksToStackSet'), Version: z.literal('2010-05-15') }),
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
