import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PodcastMinimumRssSchema, RssFieldSchema } from '../components'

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

export const webhooksHandler = new Hono()
  .post(
    '/podcastDeleted',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator('json', toStandardSchemaV1(PodcastMinimumRssSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcastsSubmitAccepted',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator('json', toStandardSchemaV1(PodcastMinimumRssSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcastsSubmitRejected',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          podcast: Type.Optional(Type.Object({ rss: Type.Optional(RssFieldSchema) })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
