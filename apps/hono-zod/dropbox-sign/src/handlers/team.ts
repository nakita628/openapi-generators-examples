import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TeamAddMemberRequestSchema,
  TeamCreateRequestSchema,
  TeamRemoveMemberRequestSchema,
  TeamSettingsUpdateRequestSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const teamHandler = new Hono()
  .put(
    '/team/add_member',
    sValidator('query', z.object({ team_id: z.string().exactOptional() })),
    sValidator('json', TeamAddMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/create', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/team/destroy', (c) => { throw new Error('Not implemented') })
  .get('/team', (c) => { throw new Error('Not implemented') })
  .put('/team', sValidator('json', TeamUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/info',
    sValidator('query', z.object({ team_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/invites',
    sValidator('query', z.object({ email_address: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/members/:team_id',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/remove_member', sValidator('json', TeamRemoveMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/settings',
    sValidator('query', z.object({ team_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/settings',
    sValidator('query', z.object({ team_id: z.string().exactOptional() })),
    sValidator('json', TeamSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/sub_teams/:team_id',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
