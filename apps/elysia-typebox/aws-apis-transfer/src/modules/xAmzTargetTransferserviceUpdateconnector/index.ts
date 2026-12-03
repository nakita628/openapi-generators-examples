import { Elysia } from 'elysia'
import {
  As2ConnectorConfigSchema,
  CompressionEnumSchema,
  ConnectorIdSchema,
  EncryptionAlgSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  MdnResponseSchema,
  MdnSigningAlgSchema,
  MessageSubjectSchema,
  ProfileIdSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  ServiceUnavailableExceptionSchema,
  SigningAlgSchema,
  ThrottlingExceptionSchema,
  UpdateConnectorRequestSchema,
  UpdateConnectorResponseSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdateconnectorModel } from './model'

export const xAmzTargetTransferserviceUpdateconnector = new Elysia()
  .model({
    As2ConnectorConfig: As2ConnectorConfigSchema,
    CompressionEnum: CompressionEnumSchema,
    ConnectorId: ConnectorIdSchema,
    EncryptionAlg: EncryptionAlgSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MdnResponse: MdnResponseSchema,
    MdnSigningAlg: MdnSigningAlgSchema,
    MessageSubject: MessageSubjectSchema,
    ProfileId: ProfileIdSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SigningAlg: SigningAlgSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateConnectorRequest: UpdateConnectorRequestSchema,
    UpdateConnectorResponse: UpdateConnectorResponseSchema,
    Url: UrlSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateConnector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdateconnectorModel.UpdateConnectorHeaders,
    body: 'UpdateConnectorRequest',
    response: {
      200: 'UpdateConnectorResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceExistsException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Updates some of the parameters for an existing connector. Provide the <code>ConnectorId</code> for the connector that you want to update, along with the new values for the parameters to update.',
      operationId: 'UpdateConnector',
    },
  })
