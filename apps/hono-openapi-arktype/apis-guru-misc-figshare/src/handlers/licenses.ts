import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { LicenseSchema } from '../components'

export const licensesHandler = new Hono().get(
  '/licenses',
  describeRoute({
    description: 'Returns a list of public licenses',
    operationId: 'licenses_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(LicenseSchema).array()) } },
        description: 'OK. An array of licenses',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [],
    summary: 'Public Licenses',
    tags: ['other'],
  }),
  (c) => { throw new Error('Not implemented') },
)
