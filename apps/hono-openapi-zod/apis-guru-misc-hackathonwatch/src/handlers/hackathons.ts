import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const hackathonsHandler = new Hono()
  .get(
    '/hackathons/coming.json',
    describeRoute({
      operationId: 'GET-hackathons-coming---format-',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Return a list of coming hackathons',
      tags: ['hackathons'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hackathons/:id.json',
    describeRoute({
      operationId: 'GET-hackathons--id---format-',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Return the detail of a given hackathon',
      tags: ['hackathons'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
