import { Elysia } from 'elysia'
import {
  EventsDescriptionBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { DescriptionModel } from './model'

export const description = new Elysia()
  .model({
    EventsDescriptionBody: EventsDescriptionBodySchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/description/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventsDescriptionBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Generate description embedding',
      description:
        "**Access:** Admin role required.\n\nGenerates an embedding for an event's description.\n    Returns a success message or an error if the event is not found.",
      operationId: 'generate_description_embedding_description_generate_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
