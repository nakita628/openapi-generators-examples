import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MalformedArnExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
} from '../components'

export const untagresourceHandler = new Hono().post(
  '/untagresource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes the specified tag key and value pairs from the specified resource share or managed permission.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '483': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '484': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      resourceShareArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
          ),
        ),
      ),
      tagKeys: v.pipe(
        v.array(TagKeySchema),
        v.description('Specifies a list of one or more tag keys that you want to remove.'),
      ),
      resourceArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
