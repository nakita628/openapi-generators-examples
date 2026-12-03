import { Hono } from 'hono'
import {
  getDebugPprofAllHandler,
  getDebugPprofAllocsHandler,
  getDebugPprofBlockHandler,
  getDebugPprofCmdlineHandler,
  getDebugPprofGoroutineHandler,
  getDebugPprofHeapHandler,
  getDebugPprofMutexHandler,
  getDebugPprofProfileHandler,
  getDebugPprofThreadcreateHandler,
  getDebugPprofTraceHandler,
} from '../routes'

export const debugHandler = new Hono()
  .get(
    '/debug/pprof/all',
    getDebugPprofAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/allocs',
    getDebugPprofAllocsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/block',
    getDebugPprofBlockHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/cmdline',
    getDebugPprofCmdlineHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/goroutine',
    getDebugPprofGoroutineHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/heap',
    getDebugPprofHeapHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/mutex',
    getDebugPprofMutexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/profile',
    getDebugPprofProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/threadcreate',
    getDebugPprofThreadcreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/debug/pprof/trace',
    getDebugPprofTraceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
