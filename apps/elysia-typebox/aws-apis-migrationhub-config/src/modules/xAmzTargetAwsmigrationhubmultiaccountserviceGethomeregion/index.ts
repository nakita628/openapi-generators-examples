import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetHomeRegionRequestSchema,
  GetHomeRegionResultSchema,
  HomeRegionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubmultiaccountserviceGethomeregionModel } from './model'

export const xAmzTargetAwsmigrationhubmultiaccountserviceGethomeregion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetHomeRegionRequest: GetHomeRegionRequestSchema,
    GetHomeRegionResult: GetHomeRegionResultSchema,
    HomeRegion: HomeRegionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsmigrationhubmultiaccountserviceGethomeregionModel.GetHomeRegionHeaders,
      body: 'GetHomeRegionRequest',
      response: {
        200: 'GetHomeRegionResult',
        480: 'InternalServerError',
        481: 'ServiceUnavailableException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description:
          "Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call <code>GetHomeRegion</code> at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region.",
        operationId: 'GetHomeRegion',
      },
    },
  )
