import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sessionConfigurationsRouter = t.router({
  getSessionConfigurations: t.procedure
    .input(type({ 'type?': "'mobile' | 'web'" }))
    .output(
      type({
        session_configurations: type(
          type({
            type: type("'mobile' | 'web'").describe(
              'The session configuration type (mobile or web)',
            ),
            absolute_session_ttl: type(
              'number.integer >= 600 & number.integer <= 18144000',
            ).describe('Absolute session time to live in seconds'),
            idle_session_ttl: type('number.integer >= 60 & number.integer <= 86400').describe(
              'Idle session time to live in seconds',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionConfigurations: t.procedure
    .input(
      type({
        type: "'mobile' | 'web'",
        session_configuration: type({
          absolute_session_ttl: type('number.integer >= 600 & number.integer <= 18144000').describe(
            'Absolute session time to live in seconds',
          ),
          idle_session_ttl: type('number.integer >= 60 & number.integer <= 15552000').describe(
            'Idle session time to live in seconds',
          ),
        }),
      }),
    )
    .output(
      type({
        session_configurations: type(
          type({
            type: type("'mobile' | 'web'").describe(
              'The session configuration type (mobile or web)',
            ),
            absolute_session_ttl: type(
              'number.integer >= 600 & number.integer <= 18144000',
            ).describe('Absolute session time to live in seconds'),
            idle_session_ttl: type('number.integer >= 60 & number.integer <= 86400').describe(
              'Idle session time to live in seconds',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionConfigurations: t.procedure
    .input(type({ type: "'mobile' | 'web'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
