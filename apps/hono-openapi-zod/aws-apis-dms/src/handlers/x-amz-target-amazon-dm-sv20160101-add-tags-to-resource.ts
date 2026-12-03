import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddTagsToResourceResponseSchema,
  AddTagsToResourceMessageSchema,
  ResourceNotFoundFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101AddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
  describeRoute({
    operationId: 'AddTagsToResource',
    description:
      'Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddTagsToResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.AddTagsToResource'),
    }),
  ),
  validator('json', AddTagsToResourceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
