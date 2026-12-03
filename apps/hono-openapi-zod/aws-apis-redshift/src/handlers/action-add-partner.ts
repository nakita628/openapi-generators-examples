import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PartnerIntegrationOutputMessageSchema,
  PartnerNotFoundFaultSchema,
  ClusterNotFoundFaultSchema,
  UnauthorizedPartnerIntegrationFaultSchema,
} from '../components'

export const actionAddPartnerHandler = new Hono()
  .get(
    '/#Action=AddPartner',
    describeRoute({
      operationId: 'GET_AddPartner',
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PartnerIntegrationOutputMessageSchema) } },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: { 'text/xml': { schema: resolver(PartnerNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '482': {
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
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Action: z.literal('AddPartner'),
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
    '/#Action=AddPartner',
    describeRoute({
      operationId: 'POST_AddPartner',
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PartnerIntegrationOutputMessageSchema) } },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: { 'text/xml': { schema: resolver(PartnerNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '482': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: { 'text/xml': { schema: resolver(UnauthorizedPartnerIntegrationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('AddPartner'), Version: z.literal('2012-12-01') }),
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
