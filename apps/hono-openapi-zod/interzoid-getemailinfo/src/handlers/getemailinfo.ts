import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  describeRoute({
    description: 'Get email validation information and other demographics for an email address.',
    operationId: 'getemailinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                Email: z.string().exactOptional(),
                Geolocation: z.string().exactOptional(),
                Info: z.string().exactOptional(),
                IsDisposable: z.string().exactOptional(),
                IsEducational: z.string().exactOptional(),
                IsGeneric: z.string().exactOptional(),
                IsGovernment: z.string().exactOptional(),
                IsOrganizational: z.string().exactOptional(),
                IsVulgar: z.string().exactOptional(),
                Response: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Email validation and demographic information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'email address not valid' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets email validation information for an email address',
    tags: ['Email Address Information'],
  }),
  validator('query', z.object({ license: z.string(), email: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
