import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, IndustrySchema } from '../components'

export const industriesHandler = new Hono().get(
  '/Industries',
  describeRoute({
    description:
      "The Industries endpoint returns all the Industries and related sub industries \ndefined in WorkBC's Job Board. The response includes the id and caption for \neach industry and each sub industry.\n",
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(IndustrySchema)) } },
        description: 'An array of industries and sub industries',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Industries',
    tags: ['Job Feed'],
  }),
  (c) => { throw new Error('Not implemented') },
)
