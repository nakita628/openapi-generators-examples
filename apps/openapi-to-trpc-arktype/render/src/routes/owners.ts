import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditLogWithCursorSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  TeamMemberRoleSchema,
  TeamMemberSchema,
  TeamMembersSchema,
} from '../components'

const t = initTRPC.create()

export const ownersRouter = t.router({
  deleteOwnersOwnerIdMembersUserId: t.procedure
    .input(type({ ownerId: 'string', userId: type('string').and(/^usr-[0-9a-v]{20}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnersOwnerIdMembersUserId: t.procedure
    .input(
      type({
        ownerId: 'string',
        userId: type('string').and(/^usr-[0-9a-v]{20}$/),
        role: TeamMemberRoleSchema,
      }),
    )
    .output(TeamMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwners: t.procedure
    .input(
      type({
        'name?': 'string[]',
        'email?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(OwnerWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerId: t.procedure
    .input(type({ ownerId: 'string' }))
    .output(OwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdMembers: t.procedure
    .input(type({ ownerId: 'string' }))
    .output(TeamMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdAuditLogs: t.procedure
    .input(
      type({
        ownerId: 'string',
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 1000').describe('Defaults to 20'),
      }),
    )
    .output(type(AuditLogWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
