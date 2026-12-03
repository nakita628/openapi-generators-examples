import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  TagsPerResourceExceededLimitExceptionSchema,
} from '../../components/schemas'
import { TagresourceModel } from './model'

export const tagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceOutput: TagResourceOutputSchema,
    TagValue: TagValueSchema,
    TagsPerResourceExceededLimitException: TagsPerResourceExceededLimitExceptionSchema,
  })
  .post('/TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagresourceModel.TagResourceHeaders,
    body: TagresourceModel.TagResourceBody,
    response: {
      200: 'TagResourceOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
      484: 'TagsPerResourceExceededLimitException',
    },
    detail: {
      tags: [],
      description:
        'Adds one or more tags to a signaling channel. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>.',
      operationId: 'TagResource',
    },
  })
