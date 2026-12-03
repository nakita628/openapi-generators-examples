import { Elysia } from 'elysia'
import {
  AssociateWebsiteCertificateAuthorityResponseSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AssociatewebsitecertificateauthorityModel } from './model'

export const associatewebsitecertificateauthority = new Elysia()
  .model({
    AssociateWebsiteCertificateAuthorityResponse:
      AssociateWebsiteCertificateAuthorityResponseSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/associateWebsiteCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociatewebsitecertificateauthorityModel.AssociateWebsiteCertificateAuthorityHeaders,
    body: AssociatewebsitecertificateauthorityModel.AssociateWebsiteCertificateAuthorityBody,
    response: {
      200: 'AssociateWebsiteCertificateAuthorityResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ResourceAlreadyExistsException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Imports the root certificate of a certificate authority (CA) used to obtain TLS certificates used by associated websites within the company network.',
      operationId: 'AssociateWebsiteCertificateAuthority',
    },
  })
