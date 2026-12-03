import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorMessageSchema, ResponseMessageSchema } from '../components'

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

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  describeRoute({
    description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
    operationId: 'institution_hrfeed_upload',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResponseMessageSchema)) },
        },
        description: 'OK',
      },
      '400': { description: 'Bad Request' },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
        },
        description: 'Forbidden',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ OAuth2: ['all'] }],
    summary: 'Private Institution HRfeed Upload',
    tags: ['institutions'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        hrfeed: Type.Optional(
          Type.String({ description: 'You can find an example in the Hr Feed section' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
