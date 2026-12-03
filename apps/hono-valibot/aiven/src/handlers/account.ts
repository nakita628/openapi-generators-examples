import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AccountAuthenticationMethodCreateRequestBodySchema,
  AccountAuthenticationMethodUpdateRequestBodySchema,
  AccountCreateRequestBodySchema,
  AccountMoveRequestBodySchema,
  AccountTeamProjectAssociateRequestBodySchema,
  AccountTeamProjectAssociationUpdateRequestBodySchema,
  AccountTeamUpdateRequestBodySchema,
  AccountUpdateRequestBodySchema,
  AccountUsersSearchRequestBodySchema,
  MySQLAccountQueryOptimizeRequestBodySchema,
  PGAccountQueryOptimizeRequestBodySchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/:account_id/payment_methods',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/payment_methods',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/authentication',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccountAuthenticationMethodCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      v.object({ account_id: v.string(), account_authentication_method_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      v.object({ account_id: v.string(), account_authentication_method_id: v.string() }),
    ),
    sValidator('json', AccountAuthenticationMethodUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      v.object({ account_id: v.string(), account_authentication_method_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/billing-group',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post('/account', sValidator('json', AccountCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/account/:account_id', sValidator('param', v.object({ account_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/account/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccountUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/events',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/parent_account',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccountMoveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    sValidator('param', v.object({ account_id: v.string(), card_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/projects',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    sValidator('param', v.object({ account_id: v.string(), project_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/teams',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/teams',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    sValidator('json', AccountTeamUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    sValidator(
      'param',
      v.object({ account_id: v.string(), team_id: v.string(), user_email: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    sValidator('param', v.object({ account_id: v.string(), invite_verification_code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    sValidator(
      'param',
      v.object({ account_id: v.string(), team_id: v.string(), user_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      v.object({ account_id: v.string(), team_id: v.string(), project: v.string() }),
    ),
    sValidator('json', AccountTeamProjectAssociationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      v.object({ account_id: v.string(), team_id: v.string(), project: v.string() }),
    ),
    sValidator('json', AccountTeamProjectAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      v.object({ account_id: v.string(), team_id: v.string(), project: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    sValidator('param', v.object({ account_id: v.string(), team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    sValidator('param', v.object({ account_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    sValidator('param', v.object({ account_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/users/search',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccountUsersSearchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', MySQLAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', PGAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
