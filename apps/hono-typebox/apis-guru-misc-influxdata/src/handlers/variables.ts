import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LabelMappingSchema, VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    tbValidator(
      'query',
      Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables/:variableID/labels',
    tbValidator('param', Type.Object({ variableID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    tbValidator('param', Type.Object({ variableID: Type.String(), labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
