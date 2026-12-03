import { Elysia } from 'elysia'
import { SksClusterDeprecatedResourceSchema } from '../../components/schemas'
import { SksClusterDeprecatedResourcesModel } from './model'

export const sksClusterDeprecatedResources = new Elysia()
  .model({ SksClusterDeprecatedResource: SksClusterDeprecatedResourceSchema })
  .get('/sks-cluster-deprecated-resources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SksClusterDeprecatedResourcesModel.listSksClusterDeprecatedResourcesParams,
    response: {
      200: SksClusterDeprecatedResourcesModel.listSksClusterDeprecatedResourcesResponse200,
    },
    detail: {
      tags: ['cluster'],
      summary: 'Resources that are scheduled to be removed in future kubernetes releases',
      description: 'This operation returns the deprecated resources for a given cluster',
      operationId: 'list-sks-cluster-deprecated-resources',
    },
  })
