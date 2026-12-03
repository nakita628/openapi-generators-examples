import { Elysia } from 'elysia'
import { SksKubeconfigRequestSchema } from '../../components/schemas'
import { SksClusterKubeconfigModel } from './model'

export const sksClusterKubeconfig = new Elysia()
  .model({ SksKubeconfigRequest: SksKubeconfigRequestSchema })
  .post('/sks-cluster-kubeconfig/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SksClusterKubeconfigModel.generateSksClusterKubeconfigParams,
    body: 'SksKubeconfigRequest',
    response: { 200: SksClusterKubeconfigModel.generateSksClusterKubeconfigResponse200 },
    detail: {
      tags: ['cluster'],
      summary: 'Generate a new Kubeconfig file for a SKS cluster',
      description: 'This operation returns a Kubeconfig file encoded in base64.',
      operationId: 'generate-sks-cluster-kubeconfig',
    },
  })
