import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  tbValidator('query', Type.Object({ 'include-deprecated': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
