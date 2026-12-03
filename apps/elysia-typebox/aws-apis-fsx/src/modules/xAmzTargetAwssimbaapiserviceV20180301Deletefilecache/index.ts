import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  ClientRequestTokenSchema,
  DeleteFileCacheRequestSchema,
  DeleteFileCacheResponseSchema,
  FileCacheIdSchema,
  FileCacheLifecycleSchema,
  FileCacheNotFoundSchema,
  IncompatibleParameterErrorSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletefilecacheModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletefilecache = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DeleteFileCacheRequest: DeleteFileCacheRequestSchema,
    DeleteFileCacheResponse: DeleteFileCacheResponseSchema,
    FileCacheId: FileCacheIdSchema,
    FileCacheLifecycle: FileCacheLifecycleSchema,
    FileCacheNotFound: FileCacheNotFoundSchema,
    IncompatibleParameterError: IncompatibleParameterErrorSchema,
    InternalServerError: InternalServerErrorSchema,
    ServiceLimitExceeded: ServiceLimitExceededSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteFileCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301DeletefilecacheModel.DeleteFileCacheHeaders,
    body: 'DeleteFileCacheRequest',
    response: {
      200: 'DeleteFileCacheResponse',
      480: 'BadRequest',
      481: 'IncompatibleParameterError',
      482: 'FileCacheNotFound',
      483: 'ServiceLimitExceeded',
      484: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone.</p> <p>The <code>DeleteFileCache</code> operation returns while the cache has the <code>DELETING</code> status. You can check the cache deletion status by calling the <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileCaches.html">DescribeFileCaches</a> operation, which returns a list of caches in your account. If you pass the cache ID for a deleted cache, the <code>DescribeFileCaches</code> operation returns a <code>FileCacheNotFound</code> error.</p> <important> <p>The data in a deleted cache is also deleted and can\'t be recovered by any means.</p> </important>',
      operationId: 'DeleteFileCache',
    },
  })
