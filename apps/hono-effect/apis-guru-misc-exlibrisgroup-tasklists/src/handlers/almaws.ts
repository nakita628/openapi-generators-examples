import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          letter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printer_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printout_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          letter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printer_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printout_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          op: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ printout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ printout_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ op: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String,
          circ_desk: Schema.String,
          location: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('call_number')),
          ),
          direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
          pickup_inst: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          circ_desk: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          op: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          location: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          pickup_inst: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          partner: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          requested_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          supplied_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          op: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          partner: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          requested_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          supplied_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
  .post('/almaws/v1/task-lists/test', (c) => { throw new Error('Not implemented') })
