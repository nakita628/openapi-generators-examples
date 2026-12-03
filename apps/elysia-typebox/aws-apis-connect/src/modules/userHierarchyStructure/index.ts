import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelSchema,
  HierarchyLevelIdSchema,
  HierarchyLevelNameSchema,
  HierarchyLevelUpdateSchema,
  HierarchyStructureSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { UserHierarchyStructureModel } from './model'

export const userHierarchyStructure = new Elysia()
  .model({
    ARN: ARNSchema,
    DescribeUserHierarchyStructureResponse: DescribeUserHierarchyStructureResponseSchema,
    HierarchyLevel: HierarchyLevelSchema,
    HierarchyLevelId: HierarchyLevelIdSchema,
    HierarchyLevelName: HierarchyLevelNameSchema,
    HierarchyLevelUpdate: HierarchyLevelUpdateSchema,
    HierarchyStructure: HierarchyStructureSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/user-hierarchy-structure/:InstanceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyStructureModel.DescribeUserHierarchyStructureParams,
    headers: UserHierarchyStructureModel.DescribeUserHierarchyStructureHeaders,
    response: {
      200: 'DescribeUserHierarchyStructureResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Describes the hierarchy structure of the specified Amazon Connect instance.',
      operationId: 'DescribeUserHierarchyStructure',
    },
  })
  .post('/user-hierarchy-structure/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyStructureModel.UpdateUserHierarchyStructureParams,
    headers: UserHierarchyStructureModel.UpdateUserHierarchyStructureHeaders,
    body: UserHierarchyStructureModel.UpdateUserHierarchyStructureBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.',
      operationId: 'UpdateUserHierarchyStructure',
    },
  })
