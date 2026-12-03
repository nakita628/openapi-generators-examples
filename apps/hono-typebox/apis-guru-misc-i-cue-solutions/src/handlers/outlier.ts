import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OutliersRequestSchema } from '../components'

export const outlierHandler = new Hono().post(
  '/outlier',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator('json', OutliersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
