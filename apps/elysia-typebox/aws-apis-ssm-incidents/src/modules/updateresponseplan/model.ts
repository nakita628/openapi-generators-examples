import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  IntegrationSchema,
  NotificationTargetItemSchema,
  SsmContactsArnSchema,
  TagValueSchema,
} from '../../components/schemas'

export const UpdateresponseplanModel = {
  UpdateResponsePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResponsePlanBody: t.Object({
    actions: t.Optional(
      t.Array(ActionSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'The actions that this response plan takes at the beginning of an incident.',
      }),
    ),
    arn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description: 'The Amazon Resource Name (ARN) of the response plan.',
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
          'A token ensuring that the operation is called only once with the specified details.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          "The long format name of the response plan. The display name can't contain spaces.",
      }),
    ),
    engagements: t.Optional(
      t.Array(SsmContactsArnSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
      }),
    ),
    incidentTemplateDedupeString: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description:
          'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
      }),
    ),
    incidentTemplateImpact: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5,
        description:
          '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
      }),
    ),
    incidentTemplateNotificationTargets: t.Optional(
      t.Array(NotificationTargetItemSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          'The Amazon SNS targets that are notified when updates are made to an incident.',
      }),
    ),
    incidentTemplateSummary: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 8000,
        description:
          "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
      }),
    ),
    incidentTemplateTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
      }),
    ),
    incidentTemplateTitle: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: "The short format name of the incident. The title can't contain spaces.",
      }),
    ),
    integrations: t.Optional(
      t.Array(IntegrationSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'Information about third-party services integrated into the response plan.',
      }),
    ),
  }),
} as const

export type UpdateresponseplanModel = {
  [k in keyof typeof UpdateresponseplanModel]: UnwrapSchema<(typeof UpdateresponseplanModel)[k]>
}
