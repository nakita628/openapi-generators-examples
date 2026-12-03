import { Elysia } from 'elysia'
import {
  DescribeNodeAssociationStatusRequestSchema,
  DescribeNodeAssociationStatusResponseSchema,
  EngineAttributeSchema,
  EngineAttributeNameSchema,
  EngineAttributeValueSchema,
  EngineAttributesSchema,
  NodeAssociationStatusSchema,
  NodeAssociationStatusTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DescribenodeassociationstatusModel } from './model'

export const xAmzTargetOpsworkscmV20161101Describenodeassociationstatus = new Elysia()
  .model({
    DescribeNodeAssociationStatusRequest: DescribeNodeAssociationStatusRequestSchema,
    DescribeNodeAssociationStatusResponse: DescribeNodeAssociationStatusResponseSchema,
    EngineAttribute: EngineAttributeSchema,
    EngineAttributeName: EngineAttributeNameSchema,
    EngineAttributeValue: EngineAttributeValueSchema,
    EngineAttributes: EngineAttributesSchema,
    NodeAssociationStatus: NodeAssociationStatusSchema,
    NodeAssociationStatusToken: NodeAssociationStatusTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworkscmV20161101DescribenodeassociationstatusModel.DescribeNodeAssociationStatusHeaders,
      body: 'DescribeNodeAssociationStatusRequest',
      response: {
        200: 'DescribeNodeAssociationStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p> Returns the current status of an existing association or disassociation request. </p> <p> A <code>ResourceNotFoundException</code> is thrown when no recent association or disassociation request with the specified token is found, or when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
        operationId: 'DescribeNodeAssociationStatus',
      },
    },
  )
