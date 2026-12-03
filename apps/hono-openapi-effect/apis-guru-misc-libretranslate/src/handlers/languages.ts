import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { LanguagesSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(LanguagesSchema)) } },
        description: 'List of languages',
      },
    },
    summary: 'Retrieve list of supported languages',
    tags: ['translate'],
  }),
  (c) => { throw new Error('Not implemented') },
)
