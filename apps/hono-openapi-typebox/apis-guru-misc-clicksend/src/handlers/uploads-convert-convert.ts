import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  describeRoute({
    description: '',
    operationId: 'Upload a file',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    _url: 'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                    date_added: 1449500640,
                    date_delete: 1450105440,
                    file_name: '161BFA93-3660-4B03-9BCB-7629166F2E91.pdf',
                    upload_id: 15,
                    user_id: 1,
                  },
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'Your file has been uploaded.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Upload a file',
    tags: ['Uploads'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Object(
          {
            content: Type.String({ description: 'Your file contents encoded in `base64`.' }),
            convert: Type.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
          },
          {
            examples: [
              {
                content:
                  'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
              },
            ],
          },
        ),
        Type.Object({
          convert: Type.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
          file: Type.String({ description: 'Your file.' }),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
