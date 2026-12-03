import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const contentHandler = new Hono()
  .get(
    '/content/:aspectId',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/:aspectId/:civixDocumentId',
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
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
