import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ActivitiesSchema, ErrorSchema } from '../components'

export const historyHandler = new Hono().get(
  '/history',
  describeRoute({
    summary: 'User Activity',
    description:
      "The User Activity endpoint returns data about a user's lifetime activity with Uber. The response will include pickup locations and times, dropoff locations and times, the distance of past requests, and information about which products were requested.<br><br>The history array in the response will have a maximum length based on the limit parameter. The response value count may exceed limit, therefore subsequent API requests may be necessary.",
    tags: ['User'],
    responses: {
      '200': {
        description: 'History information for the given user',
        content: { 'application/json': { schema: resolver(ActivitiesSchema) } },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
