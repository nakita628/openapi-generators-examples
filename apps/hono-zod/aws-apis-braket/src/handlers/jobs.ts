import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SearchJobsFilterSchema } from '../components'

export const jobsHandler = new Hono().post(
  '/jobs',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      filters: z
        .array(SearchJobsFilterSchema)
        .min(0)
        .max(10)
        .meta({ description: 'The filter values to use when searching for a job.' }),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results to return in the response.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
