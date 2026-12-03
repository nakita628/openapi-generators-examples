import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TeamMemberRoleSchema } from '../components'

export const ownersHandler = new Hono()
  .delete(
    '/owners/:ownerId/members/:userId',
    sValidator(
      'param',
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owners/:ownerId/members/:userId',
    sValidator(
      'param',
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    ),
    sValidator('json', z.object({ role: TeamMemberRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        email: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/owners/:ownerId', sValidator('param', z.object({ ownerId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/owners/:ownerId/members',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId/audit-logs',
    sValidator('param', z.object({ ownerId: z.string() })),
    sValidator(
      'query',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T00:00:00Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-12-31T23:59:59Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
