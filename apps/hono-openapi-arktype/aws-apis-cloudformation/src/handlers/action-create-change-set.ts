import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateChangeSetOutputSchema,
  CapabilitySchema,
  ResourceTypeSchema,
  NotificationARNSchema,
  TagSchema,
  ResourceToImportSchema,
  AlreadyExistsExceptionSchema,
  InsufficientCapabilitiesExceptionSchema,
  LimitExceededExceptionSchema,
  ParameterKeySchema,
  ParameterValueSchema,
  RollbackTriggerSchema,
} from '../components'

export const actionCreateChangeSetHandler = new Hono()
  .get(
    '/#Action=CreateChangeSet',
    describeRoute({
      operationId: 'GET_CreateChangeSet',
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateChangeSetOutputSchema) } },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: { 'text/xml': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientCapabilitiesException',
          content: { 'text/xml': { schema: resolver(InsufficientCapabilitiesExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'UsePreviousTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'ParameterKey?': type(ParameterKeySchema).and(
                type('unknown').describe(
                  "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                ),
              ),
              'ParameterValue?': type(ParameterValueSchema).and(
                type('unknown').describe('The input value associated with the parameter.'),
              ),
              'UsePreviousValue?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                ),
              ),
              'ResolvedValue?': type(ParameterValueSchema).and(
                type('unknown').describe(
                  'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                ),
              ),
            }).describe('The Parameter data type.'),
          ).array(),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'ResourceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceTypeSchema).array(),
        ),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'RollbackConfiguration?': type({
          'RollbackTriggers?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(RollbackTriggerSchema).array()).and(type('unknown[] <= 5')),
            ),
          ).and(
            type('unknown').describe(
              "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
            ),
          ),
          'MonitoringTimeInMinutes?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0 & number.integer <= 180'),
          ).and(
            type('unknown').describe(
              '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
            ),
          ),
        }).describe(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
        'NotificationARNs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'ChangeSetType?': "'CREATE' | 'UPDATE' | 'IMPORT'",
        'ResourcesToImport?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ResourceToImportSchema).array()).and(type('unknown[] <= 200')),
        ),
        'IncludeNestedStacks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'OnStackFailure?': "'DO_NOTHING' | 'ROLLBACK' | 'DELETE'",
        Action: "'CreateChangeSet'",
        Version: "'2010-05-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateChangeSet',
    describeRoute({
      operationId: 'POST_CreateChangeSet',
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateChangeSetOutputSchema) } },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: { 'text/xml': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientCapabilitiesException',
          content: { 'text/xml': { schema: resolver(InsufficientCapabilitiesExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateChangeSet'", Version: "'2010-05-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
