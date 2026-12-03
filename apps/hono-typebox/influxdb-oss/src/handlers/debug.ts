import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const debugHandler = new Hono()
  .get(
    '/debug/pprof/all',
    tbValidator(
      'query',
      Type.Object({
        cpu: Type.Optional(
          Type.String({
            externalDocs: {
              description: 'InfluxDB duration',
              url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
            },
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/allocs',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/block',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/cmdline',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/goroutine',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/heap',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
        gc: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/mutex',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/profile',
    tbValidator('query', Type.Object({ seconds: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/threadcreate',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        seconds: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/trace',
    tbValidator('query', Type.Object({ seconds: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
