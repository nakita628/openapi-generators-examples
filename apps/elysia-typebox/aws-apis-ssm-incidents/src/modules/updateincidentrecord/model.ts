import { t, type UnwrapSchema } from 'elysia'
import {
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  NotificationTargetItemSchema,
} from '../../components/schemas'

export const UpdateincidentrecordModel = {
  UpdateIncidentRecordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIncidentRecordBody: t.Object({
    arn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
    }),
    chatChannel: t.Optional(
      t.Object(
        {
          chatbotSns: t.Optional(t.Intersect([ChatbotSnsConfigurationSetSchema, t.Unknown()])),
          empty: t.Optional(t.Intersect([EmptyChatChannelSchema, t.Unknown()])),
        },
        { description: 'The Chatbot chat channel used for collaboration during an incident.' },
      ),
    ),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that a client calls the operation only once with the specified details.',
      }),
    ),
    impact: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5,
        description:
          '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
      }),
    ),
    notificationTargets: t.Optional(
      t.Array(NotificationTargetItemSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['OPEN', 'RESOLVED'], {
        description:
          'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        default: undefined,
      }),
    ),
    summary: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 8000,
        description: 'A longer description of what occurred during the incident.',
      }),
    ),
    title: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: 'A brief description of the incident.',
      }),
    ),
  }),
} as const

export type UpdateincidentrecordModel = {
  [k in keyof typeof UpdateincidentrecordModel]: UnwrapSchema<(typeof UpdateincidentrecordModel)[k]>
}
