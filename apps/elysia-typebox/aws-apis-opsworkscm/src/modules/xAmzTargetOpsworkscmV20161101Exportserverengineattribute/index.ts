import { Elysia } from 'elysia'
import {
  EngineAttributeSchema,
  EngineAttributeNameSchema,
  EngineAttributeValueSchema,
  EngineAttributesSchema,
  ExportServerEngineAttributeRequestSchema,
  ExportServerEngineAttributeResponseSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101ExportserverengineattributeModel } from './model'

export const xAmzTargetOpsworkscmV20161101Exportserverengineattribute = new Elysia()
  .model({
    EngineAttribute: EngineAttributeSchema,
    EngineAttributeName: EngineAttributeNameSchema,
    EngineAttributeValue: EngineAttributeValueSchema,
    EngineAttributes: EngineAttributesSchema,
    ExportServerEngineAttributeRequest: ExportServerEngineAttributeRequestSchema,
    ExportServerEngineAttributeResponse: ExportServerEngineAttributeResponseSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworkscmV20161101ExportserverengineattributeModel.ExportServerEngineAttributeHeaders,
      body: 'ExportServerEngineAttributeRequest',
      response: {
        200: 'ExportServerEngineAttributeResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          '<p> Exports a specified server engine attribute as a base64-encoded string. For example, you can export user data that you can use in EC2 to associate nodes with a server. </p> <p> This operation is synchronous. </p> <p> A <code>ValidationException</code> is raised when parameters of the request are not valid. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. An <code>InvalidStateException</code> is thrown when the server is in any of the following states: CREATING, TERMINATED, FAILED or DELETING. </p>',
        operationId: 'ExportServerEngineAttribute',
      },
    },
  )
