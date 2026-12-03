import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the archive.',
            jsonSchemaExamples: ['Some Archive'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the archive.',
              jsonSchemaExamples: ['This is an archive for important documents.'],
            }),
          ),
          storage_policy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the storage policy that the archive is assigned to.',
              jsonSchemaExamples: ['100001'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ archive_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the archive.',
              jsonSchemaExamples: ['Some Archive'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the archive.',
              jsonSchemaExamples: ['This is an archive for important documents.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ archive_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
