import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const issueHandler = new Hono()
  .get(
    '/issue',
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
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('added')),
          ),
          filter: Schema.Literals(['all', 'open', 'resolved']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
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
    '/issue',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueType: Schema.optionalKey(Schema.Number),
          message: Schema.optionalKey(Schema.String),
          mediaId: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/issue/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/issue/:issueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue/:issueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/comment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['open', 'resolved']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
