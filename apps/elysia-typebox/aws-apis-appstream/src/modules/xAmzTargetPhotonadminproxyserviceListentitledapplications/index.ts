import { Elysia } from 'elysia'
import {
  EntitledApplicationSchema,
  EntitledApplicationListSchema,
  EntitlementNotFoundExceptionSchema,
  IntegerSchema,
  ListEntitledApplicationsRequestSchema,
  ListEntitledApplicationsResultSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceListentitledapplicationsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceListentitledapplications = new Elysia()
  .model({
    EntitledApplication: EntitledApplicationSchema,
    EntitledApplicationList: EntitledApplicationListSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    Integer: IntegerSchema,
    ListEntitledApplicationsRequest: ListEntitledApplicationsRequestSchema,
    ListEntitledApplicationsResult: ListEntitledApplicationsResultSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceListentitledapplicationsModel.ListEntitledApplicationsHeaders,
      body: 'ListEntitledApplicationsRequest',
      response: {
        200: 'ListEntitledApplicationsResult',
        480: 'OperationNotPermittedException',
        481: 'ResourceNotFoundException',
        482: 'EntitlementNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Retrieves a list of entitled applications.',
        operationId: 'ListEntitledApplications',
      },
    },
  )
