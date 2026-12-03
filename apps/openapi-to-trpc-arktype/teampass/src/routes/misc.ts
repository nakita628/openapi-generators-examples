import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const miscRouter = t.router({
  getMiscRefreshExtensionSettings: t.procedure
    .output(
      type({
        extension_fqdn: 'string',
        extension_key: 'string',
        extension_url: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version, refreshed independently of authentication.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe('Base TeamPass server version (major.minor.patch).'),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMiscRefreshExtensionSettings: t.procedure
    .output(
      type({
        extension_fqdn: 'string',
        extension_key: 'string',
        extension_url: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version, refreshed independently of authentication.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe('Base TeamPass server version (major.minor.patch).'),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
