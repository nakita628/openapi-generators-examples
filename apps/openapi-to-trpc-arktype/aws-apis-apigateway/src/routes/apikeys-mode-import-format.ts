import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyIdsSchema } from '../components'

const t = initTRPC.create()

export const apikeysModeImportFormatRouter = t.router({
  postApikeysModeImportFormat: t.procedure
    .input(
      type({
        format: "'csv'",
        'failonwarnings?': 'boolean',
        mode: "'import'",
        body: type('string').describe(
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        ),
      }),
    )
    .output(ApiKeyIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
