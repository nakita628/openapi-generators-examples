import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/payment_methods',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/authentication',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AccountAuthenticationMethodCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AccountAuthenticationMethodUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/billing-group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator('json', Schema.toStandardSchemaV1(AccountCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/parent_account',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountMoveRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, card_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, project_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/teams',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/teams',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountTeamUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_email: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, invite_verification_code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AccountTeamProjectAssociationUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountTeamProjectAssociateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/users/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountUsersSearchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MySQLAccountQueryOptimizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PGAccountQueryOptimizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
