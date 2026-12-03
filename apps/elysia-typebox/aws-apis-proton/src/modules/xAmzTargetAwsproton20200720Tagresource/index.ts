import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720TagresourceModel } from './model'

export const xAmzTargetAwsproton20200720Tagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Tag a resource. A tag is a key-value pair of metadata that you associate with an Proton resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'TagResource',
    },
  })
