import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EventsDescriptionBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const descriptionHandler = new Hono().post(
  '/description/generate',
  describeRoute({
    tags: ['Events'],
    summary: 'Generate description embedding',
    description:
      "**Access:** Admin role required.\n\nGenerates an embedding for an event's description.\n    Returns a success message or an error if the event is not found.",
    operationId: 'generate_description_embedding_description_generate_post',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(EventsDescriptionBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
