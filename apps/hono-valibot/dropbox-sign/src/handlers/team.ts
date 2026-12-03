import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ team_id: v.string() }))),
    sValidator('json', TeamAddMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/create', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/team/destroy', (c) => { throw new Error('Not implemented') })
  .get('/team', (c) => { throw new Error('Not implemented') })
  .put('/team', sValidator('json', TeamUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/team/info', sValidator('query', v.partial(v.object({ team_id: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/invites',
    sValidator('query', v.partial(v.object({ email_address: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/members/:team_id',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/remove_member', sValidator('json', TeamRemoveMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/settings',
    sValidator('query', v.partial(v.object({ team_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/settings',
    sValidator('query', v.partial(v.object({ team_id: v.string() }))),
    sValidator('json', TeamSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/sub_teams/:team_id',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
