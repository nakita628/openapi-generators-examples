import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  EnrollRequestSchema,
  CheckinRequestSchema,
  AckRequestSchema,
  UploadBeginRequestSchema,
  UploadCompleteRequestSchema,
  AuditUnenrollRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String,
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.optionalKey(Schema.String),
          'content-encoding': Schema.optionalKey(Schema.Literal('gzip')),
          'user-agent': Schema.String,
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CheckinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, sha2: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UploadBeginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
          chunkNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-chunk-sha2': Schema.String.annotate({
            jsonSchemaExamples: [
              '0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1',
            ],
          }),
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UploadCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['archive'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'elastic-api-version': Schema.optionalKey(Schema.String),
          'x-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          major: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          minor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          patch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'elastic-api-version': Schema.optionalKey(Schema.String),
          'x-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuditUnenrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
