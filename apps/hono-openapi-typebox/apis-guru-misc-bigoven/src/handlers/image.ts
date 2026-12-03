import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SystemObjectSchema } from '../components'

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

export const imageHandler = new Hono().post(
  '/image/avatar',
  describeRoute({
    deprecated: false,
    operationId: 'Images_UploadUserAvatar',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
        },
        description: 'Success',
      },
      '400': { description: 'if bad request (e.g., missing parameters)' },
      '401': { description: 'if the user is unknown' },
      '415': { description: 'if unsupported media type (e.g., bad JPG)' },
    },
    summary:
      'POST: /image/avatar\r\n             \r\n            Testing with Postman (validated 11/20/2015):\r\n            1) Remove the Content-Type header; add authentication information\r\n            2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n            change the type of the input from Text to File.  Browse and choose a JPG.',
    tags: ['Images'],
  }),
  (c) => { throw new Error('Not implemented') },
)
