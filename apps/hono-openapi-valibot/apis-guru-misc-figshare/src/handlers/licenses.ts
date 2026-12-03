import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { LicenseSchema } from '../components'

export const licensesHandler = new Hono().get(
  '/licenses',
  describeRoute({
    description: 'Returns a list of public licenses',
    operationId: 'licenses_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(LicenseSchema)) } },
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
