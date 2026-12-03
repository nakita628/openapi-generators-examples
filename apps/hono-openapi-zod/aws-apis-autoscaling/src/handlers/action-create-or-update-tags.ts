import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                ResourceId: z
                  .intersection(
                    XmlStringSchema,
                    z.any().meta({ description: 'The name of the Auto Scaling group.' }),
                  )
                  .exactOptional(),
                ResourceType: z
                  .intersection(
                    XmlStringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                      }),
                  )
                  .exactOptional(),
                Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
                Value: z
                  .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
                  .exactOptional(),
                PropagateAtLaunch: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Determines whether the tag is added to new instances as they are launched in the group.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Describes a tag for an Auto Scaling group.' }),
          ),
        ),
        Action: z.literal('CreateOrUpdateTags'),
        Version: z.literal('2011-01-01'),
      }),
    ),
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
      z.object({ Action: z.literal('CreateOrUpdateTags'), Version: z.literal('2011-01-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
