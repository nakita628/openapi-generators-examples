import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const debugHandler = new Hono()
  .get(
    '/debug/pprof/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          cpu: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'InfluxDB duration',
                url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
              },
            }),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/allocs',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/block',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/cmdline',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/goroutine',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/heap',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
          gc: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/mutex',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/profile',
    sValidator('query', v.partial(v.object({ seconds: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/threadcreate',
    sValidator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          seconds: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/trace',
    sValidator('query', v.partial(v.object({ seconds: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
