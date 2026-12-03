import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CheckRequestSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator('form', CheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
