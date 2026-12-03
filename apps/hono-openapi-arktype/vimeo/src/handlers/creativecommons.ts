import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { CreativeCommonsSchema } from '../components'

export const creativecommonsHandler = new Hono().get(
  '/creativecommons',
  describeRoute({
    summary: 'Get all Creative Commons licenses',
    description: 'This method returns all available Creative Commons licenses.',
    operationId: 'get_cc_licenses',
    tags: ['Videos\\Creative Commons'],
    responses: {
      '200': {
        description: 'The Creative Commons licenses were returned.',
        content: {
          'application/vnd.vimeo.creativecommons+json': {
            schema: resolver(type(CreativeCommonsSchema).array()),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
