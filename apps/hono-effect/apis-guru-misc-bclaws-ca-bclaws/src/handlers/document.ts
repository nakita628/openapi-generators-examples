import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    sValidator(
      'param',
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    sValidator(
      'param',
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    sValidator(
      'param',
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    sValidator(
      'param',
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
