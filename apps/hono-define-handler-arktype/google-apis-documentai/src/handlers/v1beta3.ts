import { Hono } from 'hono'
import {
  postV1beta3HumanReviewConfigReviewDocumentHandler,
  getV1beta3NameHandler,
  deleteV1beta3NameHandler,
  getV1beta3NameLocationsHandler,
  postV1beta3NameBatchProcessHandler,
  postV1beta3NameCancelHandler,
  postV1beta3NameDeployHandler,
  postV1beta3NameDisableHandler,
  postV1beta3NameEnableHandler,
  postV1beta3NameProcessHandler,
  postV1beta3NameUndeployHandler,
  getV1beta3ParentEvaluationsHandler,
  getV1beta3ParentProcessorTypesHandler,
  getV1beta3ParentProcessorVersionsHandler,
  postV1beta3ParentProcessorVersionsImportProcessorVersionHandler,
  postV1beta3ParentProcessorVersionsTrainHandler,
  getV1beta3ParentProcessorsHandler,
  postV1beta3ParentProcessorsHandler,
  getV1beta3ParentFetchProcessorTypesHandler,
  postV1beta3ProcessorVersionEvaluateProcessorVersionHandler,
  postV1beta3ProcessorSetDefaultProcessorVersionHandler,
} from '../routes'

export const v1beta3Handler = new Hono()
  .post(
    '/v1beta3/:humanReviewConfig:reviewDocument',
    postV1beta3HumanReviewConfigReviewDocumentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:name',
    getV1beta3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta3/:name',
    deleteV1beta3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:name/locations',
    getV1beta3NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:batchProcess',
    postV1beta3NameBatchProcessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:cancel',
    postV1beta3NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:deploy',
    postV1beta3NameDeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:disable',
    postV1beta3NameDisableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:enable',
    postV1beta3NameEnableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:process',
    postV1beta3NameProcessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:name:undeploy',
    postV1beta3NameUndeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:parent/evaluations',
    getV1beta3ParentEvaluationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:parent/processorTypes',
    getV1beta3ParentProcessorTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:parent/processorVersions',
    getV1beta3ParentProcessorVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:parent/processorVersions:importProcessorVersion',
    postV1beta3ParentProcessorVersionsImportProcessorVersionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta3/:parent/processorVersions:train',
    postV1beta3ParentProcessorVersionsTrainHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:parent/processors',
    getV1beta3ParentProcessorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:parent/processors',
    postV1beta3ParentProcessorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta3/:parent:fetchProcessorTypes',
    getV1beta3ParentFetchProcessorTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta3/:processorVersion:evaluateProcessorVersion',
    postV1beta3ProcessorVersionEvaluateProcessorVersionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta3/:processor:setDefaultProcessorVersion',
    postV1beta3ProcessorSetDefaultProcessorVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
