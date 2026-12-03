import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const docsHandler = new Hono().get(
  '/docs',
  describeRoute({
    summary: 'Get the embedded API documentation rendered as HTML',
    tags: ['Documentation'],
    operationId: 'get_docs',
    security: [],
    description:
      'This API hook returns the embedded API documentation rendered as HTML. Note that this endpoint is supposed to be accessed from web browsers only. The automatically generated `curl` example will *not* create a *full* (as in: self-contained) clone of the documentation.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'text/html': {
            schema: resolver(
              toStandardSchemaV1(
                Type.String({
                  description: 'HTML document',
                  examples: [
                    '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>API Documentation</title>\n</body>\n</html>\n',
                  ],
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
