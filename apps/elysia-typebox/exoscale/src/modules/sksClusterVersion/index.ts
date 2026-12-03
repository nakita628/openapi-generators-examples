import { Elysia } from 'elysia'
import { SksClusterVersionModel } from './model'

export const sksClusterVersion = new Elysia().get('/sks-cluster-version', ({ query }) => { throw new Error('Not implemented') }, {
  query: SksClusterVersionModel.listSksClusterVersionsQuery,
  response: { 200: SksClusterVersionModel.listSksClusterVersionsResponse200 },
  detail: {
    tags: ['cluster'],
    summary: 'List available versions for SKS clusters',
    operationId: 'list-sks-cluster-versions',
  },
})
