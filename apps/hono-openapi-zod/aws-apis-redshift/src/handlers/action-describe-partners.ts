import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterNotFoundFaultSchema,
  UnauthorizedPartnerIntegrationFaultSchema,
  DescribePartnersOutputMessageSchema,
} from '../components'

export const actionDescribePartnersHandler = new Hono()
  .get(
    '/#Action=DescribePartners',
    describeRoute({
      operationId: 'GET_DescribePartners',
      description: 'Returns information about the partner integrations defined for a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribePartnersOutputMessageSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: { 'text/xml': { schema: resolver(UnauthorizedPartnerIntegrationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127)
          .exactOptional(),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255)
          .exactOptional(),
        Action: z.literal('DescribePartners'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=DescribePartners',
    describeRoute({
      operationId: 'POST_DescribePartners',
      description: 'Returns information about the partner integrations defined for a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribePartnersOutputMessageSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: { 'text/xml': { schema: resolver(UnauthorizedPartnerIntegrationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribePartners'), Version: z.literal('2012-12-01') }),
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
