import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SksKubeconfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
