import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateLocationInputSchema,
  CreateLocationOutputSchema,
  CustomInputLocationStringModelSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  LocationArnModelSchema,
  LocationModelSchema,
  LocationStringModelSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftCreatelocationModel } from './model'

export const xAmzTargetGameliftCreatelocation = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateLocationInput: CreateLocationInputSchema,
    CreateLocationOutput: CreateLocationOutputSchema,
    CustomInputLocationStringModel: CustomInputLocationStringModelSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LocationArnModel: LocationArnModelSchema,
    LocationModel: LocationModelSchema,
    LocationStringModel: LocationStringModelSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.CreateLocation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftCreatelocationModel.CreateLocationHeaders,
    body: 'CreateLocationInput',
    response: {
      200: 'CreateLocationOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'LimitExceededException',
      483: 'ConflictException',
      484: 'TaggingFailedException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Creates a custom location for use in an Anywhere fleet.',
      operationId: 'CreateLocation',
    },
  })
