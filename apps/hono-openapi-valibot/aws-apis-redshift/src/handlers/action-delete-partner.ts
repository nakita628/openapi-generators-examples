import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PartnerIntegrationOutputMessageSchema,
  PartnerNotFoundFaultSchema,
  ClusterNotFoundFaultSchema,
  UnauthorizedPartnerIntegrationFaultSchema,
} from '../components'

export const actionDeletePartnerHandler = new Hono()
  .get(
    '/#Action=DeletePartner',
    describeRoute({
      operationId: 'GET_DeletePartner',
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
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
      v.object({
        AccountId: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
        ClusterIdentifier: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
        DatabaseName: v.pipe(
          v.string(),
          v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
          v.maxCodePoints(127),
        ),
        PartnerName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_]+$/), v.maxCodePoints(255)),
        Action: v.literal('DeletePartner'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DeletePartner',
    describeRoute({
      operationId: 'POST_DeletePartner',
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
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
      v.object({ Action: v.literal('DeletePartner'), Version: v.literal('2012-12-01') }),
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
