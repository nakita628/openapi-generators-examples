import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LanguageSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    summary: 'Get all languages',
    description: 'This method returns all the video languages that Vimeo supports.',
    operationId: 'get_languages',
    tags: ['Videos\\Languages'],
    responses: {
      '200': {
        description: 'The languages were returned.',
        content: {
          'application/vnd.vimeo.language+json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LanguageSchema))),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ filter: Schema.optionalKey(Schema.Literal('texttracks')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
