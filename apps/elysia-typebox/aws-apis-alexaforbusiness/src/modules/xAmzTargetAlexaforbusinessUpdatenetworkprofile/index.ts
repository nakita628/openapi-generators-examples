import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  CurrentWiFiPasswordSchema,
  InvalidCertificateAuthorityExceptionSchema,
  InvalidSecretsManagerResourceExceptionSchema,
  NameInUseExceptionSchema,
  NetworkProfileDescriptionSchema,
  NetworkProfileNameSchema,
  NextWiFiPasswordSchema,
  NotFoundExceptionSchema,
  TrustAnchorSchema,
  TrustAnchorListSchema,
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdatenetworkprofileModel } from './model'

export const xAmzTargetAlexaforbusinessUpdatenetworkprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CurrentWiFiPassword: CurrentWiFiPasswordSchema,
    InvalidCertificateAuthorityException: InvalidCertificateAuthorityExceptionSchema,
    InvalidSecretsManagerResourceException: InvalidSecretsManagerResourceExceptionSchema,
    NameInUseException: NameInUseExceptionSchema,
    NetworkProfileDescription: NetworkProfileDescriptionSchema,
    NetworkProfileName: NetworkProfileNameSchema,
    NextWiFiPassword: NextWiFiPasswordSchema,
    NotFoundException: NotFoundExceptionSchema,
    TrustAnchor: TrustAnchorSchema,
    TrustAnchorList: TrustAnchorListSchema,
    UpdateNetworkProfileRequest: UpdateNetworkProfileRequestSchema,
    UpdateNetworkProfileResponse: UpdateNetworkProfileResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdatenetworkprofileModel.UpdateNetworkProfileHeaders,
    body: 'UpdateNetworkProfileRequest',
    response: {
      200: 'UpdateNetworkProfileResponse',
      480: 'NotFoundException',
      481: 'NameInUseException',
      482: 'ConcurrentModificationException',
      483: 'InvalidCertificateAuthorityException',
      484: 'InvalidSecretsManagerResourceException',
    },
    detail: {
      tags: [],
      description: 'Updates a network profile by the network profile ARN.',
      operationId: 'UpdateNetworkProfile',
    },
  })
