import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceContentionFaultSchema,
  XmlStringSchema,
  ResourceInUseFaultSchema,
  TagKeySchema,
  TagValueSchema,
} from '../components'

export const actionDeleteTagsHandler = new Hono()
  .get(
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'GET_DeleteTags',
      description: 'Deletes the specified tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '481': {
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
        Action: z.literal('DeleteTags'),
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
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'POST_DeleteTags',
      description: 'Deletes the specified tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '481': {
          description: 'ResourceInUseFault',
          content: { 'text/xml': { schema: resolver(ResourceInUseFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2011-01-01') }),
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
