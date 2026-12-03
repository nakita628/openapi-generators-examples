import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxRecords?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeCertificates'",
    }),
  ),
  validator('json', DescribeCertificatesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
