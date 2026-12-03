import { Elysia } from 'elysia'
import {
  ApplicationDoesNotExistExceptionSchema,
  ArnSchema,
  ArnNotSupportedExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidTagsToAddExceptionSchema,
  KeySchema,
  ResourceArnRequiredExceptionSchema,
  TagSchema,
  TagListSchema,
  TagRequiredExceptionSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006TagresourceModel } from './model'

export const xAmzTargetCodedeploy20141006Tagresource = new Elysia()
  .model({
    ApplicationDoesNotExistException: ApplicationDoesNotExistExceptionSchema,
    Arn: ArnSchema,
    ArnNotSupportedException: ArnNotSupportedExceptionSchema,
    DeploymentConfigDoesNotExistException: DeploymentConfigDoesNotExistExceptionSchema,
    DeploymentGroupDoesNotExistException: DeploymentGroupDoesNotExistExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidTagsToAddException: InvalidTagsToAddExceptionSchema,
    Key: KeySchema,
    ResourceArnRequiredException: ResourceArnRequiredExceptionSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagRequiredException: TagRequiredExceptionSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceOutput: TagResourceOutputSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceOutput',
      480: 'ResourceArnRequiredException',
      481: 'ApplicationDoesNotExistException',
      482: 'DeploymentGroupDoesNotExistException',
      483: 'DeploymentConfigDoesNotExistException',
      484: 'TagRequiredException',
      485: 'InvalidTagsToAddException',
      486: 'ArnNotSupportedException',
      487: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        ' Associates the list of tags in the input <code>Tags</code> parameter with the resource identified by the <code>ResourceArn</code> input parameter. ',
      operationId: 'TagResource',
    },
  })
