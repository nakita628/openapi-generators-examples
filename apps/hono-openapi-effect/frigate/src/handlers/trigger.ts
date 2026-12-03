import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    describeRoute({
      tags: ['Events'],
      summary: 'Create trigger embedding',
      description:
        '**Access:** Admin role required.\n\nCreates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'create_trigger_embedding_trigger_embedding_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    describeRoute({
      tags: ['Events'],
      summary: 'Update trigger embedding',
      description:
        '**Access:** Admin role required.\n\nUpdates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'update_trigger_embedding_trigger_embedding__camera_name___name__put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    describeRoute({
      tags: ['Events'],
      summary: 'Delete trigger embedding',
      description:
        '**Access:** Admin role required.\n\nDeletes a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
      operationId: 'delete_trigger_embedding_trigger_embedding__camera_name___name__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
