import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    operationId: 'get_languages',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.language+json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LanguageSchema))),
          },
        },
        description: 'The languages were returned.',
      },
    },
    summary: 'Get all languages',
    tags: ['Videos\\Languages'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ filter: Schema.optionalKey(Schema.Literal('texttracks')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
