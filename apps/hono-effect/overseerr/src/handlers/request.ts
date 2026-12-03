import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const requestHandler = new Hono()
  .get(
    '/request',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'all',
                'approved',
                'available',
                'pending',
                'processing',
                'unavailable',
                'failed',
                'deleted',
                'completed',
              ]),
            ),
          ),
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('added')),
          ),
          requestedBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.Literals(['movie', 'tv']).annotate({ jsonSchemaExamples: ['movie'] }),
          mediaId: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
          tvdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
          seasons: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
              Schema.Literal('all'),
            ]),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/request/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/request/:requestId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/request/:requestId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.Literals(['movie', 'tv']),
          seasons: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['approve', 'decline']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
