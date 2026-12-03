import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  AuthorizationInvalidResponse,
  OrganizationDomainsResponse,
} from '../components'

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  describeRoute({
    operationId: 'ListAllOrganizationDomains',
    summary: 'List all organization domains',
    description:
      'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
    tags: ['Organization Domains'],
    responses: {
      '200': OrganizationDomainsResponse,
      '401': AuthenticationInvalidResponse,
      '403': AuthorizationInvalidResponse,
      '422': UnprocessableEntityResponse,
    },
  }),
  validator(
    'query',
    z.object({
      organization_id: z.string().exactOptional(),
      verified: z.enum(['true', 'false']).exactOptional(),
      enrollment_mode: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'manual_invitation',
              'automatic_invitation',
              'automatic_suggestion',
              'enterprise_sso',
              '-manual_invitation',
              '-automatic_invitation',
              '-automatic_suggestion',
              '-enterprise_sso',
            ]),
          ),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
      domains: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
