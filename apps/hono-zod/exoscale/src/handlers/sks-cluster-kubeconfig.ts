import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  sValidator('param', z.object({ id: z.uuid() })),
  sValidator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
