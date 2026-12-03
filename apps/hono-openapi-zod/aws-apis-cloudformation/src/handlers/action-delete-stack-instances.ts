import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidOperationExceptionSchema,
  AccountSchema,
  AccountsUrlSchema,
  AccountFilterTypeSchema,
  RegionSchema,
  RegionConcurrencyTypeSchema,
  StackSetNotFoundExceptionSchema,
  OperationInProgressExceptionSchema,
  OperationIdAlreadyExistsExceptionSchema,
  StaleRequestExceptionSchema,
  DeleteStackInstancesOutputSchema,
  OrganizationalUnitIdSchema,
} from '../components'

export const actionDeleteStackInstancesHandler = new Hono()
  .get(
    '/#Action=DeleteStackInstances',
    describeRoute({
      operationId: 'GET_DeleteStackInstances',
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteStackInstancesOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '482': {
          description: 'OperationIdAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(OperationIdAlreadyExistsExceptionSchema) } },
        },
        '483': {
          description: 'StaleRequestException',
          content: { 'text/xml': { schema: resolver(StaleRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackSetName: z.string(),
        Accounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AccountSchema),
          )
          .exactOptional(),
        DeploymentTargets: z
          .object({
            Accounts: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AccountSchema),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                  }),
              )
              .exactOptional(),
            AccountsUrl: z
              .intersection(
                AccountsUrlSchema,
                z
                  .any()
                  .meta({
                    description: 'Returns the value of the <code>AccountsUrl</code> property.',
                  }),
              )
              .exactOptional(),
            OrganizationalUnitIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(OrganizationalUnitIdSchema),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                  }),
              )
              .exactOptional(),
            AccountFilterType: z
              .intersection(
                AccountFilterTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
          })
          .exactOptional(),
        Regions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RegionSchema),
        ),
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
        RetainStacks: z.stringbool(),
        OperationId: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('DeleteStackInstances'),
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
    '/#Action=DeleteStackInstances',
    describeRoute({
      operationId: 'POST_DeleteStackInstances',
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteStackInstancesOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '482': {
          description: 'OperationIdAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(OperationIdAlreadyExistsExceptionSchema) } },
        },
        '483': {
          description: 'StaleRequestException',
          content: { 'text/xml': { schema: resolver(StaleRequestExceptionSchema) } },
        },
        '484': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteStackInstances'), Version: z.literal('2010-05-15') }),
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
