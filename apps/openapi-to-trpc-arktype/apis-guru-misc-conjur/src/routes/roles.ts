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

export const rolesRouter = t.router({
  getRolesAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        'all?': 'string',
        'memberships?': 'string',
        'members?': 'string',
        'offset?': OffsetSchema,
        'limit?': LimitSchema,
        'count?': CountSchema,
        'search?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'graph?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: 'string',
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: 'string',
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
