import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ConversationRecapResponseSchema, ErrorResponse } from '../components'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  describeRoute({
    tags: ['Basic'],
    summary: 'Retrieve conversation recap data',
    description:
      'Retrieve a recap of a conversation based on the specified object type and object ID. This endpoint provides a variety of insights related to the conversation, including summary, action items, questions asked, call stats, participants, and recording URL.',
    operationId: 'get-/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConversationRecapResponseSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [
      { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
      { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
      { oauth2: ['crm.schemas.contacts.read'] },
      { oauth2: ['crm.objects.contacts.read'] },
    ],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
