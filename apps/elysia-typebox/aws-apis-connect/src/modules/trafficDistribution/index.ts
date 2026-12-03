import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsRegionSchema,
  DistributionSchema,
  DistributionListSchema,
  GetTrafficDistributionResponseSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  PercentageSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TelephonyConfigSchema,
  ThrottlingExceptionSchema,
  TrafficDistributionGroupArnSchema,
  TrafficDistributionGroupIdSchema,
  UpdateTrafficDistributionResponseSchema,
} from '../../components/schemas'
import { TrafficDistributionModel } from './model'

export const trafficDistribution = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsRegion: AwsRegionSchema,
    Distribution: DistributionSchema,
    DistributionList: DistributionListSchema,
    GetTrafficDistributionResponse: GetTrafficDistributionResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Percentage: PercentageSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TelephonyConfig: TelephonyConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TrafficDistributionGroupArn: TrafficDistributionGroupArnSchema,
    TrafficDistributionGroupId: TrafficDistributionGroupIdSchema,
    UpdateTrafficDistributionResponse: UpdateTrafficDistributionResponseSchema,
  })
  .get('/traffic-distribution/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrafficDistributionModel.GetTrafficDistributionParams,
    headers: TrafficDistributionModel.GetTrafficDistributionHeaders,
    response: {
      200: 'GetTrafficDistributionResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the current traffic distribution for a given traffic distribution group.',
      operationId: 'GetTrafficDistribution',
    },
  })
  .put('/traffic-distribution/:Id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TrafficDistributionModel.UpdateTrafficDistributionParams,
    headers: TrafficDistributionModel.UpdateTrafficDistributionHeaders,
    body: TrafficDistributionModel.UpdateTrafficDistributionBody,
    response: {
      200: 'UpdateTrafficDistributionResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ResourceConflictException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the traffic distribution for a given traffic distribution group. </p> <p>For more information about updating a traffic distribution group, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/update-telephony-traffic-distribution.html">Update telephony traffic distribution across Amazon Web Services Regions </a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      operationId: 'UpdateTrafficDistribution',
    },
  })
