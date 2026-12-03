import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/payment_methods',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/authentication',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountAuthenticationMethodCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), account_authentication_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), account_authentication_method_id: Type.String() }),
    ),
    tbValidator('json', AccountAuthenticationMethodUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), account_authentication_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/billing-group',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post('/account', tbValidator('json', AccountCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/events',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/parent_account',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountMoveRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    tbValidator('param', Type.Object({ account_id: Type.String(), card_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/projects',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    tbValidator('param', Type.Object({ account_id: Type.String(), project_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/teams',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/teams',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    tbValidator('json', AccountTeamUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), team_id: Type.String(), user_email: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), invite_verification_code: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), team_id: Type.String(), user_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), team_id: Type.String(), project: Type.String() }),
    ),
    tbValidator('json', AccountTeamProjectAssociationUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), team_id: Type.String(), project: Type.String() }),
    ),
    tbValidator('json', AccountTeamProjectAssociateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    tbValidator(
      'param',
      Type.Object({ account_id: Type.String(), team_id: Type.String(), project: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    tbValidator('param', Type.Object({ account_id: Type.String(), team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    tbValidator('param', Type.Object({ account_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    tbValidator('param', Type.Object({ account_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/users/search',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccountUsersSearchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', MySQLAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', PGAccountQueryOptimizeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
