import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  TagsPerResourceExceededLimitExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagResourceOutputSchema,
} from '../components'

export const tagResourceHandler = new Hono().post(
  '/TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds one or more tags to a signaling channel. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceOutputSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TagsPerResourceExceededLimitException',
        content: {
          'application/json': { schema: resolver(TagsPerResourceExceededLimitExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
        ),
      ),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
