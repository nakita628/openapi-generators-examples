import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, TriggerEmbeddingBodySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ camera_name: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TriggerEmbeddingBodySchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TriggerEmbeddingBodySchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
