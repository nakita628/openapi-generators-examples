import { Elysia } from 'elysia'
import {
  DependentServiceSchema,
  DependentServiceListSchema,
  InvalidNextTokenExceptionSchema,
  InvalidResourceExceptionSchema,
  ListLimitSchema,
  ListServiceVersionsRequestSchema,
  ListServiceVersionsResultSchema,
  ServiceNameSchema,
  ServiceVersionSchema,
  ServiceVersionListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListserviceversions = new Elysia()
  .model({
    DependentService: DependentServiceSchema,
    DependentServiceList: DependentServiceListSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    ListLimit: ListLimitSchema,
    ListServiceVersionsRequest: ListServiceVersionsRequestSchema,
    ListServiceVersionsResult: ListServiceVersionsResultSchema,
    ServiceName: ServiceNameSchema,
    ServiceVersion: ServiceVersionSchema,
    ServiceVersionList: ServiceVersionListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceListserviceversionsModel.ListServiceVersionsHeaders,
      body: 'ListServiceVersionsRequest',
      response: {
        200: 'ListServiceVersionsResult',
        480: 'InvalidNextTokenException',
        481: 'InvalidResourceException',
      },
      detail: {
        tags: [],
        description:
          'Lists all supported versions for Snow on-device services. Returns an array of <code>ServiceVersion</code> object containing the supported versions for a particular service.',
        operationId: 'ListServiceVersions',
      },
    },
  )
