import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  TagsPerResourceExceededLimitExceptionSchema,
  TagValueSchema,
  ResourceNotFoundExceptionSchema,
  NotAuthorizedExceptionSchema,
  InvalidResourceFormatExceptionSchema,
  TagStreamOutputSchema,
} from '../components'

export const tagStreamHandler = new Hono().post(
  '/tagStream',
  describeRoute({
    operationId: 'TagStream',
    description:
      '<p>Adds one or more tags to a stream. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>. </p> <p>You must provide either the <code>StreamName</code> or the <code>StreamARN</code>.</p> <p>This operation requires permission for the <code>KinesisVideo:TagStream</code> action.</p> <p>A Kinesis video stream can support up to 50 tags.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagStreamOutputSchema) } },
      },
      '480': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
      '484': {
        description: 'InvalidResourceFormatException',
        content: { 'application/json': { schema: resolver(InvalidResourceFormatExceptionSchema) } },
      },
      '485': {
        description: 'TagsPerResourceExceededLimitException',
        content: {
          'application/json': { schema: resolver(TagsPerResourceExceededLimitExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
        })
        .exactOptional(),
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream that you want to add the tag or tags to.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
