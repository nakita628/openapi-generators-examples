import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  TriggerEmbeddingBodySchema,
  TriggerTypeSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TriggerModel } from './model'

export const trigger = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    TriggerEmbeddingBody: TriggerEmbeddingBodySchema,
    TriggerType: TriggerTypeSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/trigger/embedding', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TriggerModel.create_trigger_embedding_trigger_embedding_postQuery,
    body: 'TriggerEmbeddingBody',
    response: {
      200: TriggerModel.create_trigger_embedding_trigger_embedding_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Create trigger embedding',
      description:
        '**Access:** Admin role required.\n\nCreates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'create_trigger_embedding_trigger_embedding_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/trigger/embedding/:camera_name/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TriggerModel.update_trigger_embedding_trigger_embedding__camera_name___name__putParams,
    body: 'TriggerEmbeddingBody',
    response: {
      200: TriggerModel.update_trigger_embedding_trigger_embedding__camera_name___name__putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Update trigger embedding',
      description:
        '**Access:** Admin role required.\n\nUpdates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'update_trigger_embedding_trigger_embedding__camera_name___name__put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/trigger/embedding/:camera_name/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      TriggerModel.delete_trigger_embedding_trigger_embedding__camera_name___name__deleteParams,
    response: {
      200: TriggerModel.delete_trigger_embedding_trigger_embedding__camera_name___name__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Delete trigger embedding',
      description:
        '**Access:** Admin role required.\n\nDeletes a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'delete_trigger_embedding_trigger_embedding__camera_name___name__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
