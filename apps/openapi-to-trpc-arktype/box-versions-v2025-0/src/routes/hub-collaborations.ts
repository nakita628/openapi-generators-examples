import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
} from '../components'

const t = initTRPC.create()

export const hubCollaborationsRouter = t.router({
  getHubCollaborations: t.procedure
    .input(
      type({
        hub_id: 'string',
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
    .output(HubCollaborationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubCollaborations: t.procedure
    .input(HubCollaborationCreateRequestSchema)
    .output(HubCollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubCollaborationsHubCollaborationId: t.procedure
    .input(type({ hub_collaboration_id: 'string' }))
    .output(HubCollaborationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubCollaborationsHubCollaborationId: t.procedure
    .input(
      type({
        hub_collaboration_id: 'string',
        'role?': type('string').describe(
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        ),
      }),
    )
    .output(HubCollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubCollaborationsHubCollaborationId: t.procedure
    .input(type({ hub_collaboration_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
