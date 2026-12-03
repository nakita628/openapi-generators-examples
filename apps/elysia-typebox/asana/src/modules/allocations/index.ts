import { Elysia } from 'elysia'
import {
  AllocationBaseSchema,
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { AllocationsModel } from './model'

export const allocations = new Elysia()
  .model({
    AllocationBase: AllocationBaseSchema,
    AllocationRequest: AllocationRequestSchema,
    AllocationResponse: AllocationResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    ProjectCompact: ProjectCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/allocations/:allocation_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AllocationsModel.getAllocationParams,
    query: AllocationsModel.getAllocationQuery,
    response: {
      200: AllocationsModel.getAllocationResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Allocations'],
      summary: 'Get an allocation',
      description: 'Returns the complete allocation record for a single allocation.',
      operationId: 'getAllocation',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .put('/allocations/:allocation_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AllocationsModel.updateAllocationParams,
    query: AllocationsModel.updateAllocationQuery,
    body: AllocationsModel.updateAllocationBody,
    response: {
      200: AllocationsModel.updateAllocationResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Allocations'],
      summary: 'Update an allocation',
      description:
        'An existing allocation can be updated by making a PUT request on the URL for\nthat allocation. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated allocation record.',
      operationId: 'updateAllocation',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/allocations/:allocation_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AllocationsModel.deleteAllocationParams,
    query: AllocationsModel.deleteAllocationQuery,
    response: {
      200: AllocationsModel.deleteAllocationResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Allocations'],
      summary: 'Delete an allocation',
      description:
        'A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.\n\nReturns an empty data record.',
      operationId: 'deleteAllocation',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/allocations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AllocationsModel.getAllocationsQuery,
    response: {
      200: AllocationsModel.getAllocationsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Allocations'],
      summary: 'Get multiple allocations',
      description:
        'Returns a list of allocations filtered to a specific project, user or placeholder.',
      operationId: 'getAllocations',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/allocations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AllocationsModel.createAllocationQuery,
    body: AllocationsModel.createAllocationBody,
    response: {
      201: AllocationsModel.createAllocationResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Allocations'],
      summary: 'Create an allocation',
      description:
        'Creates a new allocation.\n\nReturns the full record of the newly created allocation.',
      operationId: 'createAllocation',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
