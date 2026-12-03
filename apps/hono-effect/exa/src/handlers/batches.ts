import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateBatchRequestSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
            }),
          status: Schema.optionalKey(
            Schema.Literal('completed').annotate({
              description:
                'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
            description: 'Required beta token for the Batch API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
