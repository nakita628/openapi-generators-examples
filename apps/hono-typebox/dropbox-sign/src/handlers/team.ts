import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('query', Type.Object({ team_id: Type.Optional(Type.String()) })),
    tbValidator('json', TeamAddMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/create', tbValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/team/destroy', (c) => { throw new Error('Not implemented') })
  .get('/team', (c) => { throw new Error('Not implemented') })
  .put('/team', tbValidator('json', TeamUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/info',
    tbValidator('query', Type.Object({ team_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/invites',
    tbValidator('query', Type.Object({ email_address: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/members/:team_id',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/remove_member', tbValidator('json', TeamRemoveMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/settings',
    tbValidator('query', Type.Object({ team_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/settings',
    tbValidator('query', Type.Object({ team_id: Type.Optional(Type.String()) })),
    tbValidator('json', TeamSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/sub_teams/:team_id',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
