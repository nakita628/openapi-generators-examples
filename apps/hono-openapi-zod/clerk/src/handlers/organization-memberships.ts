import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  OrganizationMembershipsResponse,
} from '../components'

export const organizationMembershipsHandler = new Hono().get(
  '/organization_memberships',
  describeRoute({
    operationId: 'InstanceGetOrganizationMemberships',
    summary: 'Get a list of all organization memberships within an instance.',
    description: 'Retrieves all organization user memberships for the given instance.',
    tags: ['Organization Memberships'],
    responses: {
      '200': OrganizationMembershipsResponse,
      '400': ClerkErrorsResponse,
      '401': AuthenticationInvalidResponse,
      '422': UnprocessableEntityResponse,
      '500': ClerkErrorsResponse,
    },
  }),
  validator(
    'query',
    z.object({
      order_by: z.string().exactOptional(),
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
