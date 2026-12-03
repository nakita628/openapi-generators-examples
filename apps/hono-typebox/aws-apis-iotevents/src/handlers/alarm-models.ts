import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  SimpleRuleSchema,
  NotificationActionsSchema,
  AlarmActionsSchema,
  InitializationConfigurationSchema,
  AcknowledgeFlowSchema,
} from '../components'

export const alarmModelsHandler = new Hono()
  .get(
    '/alarm-models',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarm-models',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        alarmModelName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
          description:
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
        }),
        alarmModelDescription: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'A description that tells you what the alarm model detects.',
          }),
        ),
        roleArn: Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          }),
        ),
        key: Type.Optional(
          Type.String({
            pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
            minLength: 1,
            maxLength: 128,
            description:
              'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          }),
        ),
        severity: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
        ),
        alarmRule: Type.Object(
          {
            simpleRule: Type.Optional(
              Type.Intersect([
                SimpleRuleSchema,
                Type.Any({
                  description:
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                }),
              ]),
            ),
          },
          { description: 'Defines when your alarm is invoked.' },
        ),
        alarmNotification: Type.Optional(
          Type.Object(
            {
              notificationActions: Type.Optional(
                Type.Intersect([
                  NotificationActionsSchema,
                  Type.Any({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about one or more notification actions.' },
          ),
        ),
        alarmEventActions: Type.Optional(
          Type.Object(
            {
              alarmActions: Type.Optional(
                Type.Intersect([
                  AlarmActionsSchema,
                  Type.Any({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about one or more alarm actions.' },
          ),
        ),
        alarmCapabilities: Type.Optional(
          Type.Object(
            {
              initializationConfiguration: Type.Optional(
                Type.Intersect([
                  InitializationConfigurationSchema,
                  Type.Any({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
                ]),
              ),
              acknowledgeFlow: Type.Optional(
                Type.Intersect([
                  AcknowledgeFlowSchema,
                  Type.Any({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
                ]),
              ),
            },
            { description: 'Contains the configuration information of alarm state changes.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alarm-models/:alarmModelName',
    tbValidator(
      'param',
      Type.Object({
        alarmModelName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ version: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarm-models/:alarmModelName',
    tbValidator(
      'param',
      Type.Object({
        alarmModelName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        alarmModelDescription: Type.Optional(
          Type.String({ maxLength: 128, description: 'The description of the alarm model.' }),
        ),
        roleArn: Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
        }),
        severity: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
        ),
        alarmRule: Type.Object(
          {
            simpleRule: Type.Optional(
              Type.Intersect([
                SimpleRuleSchema,
                Type.Any({
                  description:
                    'A rule that compares an input property value to a threshold value with a comparison operator.',
                }),
              ]),
            ),
          },
          { description: 'Defines when your alarm is invoked.' },
        ),
        alarmNotification: Type.Optional(
          Type.Object(
            {
              notificationActions: Type.Optional(
                Type.Intersect([
                  NotificationActionsSchema,
                  Type.Any({
                    description:
                      'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about one or more notification actions.' },
          ),
        ),
        alarmEventActions: Type.Optional(
          Type.Object(
            {
              alarmActions: Type.Optional(
                Type.Intersect([
                  AlarmActionsSchema,
                  Type.Any({
                    description:
                      'Specifies one or more supported actions to receive notifications when the alarm state changes.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about one or more alarm actions.' },
          ),
        ),
        alarmCapabilities: Type.Optional(
          Type.Object(
            {
              initializationConfiguration: Type.Optional(
                Type.Intersect([
                  InitializationConfigurationSchema,
                  Type.Any({
                    description:
                      'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
                  }),
                ]),
              ),
              acknowledgeFlow: Type.Optional(
                Type.Intersect([
                  AcknowledgeFlowSchema,
                  Type.Any({
                    description: 'Specifies whether to get notified for alarm state changes.',
                  }),
                ]),
              ),
            },
            { description: 'Contains the configuration information of alarm state changes.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alarm-models/:alarmModelName',
    tbValidator(
      'param',
      Type.Object({
        alarmModelName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alarm-models/:alarmModelName/versions',
    tbValidator(
      'param',
      Type.Object({
        alarmModelName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
