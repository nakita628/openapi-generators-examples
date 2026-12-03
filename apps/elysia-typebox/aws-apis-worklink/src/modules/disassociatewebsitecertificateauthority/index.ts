import { Elysia } from 'elysia'
import {
  DisassociateWebsiteCertificateAuthorityResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DisassociatewebsitecertificateauthorityModel } from './model'

export const disassociatewebsitecertificateauthority = new Elysia()
  .model({
    DisassociateWebsiteCertificateAuthorityResponse:
      DisassociateWebsiteCertificateAuthorityResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/disassociateWebsiteCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DisassociatewebsitecertificateauthorityModel.DisassociateWebsiteCertificateAuthorityHeaders,
    body: DisassociatewebsitecertificateauthorityModel.DisassociateWebsiteCertificateAuthorityBody,
    response: {
      200: 'DisassociateWebsiteCertificateAuthorityResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Removes a certificate authority (CA).',
      operationId: 'DisassociateWebsiteCertificateAuthority',
    },
  })
