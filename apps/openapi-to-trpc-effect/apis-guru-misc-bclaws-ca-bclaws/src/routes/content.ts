import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentAspectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('complete'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentAspectIdCivixDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('complete'))),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('statreg')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
