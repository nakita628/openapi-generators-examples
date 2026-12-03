import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  InvalidateProjectCacheInputSchema,
  InvalidateProjectCacheOutputSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006InvalidateprojectcacheModel } from './model'

export const xAmzTargetCodebuild20161006Invalidateprojectcache = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidateProjectCacheInput: InvalidateProjectCacheInputSchema,
    InvalidateProjectCacheOutput: InvalidateProjectCacheOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.InvalidateProjectCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006InvalidateprojectcacheModel.InvalidateProjectCacheHeaders,
    body: 'InvalidateProjectCacheInput',
    response: {
      200: 'InvalidateProjectCacheOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Resets the cache for a project.',
      operationId: 'InvalidateProjectCache',
    },
  })
