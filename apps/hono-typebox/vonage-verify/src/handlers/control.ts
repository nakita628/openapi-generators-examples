import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ControlRequestSchema } from '../components'

export const controlHandler = new Hono().post(
  '/control/:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator('form', ControlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
