import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { SurveySchema } from '../components'

export const surveysHandler = new Hono().get(
  '/surveys/',
  describeRoute({
    description: 'returns a list of active surveys',
    operationId: 'surveys_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(SurveySchema)) } },
        description: '',
      },
    },
    tags: ['surveys'],
  }),
  (c) => { throw new Error('Not implemented') },
)
