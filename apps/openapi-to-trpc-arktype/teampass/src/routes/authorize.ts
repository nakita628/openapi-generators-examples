import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  postAuthorize: t.procedure
    .input(type({ login: 'string', password: 'string', apikey: 'string' }))
    .output(
      type({
        token: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version returned in the response body, outside the JWT.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe(
            'Base TeamPass server version (major.minor.patch) returned in the response body.',
          ),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component returned in the response body.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
