import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, PresetSchema } from '../components'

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

export const addPresetHandler = new Hono().post(
  '/add_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '新しいプリセットを追加する',
    description: '新しいプリセットを追加します。',
    operationId: 'add_preset',
    responses: {
      '200': {
        description: '追加したプリセットのプリセットID',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(PresetSchema)),
  (c) => { throw new Error('Not implemented') },
)
