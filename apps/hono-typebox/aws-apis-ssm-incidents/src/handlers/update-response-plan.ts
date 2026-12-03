import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  SsmContactsArnSchema,
  IntegrationSchema,
  NotificationTargetItemSchema,
} from '../components'

export const updateResponsePlanHandler = new Hono().post(
  '/updateResponsePlan',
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
      actions: Type.Optional(
        Type.Array(ActionSchema, {
          minItems: 0,
          maxItems: 1,
          description: 'The actions that this response plan takes at the beginning of an incident.',
        }),
      ),
      arn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description: 'The Amazon Resource Name (ARN) of the response plan.',
      }),
      chatChannel: Type.Optional(
        Type.Object(
          {
            chatbotSns: Type.Optional(
              Type.Intersect([
                ChatbotSnsConfigurationSetSchema,
                Type.Any({
                  description:
                    'The Amazon SNS targets that Chatbot uses to notify the chat channel of updates to an incident. You can also make updates to the incident through the chat channel by using the Amazon SNS topics. ',
                }),
              ]),
            ),
            empty: Type.Optional(
              Type.Intersect([
                EmptyChatChannelSchema,
                Type.Any({
                  description:
                    'Used to remove the chat channel from an incident record or response plan.',
                }),
              ]),
            ),
          },
          { description: 'The Chatbot chat channel used for collaboration during an incident.' },
        ),
      ),
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token ensuring that the operation is called only once with the specified details.',
        }),
      ),
      displayName: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 200,
          description:
            "The long format name of the response plan. The display name can't contain spaces.",
        }),
      ),
      engagements: Type.Optional(
        Type.Array(SsmContactsArnSchema, {
          minItems: 0,
          maxItems: 5,
          description:
            'The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan engages during an incident.',
        }),
      ),
      incidentTemplateDedupeString: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description:
            'The string Incident Manager uses to prevent duplicate incidents from being created by the same incident in the same account.',
        }),
      ),
      incidentTemplateImpact: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description:
            '<p>Defines the impact to the customers. Providing an impact overwrites the impact provided by a response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>5</code> - Severe impact</p> </li> <li> <p> <code>4</code> - High impact</p> </li> <li> <p> <code>3</code> - Medium impact</p> </li> <li> <p> <code>2</code> - Low impact</p> </li> <li> <p> <code>1</code> - No impact</p> </li> </ul>',
        }),
      ),
      incidentTemplateNotificationTargets: Type.Optional(
        Type.Array(NotificationTargetItemSchema, {
          minItems: 0,
          maxItems: 10,
          description:
            'The Amazon SNS targets that are notified when updates are made to an incident.',
        }),
      ),
      incidentTemplateSummary: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 8000,
          description:
            "A brief summary of the incident. This typically contains what has happened, what's currently happening, and next steps.",
        }),
      ),
      incidentTemplateTags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident. To call this action, you must also have permission to call the <code>TagResource</code> API action for the incident record resource.',
        }),
      ),
      incidentTemplateTitle: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 200,
          description: "The short format name of the incident. The title can't contain spaces.",
        }),
      ),
      integrations: Type.Optional(
        Type.Array(IntegrationSchema, {
          minItems: 0,
          maxItems: 1,
          description: 'Information about third-party services integrated into the response plan.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
