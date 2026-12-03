import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { SurveySchema } from '../components'

export const surveysHandler = new Hono().get(
  '/surveys/',
  describeRoute({
    description: 'returns a list of active surveys',
    operationId: 'surveys_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(SurveySchema).array()) } },
        description: '',
      },
    },
    tags: ['surveys'],
  }),
  (c) => { throw new Error('Not implemented') },
)
