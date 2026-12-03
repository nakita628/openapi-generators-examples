import { Hono } from 'hono'
import { postSksClusterKubeconfigIdHandler } from '../routes'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  postSksClusterKubeconfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
