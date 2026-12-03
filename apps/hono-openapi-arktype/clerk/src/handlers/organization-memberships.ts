import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'order_by?': 'string',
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
