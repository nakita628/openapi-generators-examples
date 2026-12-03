import { Elysia, t } from 'elysia'
import {
  DeleteFeatureGroupRequestSchema,
  FeatureGroupNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletefeaturegroupModel } from './model'

export const xAmzTargetSagemakerDeletefeaturegroup = new Elysia()
  .model({
    DeleteFeatureGroupRequest: DeleteFeatureGroupRequestSchema,
    FeatureGroupName: FeatureGroupNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteFeatureGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletefeaturegroupModel.DeleteFeatureGroupHeaders,
    body: 'DeleteFeatureGroupRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Delete the <code>FeatureGroup</code> and any data that was written to the <code>OnlineStore</code> of the <code>FeatureGroup</code>. Data cannot be accessed from the <code>OnlineStore</code> immediately after <code>DeleteFeatureGroup</code> is called. </p> <p>Data written into the <code>OfflineStore</code> will not be deleted. The Amazon Web Services Glue database and tables that are automatically created for your <code>OfflineStore</code> are not deleted. </p>',
      operationId: 'DeleteFeatureGroup',
    },
  })
