import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      order_by: v.optional(v.string()),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
