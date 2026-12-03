import { Elysia } from 'elysia'
import {
  AwsCredentialsSchema,
  BuildIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  RequestUploadCredentialsInputSchema,
  RequestUploadCredentialsOutputSchema,
  S3LocationSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftRequestuploadcredentialsModel } from './model'

export const xAmzTargetGameliftRequestuploadcredentials = new Elysia()
  .model({
    AwsCredentials: AwsCredentialsSchema,
    BuildIdOrArn: BuildIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    RequestUploadCredentialsInput: RequestUploadCredentialsInputSchema,
    RequestUploadCredentialsOutput: RequestUploadCredentialsOutputSchema,
    S3Location: S3LocationSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.RequestUploadCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftRequestuploadcredentialsModel.RequestUploadCredentialsHeaders,
    body: 'RequestUploadCredentialsInput',
    response: {
      200: 'RequestUploadCredentialsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a fresh set of credentials for use when uploading a new set of game build files to Amazon GameLift\'s Amazon S3. This is done as part of the build creation process; see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">GameSession</a>.</p> <p>To request new credentials, specify the build ID as returned with an initial <code>CreateBuild</code> request. If successful, a new set of credentials are returned, along with the S3 storage location associated with the build ID.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-cli-uploading.html#gamelift-build-cli-uploading-create-build"> Create a Build with Files in S3</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'RequestUploadCredentials',
    },
  })
