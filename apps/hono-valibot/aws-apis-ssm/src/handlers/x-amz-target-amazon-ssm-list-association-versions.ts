import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListAssociationVersionsRequestSchema } from '../components'

export const xAmzTargetAmazonSsmListAssociationVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.ListAssociationVersions'),
    }),
  ),
  sValidator('json', ListAssociationVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
