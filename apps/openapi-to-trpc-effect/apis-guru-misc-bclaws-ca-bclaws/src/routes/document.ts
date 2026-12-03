import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const documentRouter = t.router({
  getDocumentIdAspectIdCivixIndexIdCivixDocumentId: t.procedure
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
          civixIndexId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('statreg'))),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('01009_01')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString: t.procedure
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
          civixIndexId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('statreg'))),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('water'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml: t.procedure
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
          civixIndexId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('statreg'))),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('01009_01')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString: t.procedure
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
          civixIndexId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('statreg'))),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('water'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
