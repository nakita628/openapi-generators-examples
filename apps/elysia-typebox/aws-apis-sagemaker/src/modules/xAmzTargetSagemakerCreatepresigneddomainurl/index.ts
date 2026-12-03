import { Elysia } from 'elysia'
import {
  CreatePresignedDomainUrlRequestSchema,
  CreatePresignedDomainUrlResponseSchema,
  DomainIdSchema,
  ExpiresInSecondsSchema,
  PresignedDomainUrlSchema,
  ResourceNotFoundSchema,
  SessionExpirationDurationInSecondsSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatepresigneddomainurlModel } from './model'

export const xAmzTargetSagemakerCreatepresigneddomainurl = new Elysia()
  .model({
    CreatePresignedDomainUrlRequest: CreatePresignedDomainUrlRequestSchema,
    CreatePresignedDomainUrlResponse: CreatePresignedDomainUrlResponseSchema,
    DomainId: DomainIdSchema,
    ExpiresInSeconds: ExpiresInSecondsSchema,
    PresignedDomainUrl: PresignedDomainUrlSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SessionExpirationDurationInSeconds: SessionExpirationDurationInSecondsSchema,
    SpaceName: SpaceNameSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreatePresignedDomainUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatepresigneddomainurlModel.CreatePresignedDomainUrlHeaders,
    body: 'CreatePresignedDomainUrlRequest',
    response: { 200: 'CreatePresignedDomainUrlResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Creates a URL for a specified UserProfile in a Domain. When accessed in a web browser, the user will be automatically signed in to Amazon SageMaker Studio, and granted access to all of the Apps and files associated with the Domain\'s Amazon Elastic File System (EFS) volume. This operation can only be called when the authentication mode equals IAM. </p> <p>The IAM role or user passed to this API defines the permissions to access the app. Once the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request and WebSocket frame that attempts to connect to the app.</p> <p>You can restrict access to this API and to the URL that it returns to a list of IP addresses, Amazon VPCs or Amazon VPC Endpoints that you specify. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-interface-endpoint.html">Connect to SageMaker Studio Through an Interface VPC Endpoint</a> .</p> <note> <p>The URL that you get from a call to <code>CreatePresignedDomainUrl</code> has a default timeout of 5 minutes. You can configure this value using <code>ExpiresInSeconds</code>. If you try to use the URL after the timeout limit expires, you are directed to the Amazon Web Services console sign-in page.</p> </note>',
      operationId: 'CreatePresignedDomainUrl',
    },
  })
