import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortalSessionSchema } from '../components'

const t = initTRPC.create()

export const portalSessionsRouter = t.router({
  postPortalSessions: t.procedure
    .output(
      type({
        portal_session: PortalSessionSchema.describe(
          'Resource object representing portal_session\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdActivate: t.procedure
    .input(type({ 'portal-session-id': 'string' }))
    .output(
      type({
        portal_session: PortalSessionSchema.describe(
          'Resource object representing portal_session\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdLogout: t.procedure
    .input(type({ 'portal-session-id': 'string' }))
    .output(
      type({
        portal_session: PortalSessionSchema.describe(
          'Resource object representing portal_session\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortalSessionsPortalSessionId: t.procedure
    .input(type({ 'portal-session-id': 'string' }))
    .output(
      type({
        portal_session: PortalSessionSchema.describe(
          'Resource object representing portal_session\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
