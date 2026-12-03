import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OutputStringSchema } from '../components'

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

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  describeRoute({
    description: 'Generate a simple, short URL from a complex URL',
    operationId: 'ShortenLink',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - Shorten hyperlink',
    tags: ['Text'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        { source: Type.String({ description: 'String variable or text value' }) },
        {
          examples: [
            { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
          ],
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
