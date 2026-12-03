import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  AuthorizedUrlSchema,
  CreateApplicationPresignedUrlRequestSchema,
  CreateApplicationPresignedUrlResponseSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SessionExpirationDurationInSecondsSchema,
  UrlTypeSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523CreateapplicationpresignedurlModel } from './model'

export const xAmzTargetKinesisanalytics20180523Createapplicationpresignedurl = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    AuthorizedUrl: AuthorizedUrlSchema,
    CreateApplicationPresignedUrlRequest: CreateApplicationPresignedUrlRequestSchema,
    CreateApplicationPresignedUrlResponse: CreateApplicationPresignedUrlResponseSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionExpirationDurationInSeconds: SessionExpirationDurationInSecondsSchema,
    UrlType: UrlTypeSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523CreateapplicationpresignedurlModel.CreateApplicationPresignedUrlHeaders,
      body: 'CreateApplicationPresignedUrlRequest',
      response: {
        200: 'CreateApplicationPresignedUrlResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
      },
      detail: {
        tags: [],
        description:
          "<p>Creates and returns a URL that you can use to connect to an application's extension.</p> <p>The IAM role or user used to call this API defines the permissions to access the extension. After the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request that attempts to connect to the extension. </p> <p>You control the amount of time that the URL will be valid using the <code>SessionExpirationDurationInSeconds</code> parameter. If you do not provide this parameter, the returned URL is valid for twelve hours.</p> <note> <p>The URL that you get from a call to CreateApplicationPresignedUrl must be used within 3 minutes to be valid. If you first try to use the URL after the 3-minute limit expires, the service returns an HTTP 403 Forbidden error.</p> </note>",
        operationId: 'CreateApplicationPresignedUrl',
      },
    },
  )
