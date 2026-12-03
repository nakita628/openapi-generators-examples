import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommentSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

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

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  describeRoute({
    tags: ['Comments'],
    summary: 'Update a comment',
    description: 'Update a comment, either `data` or `text` is required.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(CommentSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        data: Type.Optional(Type.Object({}, { description: 'The body of the comment.' })),
        text: Type.Optional(
          Type.String({
            maxLength: 10000,
            description: 'The body of the comment in markdown.',
            examples: ['Sounds great'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
