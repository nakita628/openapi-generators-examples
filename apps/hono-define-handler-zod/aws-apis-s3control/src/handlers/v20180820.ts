import { Hono } from 'hono'
import {
  getV20180820AccesspointNameXAmzAccountIdHandler,
  putV20180820AccesspointNameXAmzAccountIdHandler,
  deleteV20180820AccesspointNameXAmzAccountIdHandler,
  getV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler,
  putV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler,
  deleteV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler,
  putV20180820BucketNameHandler,
  getV20180820JobsXAmzAccountIdHandler,
  postV20180820JobsXAmzAccountIdHandler,
  postV20180820AsyncRequestsMrapCreateXAmzAccountIdHandler,
  getV20180820AccesspointNamePolicyXAmzAccountIdHandler,
  putV20180820AccesspointNamePolicyXAmzAccountIdHandler,
  deleteV20180820AccesspointNamePolicyXAmzAccountIdHandler,
  getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler,
  putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler,
  deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler,
  getV20180820BucketNameXAmzAccountIdHandler,
  deleteV20180820BucketNameXAmzAccountIdHandler,
  getV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler,
  putV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler,
  deleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler,
  getV20180820BucketNamePolicyXAmzAccountIdHandler,
  putV20180820BucketNamePolicyXAmzAccountIdHandler,
  deleteV20180820BucketNamePolicyXAmzAccountIdHandler,
  getV20180820BucketNameReplicationXAmzAccountIdHandler,
  putV20180820BucketNameReplicationXAmzAccountIdHandler,
  deleteV20180820BucketNameReplicationXAmzAccountIdHandler,
  getV20180820BucketNameTaggingXAmzAccountIdHandler,
  putV20180820BucketNameTaggingXAmzAccountIdHandler,
  deleteV20180820BucketNameTaggingXAmzAccountIdHandler,
  getV20180820JobsIdTaggingXAmzAccountIdHandler,
  putV20180820JobsIdTaggingXAmzAccountIdHandler,
  deleteV20180820JobsIdTaggingXAmzAccountIdHandler,
  postV20180820AsyncRequestsMrapDeleteXAmzAccountIdHandler,
  getV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler,
  putV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler,
  deleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler,
  getV20180820StoragelensStoragelensidXAmzAccountIdHandler,
  putV20180820StoragelensStoragelensidXAmzAccountIdHandler,
  deleteV20180820StoragelensStoragelensidXAmzAccountIdHandler,
  getV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler,
  putV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler,
  deleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler,
  getV20180820JobsIdXAmzAccountIdHandler,
  getV20180820AsyncRequestsMrapRequestTokenXAmzAccountIdHandler,
  getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler,
  putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler,
  getV20180820AccesspointNamePolicyStatusXAmzAccountIdHandler,
  getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdHandler,
  getV20180820BucketNameVersioningXAmzAccountIdHandler,
  putV20180820BucketNameVersioningXAmzAccountIdHandler,
  getV20180820MrapInstancesNameXAmzAccountIdHandler,
  getV20180820MrapInstancesNamePolicyXAmzAccountIdHandler,
  getV20180820MrapInstancesNamePolicystatusXAmzAccountIdHandler,
  getV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler,
  patchV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler,
  getV20180820AccesspointXAmzAccountIdHandler,
  getV20180820AccesspointforobjectlambdaXAmzAccountIdHandler,
  getV20180820MrapInstancesXAmzAccountIdHandler,
  getV20180820BucketXAmzAccountIdHandler,
  getV20180820StoragelensXAmzAccountIdHandler,
  postV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdHandler,
  postV20180820JobsIdPriorityXAmzAccountIdPriorityHandler,
  postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusHandler,
} from '../routes'

export const v20180820Handler = new Hono()
  .get(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    getV20180820AccesspointNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    putV20180820AccesspointNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    deleteV20180820AccesspointNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    getV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    putV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    deleteV20180820AccesspointforobjectlambdaNameXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/bucket/:name',
    putV20180820BucketNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/jobs#x-amz-account-id',
    getV20180820JobsXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v20180820/jobs#x-amz-account-id',
    postV20180820JobsXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v20180820/async-requests/mrap/create#x-amz-account-id',
    postV20180820AsyncRequestsMrapCreateXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    getV20180820AccesspointNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    putV20180820AccesspointNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    deleteV20180820AccesspointNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/bucket/:name#x-amz-account-id',
    getV20180820BucketNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/bucket/:name#x-amz-account-id',
    deleteV20180820BucketNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    getV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    putV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    deleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    getV20180820BucketNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    putV20180820BucketNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    deleteV20180820BucketNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    getV20180820BucketNameReplicationXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    putV20180820BucketNameReplicationXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    deleteV20180820BucketNameReplicationXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    getV20180820BucketNameTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    putV20180820BucketNameTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    deleteV20180820BucketNameTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    getV20180820JobsIdTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    putV20180820JobsIdTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    deleteV20180820JobsIdTaggingXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v20180820/async-requests/mrap/delete#x-amz-account-id',
    postV20180820AsyncRequestsMrapDeleteXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    getV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    putV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    deleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    getV20180820StoragelensStoragelensidXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    putV20180820StoragelensStoragelensidXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    deleteV20180820StoragelensStoragelensidXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    getV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    putV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    deleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/jobs/:id#x-amz-account-id',
    getV20180820JobsIdXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/async-requests/mrap/:request_token#x-amz-account-id',
    getV20180820AsyncRequestsMrapRequestTokenXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/accesspoint/:name/policyStatus#x-amz-account-id',
    getV20180820AccesspointNamePolicyStatusXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policyStatus#x-amz-account-id',
    getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    getV20180820BucketNameVersioningXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    putV20180820BucketNameVersioningXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/mrap/instances/:name#x-amz-account-id',
    getV20180820MrapInstancesNameXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/mrap/instances/:name/policy#x-amz-account-id',
    getV20180820MrapInstancesNamePolicyXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/mrap/instances/:name/policystatus#x-amz-account-id',
    getV20180820MrapInstancesNamePolicystatusXAmzAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    getV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    patchV20180820MrapInstancesMrapRoutesXAmzAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspoint#x-amz-account-id',
    getV20180820AccesspointXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/accesspointforobjectlambda#x-amz-account-id',
    getV20180820AccesspointforobjectlambdaXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/mrap/instances#x-amz-account-id',
    getV20180820MrapInstancesXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/bucket#x-amz-account-id',
    getV20180820BucketXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v20180820/storagelens#x-amz-account-id',
    getV20180820StoragelensXAmzAccountIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
    postV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v20180820/jobs/:id/priority#x-amz-account-id&priority',
    postV20180820JobsIdPriorityXAmzAccountIdPriorityHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v20180820/jobs/:id/status#x-amz-account-id&requestedJobStatus',
    postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
