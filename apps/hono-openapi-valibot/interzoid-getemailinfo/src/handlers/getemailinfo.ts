import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  Code: v.string(),
                  Credits: v.string(),
                  Email: v.string(),
                  Geolocation: v.string(),
                  Info: v.string(),
                  IsDisposable: v.string(),
                  IsEducational: v.string(),
                  IsGeneric: v.string(),
                  IsGovernment: v.string(),
                  IsOrganizational: v.string(),
                  IsVulgar: v.string(),
                  Response: v.string(),
                }),
              ),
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
  validator('query', v.object({ license: v.string(), email: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
