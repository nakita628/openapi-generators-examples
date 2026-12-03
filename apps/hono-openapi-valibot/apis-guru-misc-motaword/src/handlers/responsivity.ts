import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, ResponsivityListSchema } from '../components'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  describeRoute({
    description:
      'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
    operationId: 'getResponsivity',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ResponsivityListSchema) } },
        description: 'Vendor responsivity stats',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'VendorNotFound - this is not a vendor user account',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'UserNotFound',
      },
    },
    summary: 'View your vendor responsiveness',
    tags: ['User'],
  }),
  validator(
    'query',
    v.object({ period: v.optional(v.picklist(['monthly', 'weekly']), 'monthly') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
