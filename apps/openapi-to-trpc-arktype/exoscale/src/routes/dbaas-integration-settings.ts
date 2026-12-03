import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasIntegrationSettingsRouter = t.router({
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: t.procedure
    .input(type({ 'integration-type': 'string', 'source-type': 'string', 'dest-type': 'string' }))
    .output(
      type({
        'settings?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe(
          'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
