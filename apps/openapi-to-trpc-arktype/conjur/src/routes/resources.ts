import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountNameSchema,
  CountSchema,
  KindSchema,
  LimitSchema,
  OffsetSchema,
  ResourceIDSchema,
  RoleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      type({
        'account?': AccountNameSchema,
        'kind?': KindSchema,
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Only returns results that contain this string value'),
        'offset?': OffsetSchema,
        'limit?': LimitSchema,
        'count?': CountSchema,
        'role?': RoleTypeSchema,
        'acting_as?': RoleTypeSchema,
      }),
    )
    .output(
      type(
        type(
          Paths1resources1Account1Kind1IdentifierGetResponses200ContentApplication1jsonSchema,
        ).array(),
      ).or(type({})),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccount: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        'kind?': KindSchema,
        'search?': Paths1resourcesGetParameters2Schema,
        'offset?': OffsetSchema,
        'limit?': LimitSchema,
        'count?': CountSchema,
        'role?': RoleTypeSchema,
        'acting_as?': RoleTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKind: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        'search?': Paths1resourcesGetParameters2Schema,
        'offset?': OffsetSchema,
        'limit?': LimitSchema,
        'count?': CountSchema,
        'role?': RoleTypeSchema,
        'acting_as?': RoleTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        'permitted_roles?': 'boolean',
        'privilege?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Denotes a type of permission allowed on a resource'),
        'check?': type('boolean').describe('Checks whether a role has a privilege on a resource.'),
        'role?': RoleTypeSchema,
      }),
    )
    .output(
      type({
        'created_at?': 'string',
        'id?': 'string',
        'owner?': 'string',
        'permissions?': type(
          type({ 'privilege?': 'string', 'role?': 'string', 'policy?': 'string' }),
        ).array(),
        'policy?': 'string',
        'annotations?': type(
          type({ 'name?': 'string', 'value?': 'string', 'policy?': 'string' }),
        ).array(),
        'secrets?': type(type({ 'version?': 'number', 'expires_at?': 'string' })).array(),
        'restricted_to?': 'string[]',
        'policy_versions?': type(
          type({
            'version?': 'number',
            'created_at?': 'string',
            'policy_text?': 'string',
            'policy_sha256?': 'string',
            'finished_at?': 'string',
            'client_ip?': 'string | null',
            'id?': 'string',
            'role?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
