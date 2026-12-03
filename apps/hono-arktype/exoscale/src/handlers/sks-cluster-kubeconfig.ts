import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  sValidator('param', type({ id: 'string.uuid' })),
  sValidator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
