import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GeneralServerErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const debugHandler = new Hono()
  .get(
    '/debug/pprof/all',
    describeRoute({
      operationId: 'GetDebugPprofAllProfiles',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve all runtime profiles',
      description:
        'Collects samples and returns reports for the following [Go runtime profiles](https://pkg.go.dev/runtime/pprof):\n\n- **allocs**: All past memory allocations\n- **block**: Stack traces that led to blocking on synchronization primitives\n- **cpu**: (Optional) Program counters sampled from the executing stack.\n  Include by passing the `cpu` query parameter with a [duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration) value.\n  Equivalent to the report from [`GET /debug/pprof/profile?seconds=NUMBER_OF_SECONDS`](#operation/GetDebugPprofProfile).\n- **goroutine**: All current goroutines\n- **heap**: Memory allocations for live objects\n- **mutex**: Holders of contended mutexes\n- **threadcreate**: Stack traces that led to the creation of new OS threads\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description: '[Go runtime profile](https://pkg.go.dev/runtime/pprof) reports.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'GZIP compressed TAR file (`.tar.gz`) that contains\n[Go runtime profile](https://pkg.go.dev/runtime/pprof) reports.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/allocs',
    describeRoute({
      operationId: 'GetDebugPprofAllocs',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the memory allocations runtime profile',
      description:
        'Returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nall past memory allocations.\n**allocs** is the same as the **heap** profile,\nbut changes the default [pprof](https://pkg.go.dev/runtime/pprof)\ndisplay to __-alloc_space__,\nthe total number of bytes allocated since the program began (including garbage-collected bytes).\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/block',
    describeRoute({
      operationId: 'GetDebugPprofBlock',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the block runtime profile',
      description:
        'Collects samples and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to blocking on synchronization primitives.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/cmdline',
    describeRoute({
      operationId: 'GetDebugPprofCmdline',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the command line invocation',
      description: 'Returns the command line that invoked InfluxDB.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description: 'Command line invocation.',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/goroutine',
    describeRoute({
      operationId: 'GetDebugPprofGoroutine',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the goroutines runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of all current goroutines.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/heap',
    describeRoute({
      operationId: 'GetDebugPprofHeap',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the heap runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of memory allocations for live objects.\n\nTo run **garbage collection** before sampling,\npass the `gc` query parameter with a value of `1`.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
              examples: {
                profileDebugResponse: {
                  summary: 'Profile in plain text',
                  value:
                    'heap profile: 12431: 137356528 [149885081: 846795139976] @ heap/8192\n23: 17711104 [46: 35422208] @ 0x4c6df65 0x4ce03ec 0x4cdf3c5 0x4c6f4db 0x4c9edbc 0x4bdefb3 0x4bf822a 0x567d158 0x567ced9 0x406c0a1\n#\t0x4c6df64\tgithub.com/influxdata/influxdb/v2/tsdb/engine/tsm1.(*entry).add+0x1a4\t\t\t\t\t/Users/me/github/influxdb/tsdb/engine/tsm1/cache.go:97\n#\t0x4ce03eb\tgithub.com/influxdata/influxdb/v2/tsdb/engine/tsm1.(*partition).write+0x2ab\t\t\t\t/Users/me/github/influxdb/tsdb/engine/tsm1/ring.go:229\n#\t0x4cdf3c4\tgithub.com/influxdata/influxdb/v2/tsdb/engine/tsm1.(*ring).write+0xa4\t\t\t\t\t/Users/me/github/influxdb/tsdb/engine/tsm1/ring.go:95\n#\t0x4c6f4da\tgithub.com/influxdata/influxdb/v2/tsdb/engine/tsm1.(*Cache).WriteMulti+0x31a\t\t\t\t/Users/me/github/influxdb/tsdb/engine/tsm1/cache.go:343\n',
                },
              },
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
          gc: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/mutex',
    describeRoute({
      operationId: 'GetDebugPprofMutex',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the mutual exclusion (mutex) runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nlock contentions.\nThe profile contains stack traces of holders of contended mutual exclusions (mutexes).\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/profile',
    describeRoute({
      operationId: 'GetDebugPprofProfile',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the CPU runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of program counters on the executing stack.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ seconds: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/threadcreate',
    describeRoute({
      operationId: 'GetDebugPprofThreadCreate',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the threadcreate runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to the creation of new OS threads.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report in protocol buffer format.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
            },
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Response body contains a report formatted in plain text.\nThe report contains comments that translate addresses to\nfunction names and line numbers for debugging.\n',
                    externalDocs: {
                      description: 'Golang pprof package',
                      url: 'https://pkg.go.dev/net/http/pprof',
                    },
                  }),
                ),
              ),
              examples: {
                profileDebugResponse: {
                  summary: 'Profile in plain text',
                  value:
                    'threadcreate profile: total 26\n25 @\n#\t0x0\n\n1 @ 0x403dda8 0x403e54b 0x403e810 0x403a90c 0x406c0a1\n#\t0x403dda7\truntime.allocm+0xc7\t\t\t/Users/me/.gvm/gos/go1.17/src/runtime/proc.go:1877\n#\t0x403e54a\truntime.newm+0x2a\t\t\t/Users/me/.gvm/gos/go1.17/src/runtime/proc.go:2201\n#\t0x403e80f\truntime.startTemplateThread+0x8f\t/Users/me/.gvm/gos/go1.17/src/runtime/proc.go:2271\n#\t0x403a90b\truntime.main+0x1cb\t\t\t/Users/me/.gvm/gos/go1.17/src/runtime/proc.go:234\n',
                },
              },
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          debug: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          seconds: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug/pprof/trace',
    describeRoute({
      operationId: 'GetDebugPprofTrace',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the runtime execution trace',
      description:
        'Collects profile data and returns trace execution events for the current program.\n',
      servers: [{ url: '' }],
      responses: {
        '200': {
          description:
            '[Trace file](https://pkg.go.dev/runtime/trace) compatible\nwith the [Golang `trace` command](https://pkg.go.dev/cmd/trace).\n',
          content: {
            'application/octet-stream': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    externalDocs: {
                      description: 'Golang trace package',
                      url: 'https://pkg.go.dev/runtime/trace',
                    },
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ seconds: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
