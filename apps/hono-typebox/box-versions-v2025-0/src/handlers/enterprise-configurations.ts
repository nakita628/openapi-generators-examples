import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const enterpriseConfigurationsHandler = new Hono().get(
  '/enterprise_configurations/:enterprise_id',
  tbValidator('param', Type.Object({ enterprise_id: Type.String() })),
  tbValidator('query', Type.Object({ categories: Type.Array(Type.String()) })),
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
