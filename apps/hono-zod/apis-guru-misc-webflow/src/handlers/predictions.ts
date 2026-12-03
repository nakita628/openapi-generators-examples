import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PostPredictionsSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostPredictionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/predictions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
