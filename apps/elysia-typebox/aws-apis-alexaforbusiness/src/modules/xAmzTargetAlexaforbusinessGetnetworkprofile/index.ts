import { Elysia } from 'elysia'
import {
  ArnSchema,
  CurrentWiFiPasswordSchema,
  GetNetworkProfileRequestSchema,
  GetNetworkProfileResponseSchema,
  InvalidSecretsManagerResourceExceptionSchema,
  NetworkEapMethodSchema,
  NetworkProfileSchema,
  NetworkProfileDescriptionSchema,
  NetworkProfileNameSchema,
  NetworkSecurityTypeSchema,
  NetworkSsidSchema,
  NextWiFiPasswordSchema,
  NotFoundExceptionSchema,
  TrustAnchorSchema,
  TrustAnchorListSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetnetworkprofileModel } from './model'

export const xAmzTargetAlexaforbusinessGetnetworkprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    CurrentWiFiPassword: CurrentWiFiPasswordSchema,
    GetNetworkProfileRequest: GetNetworkProfileRequestSchema,
    GetNetworkProfileResponse: GetNetworkProfileResponseSchema,
    InvalidSecretsManagerResourceException: InvalidSecretsManagerResourceExceptionSchema,
    NetworkEapMethod: NetworkEapMethodSchema,
    NetworkProfile: NetworkProfileSchema,
    NetworkProfileDescription: NetworkProfileDescriptionSchema,
    NetworkProfileName: NetworkProfileNameSchema,
    NetworkSecurityType: NetworkSecurityTypeSchema,
    NetworkSsid: NetworkSsidSchema,
    NextWiFiPassword: NextWiFiPasswordSchema,
    NotFoundException: NotFoundExceptionSchema,
    TrustAnchor: TrustAnchorSchema,
    TrustAnchorList: TrustAnchorListSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetnetworkprofileModel.GetNetworkProfileHeaders,
    body: 'GetNetworkProfileRequest',
    response: {
      200: 'GetNetworkProfileResponse',
      480: 'NotFoundException',
      481: 'InvalidSecretsManagerResourceException',
    },
    detail: {
      tags: [],
      description: 'Gets the network profile details by the network profile ARN.',
      operationId: 'GetNetworkProfile',
    },
  })
