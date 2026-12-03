import { Elysia } from 'elysia'
import {
  ContainerARNSchema,
  ContainerInUseExceptionSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901TagresourceModel } from './model'

export const xAmzTargetMediastore20170901Tagresource = new Elysia()
  .model({
    ContainerARN: ContainerARNSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceInput: TagResourceInputSchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: 'TagResourceOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
      operationId: 'TagResource',
    },
  })
