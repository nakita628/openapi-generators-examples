import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        StackSetName: v.pipe(
          v.string(),
          v.regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        ),
        StackIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackIdSchema),
          ),
        ),
        StackIdsUrl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(s3:\/\/|http(s?):\/\/).+/),
            v.minCodePoints(1),
            v.maxCodePoints(5120),
          ),
        ),
        OrganizationalUnitIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OrganizationalUnitIdSchema),
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(RegionSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(100),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ImportStacksToStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('ImportStacksToStackSet'), Version: v.literal('2010-05-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
