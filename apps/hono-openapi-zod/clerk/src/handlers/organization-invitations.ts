import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      order_by: z.string().default('-created_at').exactOptional(),
      status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
