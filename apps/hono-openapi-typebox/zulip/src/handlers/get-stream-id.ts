import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonSuccessBaseSchema, CodedErrorSchema } from '../components'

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

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  describeRoute({
    operationId: 'get-stream-id',
    summary: 'Get channel ID',
    tags: ['channels'],
    description: 'Get the unique ID of a given channel.\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  JsonSuccessBaseSchema,
                  Type.Object(
                    {
                      result: Type.Optional(Type.Any()),
                      msg: Type.Optional(Type.Any()),
                      ignored_parameters_unsupported: Type.Optional(Type.Any()),
                      stream_id: Type.Optional(
                        Type.Integer({ description: 'The ID of the given channel.\n' }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      examples: [{ msg: '', result: 'success', stream_id: 15 }],
                    },
                  ),
                ]),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  CodedErrorSchema,
                  Type.Any({
                    description:
                      'An example JSON response for when the supplied channel does not exist:\n',
                    examples: [
                      {
                        code: 'BAD_REQUEST',
                        msg: "Invalid channel name 'nonexistent'",
                        result: 'error',
                      },
                    ],
                  }),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ stream: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
