import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const channelHandler = new Hono()
  .get(
    '/channel',
    sValidator(
      'query',
      z.object({
        platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3').exactOptional(),
        regionId: z.string().default('afa4f624-da9b-54ce-b514-570345dbbdce').exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        scheduleStart: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        scheduleEnd: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        scheduleUpdatedSince: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    sValidator('param', z.object({ channelId: z.string() })),
    sValidator('query', z.object({ aliases: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
