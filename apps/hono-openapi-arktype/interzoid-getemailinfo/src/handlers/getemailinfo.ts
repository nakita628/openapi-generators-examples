import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'Code?': 'string',
                'Credits?': 'string',
                'Email?': 'string',
                'Geolocation?': 'string',
                'Info?': 'string',
                'IsDisposable?': 'string',
                'IsEducational?': 'string',
                'IsGeneric?': 'string',
                'IsGovernment?': 'string',
                'IsOrganizational?': 'string',
                'IsVulgar?': 'string',
                'Response?': 'string',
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
  validator('query', type({ license: 'string', email: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
