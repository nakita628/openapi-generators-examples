import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CriticSchema } from '../components'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(CriticSchema),
                  status: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'An array of Movie Critics',
      },
    },
  }),
  validator('param', v.object({ 'resource-type': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
