import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const thumbnailRouter = t.router({
  getThumbnailStatusRealmIdStrFilename: t.procedure
    .input(type({ realm_id_str: 'number.integer', filename: 'string' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          has_thumbnail: type('boolean').describe(
            'A boolean indicating whether the thumbnail exists.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
