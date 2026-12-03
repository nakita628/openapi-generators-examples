import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        DatabaseName: type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        PartnerName: type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: "'AddPartner'",
        Version: "'2012-12-01'",
      }),
    ),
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
    validator('query', type({ Action: "'AddPartner'", Version: "'2012-12-01'" })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
