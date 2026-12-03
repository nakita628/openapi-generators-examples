import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAlarmModelResponseSchema,
  TagSchema,
  SimpleRuleSchema,
  NotificationActionsSchema,
  AlarmActionsSchema,
  InitializationConfigurationSchema,
  AcknowledgeFlowSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DeleteAlarmModelResponseSchema,
  ResourceNotFoundExceptionSchema,
  DescribeAlarmModelResponseSchema,
  ListAlarmModelVersionsResponseSchema,
  ListAlarmModelsResponseSchema,
  UpdateAlarmModelResponseSchema,
} from '../components'

export const alarmModelsHandler = new Hono()
  .get(
    '/alarm-models',
    describeRoute({
      operationId: 'ListAlarmModels',
      description:
        'Lists the alarm models that you created. The operation returns only the metadata associated with each alarm model.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListAlarmModelsResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    '/alarm-models',
    describeRoute({
      operationId: 'CreateAlarmModel',
      description:
        'Creates an alarm model to monitor an AWS IoT Events input attribute. You can use the alarm to get notified when the value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/create-alarms.html">Create an alarm model</a> in the <i>AWS IoT Events Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateAlarmModelResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '482': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          ),
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A description that tells you what the alarm model detects.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          ),
        'key?': type('string')
          .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alarm-models/:alarmModelName',
    describeRoute({
      operationId: 'DescribeAlarmModel',
      description:
        "Retrieves information about an alarm model. If you don't specify a value for the <code>alarmModelVersion</code> parameter, the latest version is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeAlarmModelResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    '/alarm-models/:alarmModelName',
    describeRoute({
      operationId: 'UpdateAlarmModel',
      description:
        'Updates an alarm model. Any alarms that were created based on the previous version are deleted and then created again as new data arrives.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAlarmModelResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    validator(
      'json',
      type({
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The description of the alarm model.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alarm-models/:alarmModelName',
    describeRoute({
      operationId: 'DeleteAlarmModel',
      description:
        "Deletes an alarm model. Any alarm instances that were created based on this alarm model are also deleted. This action can't be undone.",
      responses: {
        '204': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteAlarmModelResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .get(
    '/alarm-models/:alarmModelName/versions',
    describeRoute({
      operationId: 'ListAlarmModelVersions',
      description:
        'Lists all the versions of an alarm model. The operation returns only the metadata associated with each alarm model version.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListAlarmModelVersionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
