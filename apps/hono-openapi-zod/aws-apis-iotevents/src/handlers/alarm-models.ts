import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
    validator(
      'json',
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          }),
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'A description that tells you what the alarm model detects.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          })
          .exactOptional(),
        key: z
          .string()
          .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          })
          .exactOptional(),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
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
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    validator('query', z.object({ version: z.string().min(1).max(128).exactOptional() })),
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
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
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
    validator(
      'json',
      z.object({
        alarmModelDescription: z
          .string()
          .max(128)
          .meta({ description: 'The description of the alarm model.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          }),
        severity: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          })
          .exactOptional(),
        alarmRule: z
          .object({
            simpleRule: z
              .intersection(
                SimpleRuleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A rule that compares an input property value to a threshold value with a comparison operator.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Defines when your alarm is invoked.' }),
        alarmNotification: z
          .object({
            notificationActions: z
              .intersection(
                NotificationActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more notification actions.' })
          .exactOptional(),
        alarmEventActions: z
          .object({
            alarmActions: z
              .intersection(
                AlarmActionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about one or more alarm actions.' })
          .exactOptional(),
        alarmCapabilities: z
          .object({
            initializationConfiguration: z
              .intersection(
                InitializationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
              )
              .exactOptional(),
            acknowledgeFlow: z
              .intersection(
                AcknowledgeFlowSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the configuration information of alarm state changes.' })
          .exactOptional(),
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
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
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
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
