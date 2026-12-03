import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceContentionFaultSchema,
  AlreadyExistsFaultSchema,
  LimitExceededFaultSchema,
  XmlStringSchema,
  ResourceInUseFaultSchema,
  TagKeySchema,
  TagValueSchema,
} from '../components'

export const actionCreateOrUpdateTagsHandler = new Hono()
  .get(
    '/#Action=CreateOrUpdateTags',
    describeRoute({
      operationId: 'GET_CreateOrUpdateTags',
      description:
        '<p>Creates or updates tags for the specified Auto Scaling group.</p> <p>When you specify a tag with a key that already exists, the operation overwrites the previous tag definition, and you do not get an error message.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '483': {
          description: 'ResourceInUseFault',
          content: { 'text/xml': { schema: resolver(ResourceInUseFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                ResourceId: v.optional(
                  v.intersect([
                    XmlStringSchema,
                    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
                  ]),
                ),
                ResourceType: v.optional(
                  v.intersect([
                    XmlStringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                      ),
                    ),
                  ]),
                ),
                Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
                Value: v.optional(
                  v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
                ),
                PropagateAtLaunch: v.optional(
                  v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Determines whether the tag is added to new instances as they are launched in the group.',
                      ),
                    ),
                  ]),
                ),
              }),
              v.description('Describes a tag for an Auto Scaling group.'),
            ),
          ),
        ),
        Action: v.literal('CreateOrUpdateTags'),
        Version: v.literal('2011-01-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateOrUpdateTags',
    describeRoute({
      operationId: 'POST_CreateOrUpdateTags',
      description:
        '<p>Creates or updates tags for the specified Auto Scaling group.</p> <p>When you specify a tag with a key that already exists, the operation overwrites the previous tag definition, and you do not get an error message.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '483': {
          description: 'ResourceInUseFault',
          content: { 'text/xml': { schema: resolver(ResourceInUseFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateOrUpdateTags'), Version: v.literal('2011-01-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
