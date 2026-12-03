import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'organization_id?': 'string',
      'verified?': "'true' | 'false'",
      'enrollment_mode?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'manual_invitation' | 'automatic_invitation' | 'automatic_suggestion' | 'enterprise_sso' | '-manual_invitation' | '-automatic_invitation' | '-automatic_suggestion' | '-enterprise_sso'",
        ).array(),
      ),
      'query?': 'string',
      'domains?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
