import { Elysia } from 'elysia'
import {
  AnywhereConfigurationSchema,
  ConflictExceptionSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MetricGroupSchema,
  MetricGroupListSchema,
  NonNegativeLimitedLengthDoubleSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  ProtectionPolicySchema,
  ResourceCreationLimitPolicySchema,
  UnauthorizedExceptionSchema,
  UpdateFleetAttributesInputSchema,
  UpdateFleetAttributesOutputSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatefleetattributesModel } from './model'

export const xAmzTargetGameliftUpdatefleetattributes = new Elysia()
  .model({
    AnywhereConfiguration: AnywhereConfigurationSchema,
    ConflictException: ConflictExceptionSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MetricGroup: MetricGroupSchema,
    MetricGroupList: MetricGroupListSchema,
    NonNegativeLimitedLengthDouble: NonNegativeLimitedLengthDoubleSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    ProtectionPolicy: ProtectionPolicySchema,
    ResourceCreationLimitPolicy: ResourceCreationLimitPolicySchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateFleetAttributesInput: UpdateFleetAttributesInputSchema,
    UpdateFleetAttributesOutput: UpdateFleetAttributesOutputSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateFleetAttributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatefleetattributesModel.UpdateFleetAttributesHeaders,
    body: 'UpdateFleetAttributesInput',
    response: {
      200: 'UpdateFleetAttributesOutput',
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'InvalidFleetStatusException',
      483: 'LimitExceededException',
      484: 'InternalServiceException',
      485: 'InvalidRequestException',
      486: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a fleet\'s mutable attributes, including game session protection and resource creation limits.</p> <p>To update fleet attributes, specify the fleet ID and the property values that you want to change. </p> <p>If successful, an updated <code>FleetAttributes</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'UpdateFleetAttributes',
    },
  })
