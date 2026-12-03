import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const debugHandler = new Hono()
  .get(
    '/debug/pprof/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cpu: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ).annotate({
              jsonSchemaExternalDocs: {
                description: 'InfluxDB duration',
                url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/allocs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/block',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/cmdline',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/goroutine',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/heap',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
          gc: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/mutex',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ seconds: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/threadcreate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debug: Schema.optionalKey(
            Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          ),
          seconds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/trace',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ seconds: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
