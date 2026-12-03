import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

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

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  describeRoute({
    operationId: 'topic-sentiment',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TopicSentimentResponseSchema)),
          },
        },
        description: '',
      },
    },
    summary: 'Extracts topics and sentiments and relates them.',
    tags: ['Text Analysis'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        domain: Type.Optional(
          Type.Union([
            Type.Literal('Ecom'),
            Type.Literal('Employee'),
            Type.Literal('Hotel'),
            Type.Literal('Restaurant'),
          ]),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
