import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CreativeCommonsSchema } from '../components'

export const creativecommonsHandler = new Hono().get(
  '/creativecommons',
  describeRoute({
    operationId: 'get_cc_licenses',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.creativecommons+json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CreativeCommonsSchema))),
          },
        },
        description: 'The Creative Commons licenses were returned.',
      },
    },
    summary: 'Get all Creative Commons licenses',
    tags: ['Videos\\Creative Commons'],
  }),
  (c) => { throw new Error('Not implemented') },
)
