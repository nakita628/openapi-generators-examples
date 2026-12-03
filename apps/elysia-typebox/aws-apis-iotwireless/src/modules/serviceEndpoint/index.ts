import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CertificatePEMSchema,
  EndPointSchema,
  GetServiceEndpointResponseSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  WirelessGatewayServiceTypeSchema,
} from '../../components/schemas'
import { ServiceEndpointModel } from './model'

export const serviceEndpoint = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CertificatePEM: CertificatePEMSchema,
    EndPoint: EndPointSchema,
    GetServiceEndpointResponse: GetServiceEndpointResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    WirelessGatewayServiceType: WirelessGatewayServiceTypeSchema,
  })
  .get('/service-endpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ServiceEndpointModel.GetServiceEndpointQuery,
    headers: ServiceEndpointModel.GetServiceEndpointHeaders,
    response: {
      200: 'GetServiceEndpointResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections.',
      operationId: 'GetServiceEndpoint',
    },
  })
