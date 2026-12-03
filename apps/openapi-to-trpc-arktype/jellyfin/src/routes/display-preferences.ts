import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisplayPreferencesDtoSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(type({ displayPreferencesId: 'string', 'userId?': 'string.uuid', client: 'string' }))
    .output(DisplayPreferencesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      type({
        displayPreferencesId: 'string',
        'userId?': 'string.uuid',
        client: 'string',
        body: DisplayPreferencesDtoSchema.describe(
          'Defines the display preferences for any item that supports them (usually Folders).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
