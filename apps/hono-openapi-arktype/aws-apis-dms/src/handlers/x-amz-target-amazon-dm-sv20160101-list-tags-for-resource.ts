import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      'Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ListTagsForResource'",
    }),
  ),
  validator('json', ListTagsForResourceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
