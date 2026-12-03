import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getContentAspectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
    }),
  ),
})

export const getContentAspectIdCivixDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
      civixDocumentId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('statreg')),
      ),
    }),
  ),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
      civixIndexId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('statreg'))),
      civixDocumentId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
      ),
    }),
  ),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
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
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
        civixIndexId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('statreg'))),
        civixDocumentId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
        ),
        searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
      }),
    ),
  })

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
      civixIndexId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('statreg'))),
      civixDocumentId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
      ),
    }),
  ),
})

export const getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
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
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
        civixIndexId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('statreg'))),
        civixDocumentId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
        ),
        searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
      }),
    ),
  })

export const getSearchAspectIdFullsearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
      s: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      e: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      nFrag: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
      lFrag: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})
