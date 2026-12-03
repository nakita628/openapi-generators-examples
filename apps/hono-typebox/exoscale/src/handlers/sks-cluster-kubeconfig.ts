import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
  tbValidator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
