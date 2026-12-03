import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DeleteImageResponseSchema,
  ForbiddenExceptionSchema,
  ImageBuildVersionArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeleteimageImagebuildversionarnModel } from './model'

export const deleteimageImagebuildversionarn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeleteImageResponse: DeleteImageResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/DeleteImage#imageBuildVersionArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeleteimageImagebuildversionarnModel.DeleteImageQuery,
    headers: DeleteimageImagebuildversionarnModel.DeleteImageHeaders,
    response: {
      200: 'DeleteImageResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'InvalidRequestException',
      483: 'ServiceUnavailableException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
      486: 'ResourceDependencyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container images that are created during the image build process. You must clean those up separately, using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands.</p> <ul> <li> <p>To deregister an EC2 Linux AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/deregister-ami.html">Deregister your Linux AMI</a> in the <i> <i>Amazon EC2 User Guide</i> </i>.</p> </li> <li> <p>To deregister an EC2 Windows AMI, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/deregister-ami.html">Deregister your Windows AMI</a> in the <i> <i>Amazon EC2 Windows Guide</i> </i>.</p> </li> <li> <p>To delete a container image from Amazon ECR, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/delete_image.html">Deleting an image</a> in the <i>Amazon ECR User Guide</i>.</p> </li> </ul>',
      operationId: 'DeleteImage',
    },
  })
