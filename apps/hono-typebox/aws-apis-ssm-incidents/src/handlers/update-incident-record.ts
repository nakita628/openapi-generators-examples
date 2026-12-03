import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  NotificationTargetItemSchema,
} from '../components'

export const updateIncidentRecordHandler = new Hono().post(
  '/updateIncidentRecord',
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
      arn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description: 'The Amazon Resource Name (ARN) of the incident record you are updating.',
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
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ),
      impact: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 5,
          description:
            '<p>Defines the impact of the incident to customers and applications. If you provide an impact for an incident, it overwrites the impact provided by the response plan.</p> <p class="title"> <b>Possible impacts:</b> </p> <ul> <li> <p> <code>1</code> - Critical impact, full application failure that impacts many to all customers. </p> </li> <li> <p> <code>2</code> - High impact, partial application failure with impact to many customers.</p> </li> <li> <p> <code>3</code> - Medium impact, the application is providing reduced service to customers.</p> </li> <li> <p> <code>4</code> - Low impact, customer aren\'t impacted by the problem yet.</p> </li> <li> <p> <code>5</code> - No impact, customers aren\'t currently impacted but urgent action is needed to avoid impact.</p> </li> </ul>',
        }),
      ),
      notificationTargets: Type.Optional(
        Type.Array(NotificationTargetItemSchema, {
          minItems: 0,
          maxItems: 10,
          description:
            '<p>The Amazon SNS targets that Incident Manager notifies when a client updates an incident.</p> <p>Using multiple SNS topics creates redundancy in the event that a Region is down during the incident.</p>',
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('OPEN'), Type.Literal('RESOLVED')], {
          description:
            'The status of the incident. Possible statuses are <code>Open</code> or <code>Resolved</code>.',
        }),
      ),
      summary: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 8000,
          description: 'A longer description of what occurred during the incident.',
        }),
      ),
      title: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 200,
          description: 'A brief description of the incident.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
