import { Elysia } from 'elysia'
import {
  DeleteResourcesByExternalIdInputSchema,
  DeleteResourcesByExternalIdOutputSchema,
  ExternalIdSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeleteresourcesbyexternalidModel } from './model'

export const xAmzTargetCodedeploy20141006Deleteresourcesbyexternalid = new Elysia()
  .model({
    DeleteResourcesByExternalIdInput: DeleteResourcesByExternalIdInputSchema,
    DeleteResourcesByExternalIdOutput: DeleteResourcesByExternalIdOutputSchema,
    ExternalId: ExternalIdSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006DeleteresourcesbyexternalidModel.DeleteResourcesByExternalIdHeaders,
      body: 'DeleteResourcesByExternalIdInput',
      response: { 200: 'DeleteResourcesByExternalIdOutput' },
      detail: {
        tags: [],
        description: 'Deletes resources linked to an external ID.',
        operationId: 'DeleteResourcesByExternalId',
      },
    },
  )
