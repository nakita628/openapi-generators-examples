import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  DescribeCertificatesResponseSchema,
  DescribeCertificatesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
  describeRoute({
    operationId: 'DescribeCertificates',
    description: 'Provides a description of the certificate.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeCertificatesResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeCertificates'),
    }),
  ),
  validator('json', DescribeCertificatesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
