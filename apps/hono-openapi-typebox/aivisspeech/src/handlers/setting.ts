import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BodySettingPostSettingPostSchema, HTTPValidationErrorSchema } from '../components'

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

export const settingHandler = new Hono()
  .get(
    '/setting',
    describeRoute({
      tags: ['設定'],
      summary: 'Setting Get',
      description: '設定ページを返します。',
      operationId: 'setting_get',
      responses: { '200': { description: 'Successful Response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setting',
    describeRoute({
      tags: ['設定'],
      summary: 'Setting Post',
      description: '設定を更新します。',
      operationId: 'setting_post',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('form', toStandardSchemaV1(BodySettingPostSettingPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
