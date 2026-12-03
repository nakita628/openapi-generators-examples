import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConcurrencyGroupSchema } from '../components'

const t = initTRPC.create()

export const concurrencyGroupsRouter = t.router({
  getConcurrencyGroupsList: t.procedure.output(type(ConcurrencyGroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConcurrencyGroupsPruneConcurrencyId: t.procedure
    .input(type({ concurrency_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKey: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKeyStatus: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type(
        type({
          key: 'string',
          'deferred_from?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
            ),
          'released_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
            ),
        }),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
