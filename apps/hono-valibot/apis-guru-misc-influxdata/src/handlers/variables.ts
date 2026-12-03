import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LabelMappingSchema, VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables/:variableID/labels',
    sValidator('param', v.object({ variableID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    sValidator('param', v.object({ variableID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
