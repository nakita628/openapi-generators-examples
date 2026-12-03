import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DebugModel } from './model'

export const debug = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/debug/pprof/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofAllProfilesQuery,
    headers: DebugModel.GetDebugPprofAllProfilesHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve all runtime profiles',
      description:
        'Collects samples and returns reports for the following [Go runtime profiles](https://pkg.go.dev/runtime/pprof):\n\n- **allocs**: All past memory allocations\n- **block**: Stack traces that led to blocking on synchronization primitives\n- **cpu**: (Optional) Program counters sampled from the executing stack.\n  Include by passing the `cpu` query parameter with a [duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration) value.\n  Equivalent to the report from [`GET /debug/pprof/profile?seconds=NUMBER_OF_SECONDS`](#operation/GetDebugPprofProfile).\n- **goroutine**: All current goroutines\n- **heap**: Memory allocations for live objects\n- **mutex**: Holders of contended mutexes\n- **threadcreate**: Stack traces that led to the creation of new OS threads\n',
      operationId: 'GetDebugPprofAllProfiles',
    },
  })
  .get('/debug/pprof/allocs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofAllocsQuery,
    headers: DebugModel.GetDebugPprofAllocsHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the memory allocations runtime profile',
      description:
        'Returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nall past memory allocations.\n**allocs** is the same as the **heap** profile,\nbut changes the default [pprof](https://pkg.go.dev/runtime/pprof)\ndisplay to __-alloc_space__,\nthe total number of bytes allocated since the program began (including garbage-collected bytes).\n',
      operationId: 'GetDebugPprofAllocs',
    },
  })
  .get('/debug/pprof/block', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofBlockQuery,
    headers: DebugModel.GetDebugPprofBlockHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the block runtime profile',
      description:
        'Collects samples and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to blocking on synchronization primitives.\n',
      operationId: 'GetDebugPprofBlock',
    },
  })
  .get('/debug/pprof/cmdline', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DebugModel.GetDebugPprofCmdlineHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the command line invocation',
      description: 'Returns the command line that invoked InfluxDB.\n',
      operationId: 'GetDebugPprofCmdline',
    },
  })
  .get('/debug/pprof/goroutine', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofGoroutineQuery,
    headers: DebugModel.GetDebugPprofGoroutineHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the goroutines runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of all current goroutines.\n',
      operationId: 'GetDebugPprofGoroutine',
    },
  })
  .get('/debug/pprof/heap', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofHeapQuery,
    headers: DebugModel.GetDebugPprofHeapHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the heap runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of memory allocations for live objects.\n\nTo run **garbage collection** before sampling,\npass the `gc` query parameter with a value of `1`.\n',
      operationId: 'GetDebugPprofHeap',
    },
  })
  .get('/debug/pprof/mutex', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofMutexQuery,
    headers: DebugModel.GetDebugPprofMutexHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the mutual exclusion (mutex) runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nlock contentions.\nThe profile contains stack traces of holders of contended mutual exclusions (mutexes).\n',
      operationId: 'GetDebugPprofMutex',
    },
  })
  .get('/debug/pprof/profile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofProfileQuery,
    headers: DebugModel.GetDebugPprofProfileHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the CPU runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of program counters on the executing stack.\n',
      operationId: 'GetDebugPprofProfile',
    },
  })
  .get('/debug/pprof/threadcreate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofThreadCreateQuery,
    headers: DebugModel.GetDebugPprofThreadCreateHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the threadcreate runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to the creation of new OS threads.\n',
      operationId: 'GetDebugPprofThreadCreate',
    },
  })
  .get('/debug/pprof/trace', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DebugModel.GetDebugPprofTraceQuery,
    headers: DebugModel.GetDebugPprofTraceHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the runtime execution trace',
      description:
        'Collects profile data and returns trace execution events for the current program.\n',
      operationId: 'GetDebugPprofTrace',
    },
  })
