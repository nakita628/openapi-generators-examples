import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClerkErrorsResponse,
  ResourceNotFoundResponse,
  OrganizationInvitationsWithPublicOrganizationDataResponse,
} from '../components'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  describeRoute({
    operationId: 'ListInstanceOrganizationInvitations',
    summary: 'Get a list of organization invitations for the current instance',
    description:
      "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
    tags: ['Organization Invitations'],
    responses: {
      '200': OrganizationInvitationsWithPublicOrganizationDataResponse,
      '400': ClerkErrorsResponse,
      '404': ResourceNotFoundResponse,
      '422': ClerkErrorsResponse,
      '500': ClerkErrorsResponse,
    },
  }),
  validator(
    'query',
    type({
      'order_by?': 'string',
      'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
      'query?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
