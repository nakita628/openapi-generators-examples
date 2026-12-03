import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      organization_id: v.optional(v.string()),
      verified: v.optional(v.picklist(['true', 'false'])),
      enrollment_mode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
      ),
      query: v.optional(v.string()),
      domains: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.string(), '-created_at'),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
