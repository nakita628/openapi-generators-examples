import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeleteModelResponseSchema, ListModelsResponseSchema, ModelSchema } from '../components'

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

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      operationId: 'listModels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListModelsResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Lists the currently available models, and provides basic information about each one such as the owner and availability.',
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model',
    describeRoute({
      operationId: 'retrieveModel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModelSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Retrieves a model instance, providing basic information about the model such as the owner and permissioning.',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ model: Type.String({ examples: ['text-davinci-001'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    describeRoute({
      operationId: 'deleteModel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteModelResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete a fine-tuned model. You must have the Owner role in your organization.',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ model: Type.String({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
