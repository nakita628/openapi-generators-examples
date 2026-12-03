import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  ActionSchema,
  ChatbotSnsConfigurationSetSchema,
  EmptyChatChannelSchema,
  SsmContactsArnSchema,
  DedupeStringSchema,
  ImpactSchema,
  TagMapSchema,
  NotificationTargetSetSchema,
  IncidentSummarySchema,
  IncidentTitleSchema,
  IntegrationSchema,
} from '../components'

export const createResponsePlanHandler = new Hono().post(
  '/createResponsePlan',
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
          description: 'The actions that the response plan starts at the beginning of an incident.',
        }),
      ),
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
          description: 'The long format of the response plan name. This field can contain spaces.',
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
      incidentTemplate: Type.Object(
        {
          dedupeString: Type.Optional(
            Type.Intersect([
              DedupeStringSchema,
              Type.Any({
                description:
                  'Used to stop Incident Manager from creating multiple incident records for the same incident. ',
              }),
            ]),
          ),
          impact: Type.Optional(
            Type.Intersect([
              ImpactSchema,
              Type.Any({
                description: 'The impact of the incident on your customers and applications. ',
              }),
            ]),
          ),
          incidentTags: Type.Optional(
            Type.Intersect([
              TagMapSchema,
              Type.Any({
                description:
                  'Tags to assign to the template. When the <code>StartIncident</code> API action is called, Incident Manager assigns the tags specified in the template to the incident.',
              }),
            ]),
          ),
          notificationTargets: Type.Optional(
            Type.Intersect([
              NotificationTargetSetSchema,
              Type.Any({
                description:
                  'The Amazon SNS targets that are notified when updates are made to an incident.',
              }),
            ]),
          ),
          summary: Type.Optional(
            Type.Intersect([
              IncidentSummarySchema,
              Type.Any({
                description:
                  "The summary of the incident. The summary is a brief synopsis of what occurred, what's currently happening, and context.",
              }),
            ]),
          ),
          title: Type.Optional(
            Type.Intersect([
              IncidentTitleSchema,
              Type.Any({ description: 'The title of the incident. ' }),
            ]),
          ),
        },
        {
          description:
            'Basic details used in creating a response plan. The response plan is then used to create an incident record.',
        },
      ),
      integrations: Type.Optional(
        Type.Array(IntegrationSchema, {
          minItems: 0,
          maxItems: 1,
          description: 'Information about third-party services integrated into the response plan.',
        }),
      ),
      name: Type.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 1,
        maxLength: 200,
        description: "The short format name of the response plan. Can't include spaces.",
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: 'A list of tags that you are adding to the response plan.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
