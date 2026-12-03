import { Hono } from 'hono'
import {
  postV2ControllerDebuggeesRegisterHandler,
  getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler,
  putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler,
  getV2DebuggerDebuggeesHandler,
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler,
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler,
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler,
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/controller/debuggees/register',
    postV2ControllerDebuggeesRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/controller/debuggees/:debuggeeId/breakpoints',
    getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/controller/debuggees/:debuggeeId/breakpoints/:id',
    putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/debugger/debuggees',
    getV2DebuggerDebuggeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints',
    getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/set',
    postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId',
    getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId',
    deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
