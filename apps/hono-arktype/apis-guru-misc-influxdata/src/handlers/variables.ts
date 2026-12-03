import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelMappingSchema, VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    sValidator('query', type({ 'org?': 'string', 'orgID?': 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables/:variableID/labels',
    sValidator('param', type({ variableID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    sValidator('param', type({ variableID: 'string', labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
