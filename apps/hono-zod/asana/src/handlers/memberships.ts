import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MembershipRequestSchema, CreateMembershipRequestSchema } from '../components'

export const membershipsHandler = new Hono()
  .get(
    '/memberships',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        parent: z.string().exactOptional(),
        member: z.string().exactOptional(),
        resource_subtype: z.literal('project_membership').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['offset', 'path', 'uri'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/memberships',
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    sValidator('json', z.object({ data: CreateMembershipRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/memberships/:membership_gid',
    sValidator('param', z.object({ membership_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/memberships/:membership_gid',
    sValidator('param', z.object({ membership_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    sValidator('json', z.object({ data: MembershipRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/memberships/:membership_gid',
    sValidator('param', z.object({ membership_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
