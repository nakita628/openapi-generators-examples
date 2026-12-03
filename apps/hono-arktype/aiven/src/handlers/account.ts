import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/payment_methods',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/authentication',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccountAuthenticationMethodCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator('param', type({ account_id: 'string', account_authentication_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator('param', type({ account_id: 'string', account_authentication_method_id: 'string' })),
    sValidator('json', AccountAuthenticationMethodUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator('param', type({ account_id: 'string', account_authentication_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/billing-group',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post('/account', sValidator('json', AccountCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/account/:account_id', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/account/:account_id',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccountUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/account/:account_id', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/:account_id/events',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/parent_account',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccountMoveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    sValidator('param', type({ account_id: 'string', card_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/projects',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    sValidator('param', type({ account_id: 'string', project_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/:account_id/teams', sValidator('param', type({ account_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/:account_id/teams',
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    sValidator('json', AccountTeamUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    sValidator('param', type({ account_id: 'string', team_id: 'string', user_email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    sValidator('param', type({ account_id: 'string', invite_verification_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    sValidator('param', type({ account_id: 'string', team_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator('param', type({ account_id: 'string', team_id: 'string', project: 'string' })),
    sValidator('json', AccountTeamProjectAssociationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator('param', type({ account_id: 'string', team_id: 'string', project: 'string' })),
    sValidator('json', AccountTeamProjectAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator('param', type({ account_id: 'string', team_id: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    sValidator('param', type({ account_id: 'string', team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    sValidator('param', type({ account_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    sValidator('param', type({ account_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/users/search',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccountUsersSearchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', MySQLAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', PGAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
