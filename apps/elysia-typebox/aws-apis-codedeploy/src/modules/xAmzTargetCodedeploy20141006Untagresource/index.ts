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
  TagKeyListSchema,
  TagRequiredExceptionSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006UntagresourceModel } from './model'

export const xAmzTargetCodedeploy20141006Untagresource = new Elysia()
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
    TagKeyList: TagKeyListSchema,
    TagRequiredException: TagRequiredExceptionSchema,
    UntagResourceInput: UntagResourceInputSchema,
    UntagResourceOutput: UntagResourceOutputSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: 'UntagResourceOutput',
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
        ' Disassociates a resource from a list of tags. The resource is identified by the <code>ResourceArn</code> input parameter. The tags are identified by the list of keys in the <code>TagKeys</code> input parameter. ',
      operationId: 'UntagResource',
    },
  })
