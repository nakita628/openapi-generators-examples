import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  DedupeStringSchema,
  EmptyChatChannelSchema,
  ImpactSchema,
  IncidentSummarySchema,
  IncidentTitleSchema,
  IntegrationSchema,
  NotificationTargetSetSchema,
  SsmContactsArnSchema,
  TagMapSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreateresponseplanModel = {
  CreateResponsePlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateResponsePlanBody: t.Object({
    actions: t.Optional(
      t.Array(ActionSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'The actions that the response plan starts at the beginning of an incident.',
      }),
    ),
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
        description: 'The long format of the response plan name. This field can contain spaces.',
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
    incidentTemplate: t.Object(
      {
        dedupeString: t.Optional(t.Intersect([DedupeStringSchema, t.Unknown()])),
        impact: t.Optional(t.Intersect([ImpactSchema, t.Unknown()])),
        incidentTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
        notificationTargets: t.Optional(t.Intersect([NotificationTargetSetSchema, t.Unknown()])),
        summary: t.Optional(t.Intersect([IncidentSummarySchema, t.Unknown()])),
        title: t.Optional(t.Intersect([IncidentTitleSchema, t.Unknown()])),
      },
      {
        description:
          'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
      },
    ),
    integrations: t.Optional(
      t.Array(IntegrationSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'Information about third-party services integrated into the response plan.',
      }),
    ),
    name: t.String({
      pattern: '^[a-zA-Z0-9-_]*$',
      minLength: 1,
      maxLength: 200,
      description: "The short format name of the response plan. Can't include spaces.",
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'A list of tags that you are adding to the response plan.',
      }),
    ),
  }),
} as const

export type CreateresponseplanModel = {
  [k in keyof typeof CreateresponseplanModel]: UnwrapSchema<(typeof CreateresponseplanModel)[k]>
}
