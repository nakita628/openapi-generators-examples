import { Elysia } from 'elysia'
import {
  DeleteFleetAdvisorDatabasesRequestSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
  InvalidOperationFaultSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletefleetadvisordatabasesModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletefleetadvisordatabases = new Elysia()
  .model({
    DeleteFleetAdvisorDatabasesRequest: DeleteFleetAdvisorDatabasesRequestSchema,
    DeleteFleetAdvisorDatabasesResponse: DeleteFleetAdvisorDatabasesResponseSchema,
    InvalidOperationFault: InvalidOperationFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101DeletefleetadvisordatabasesModel.DeleteFleetAdvisorDatabasesHeaders,
      body: 'DeleteFleetAdvisorDatabasesRequest',
      response: {
        200: 'DeleteFleetAdvisorDatabasesResponse',
        480: 'ResourceNotFoundFault',
        481: 'InvalidOperationFault',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified Fleet Advisor collector databases.',
        operationId: 'DeleteFleetAdvisorDatabases',
      },
    },
  )
