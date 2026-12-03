import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttleAgentCredentialsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSystemsRouter = t.router({
  getShuttleSystems: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(ShuttleSystemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystems: t.procedure
    .input(ShuttleSystemCreateRequestSchema)
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSystemsShuttleSystemId: t.procedure
    .input(type({ shuttle_system_id: 'string' }))
    .output(ShuttleSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSystemsShuttleSystemId: t.procedure
    .input(
      type({
        shuttle_system_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The updated display name for the shuttle system.'),
      }),
    )
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSystemsShuttleSystemId: t.procedure
    .input(type({ shuttle_system_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystemsShuttleSystemIdIssueRegistrationToken: t.procedure
    .input(type({ shuttle_system_id: 'string' }))
    .output(ShuttleAgentCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
