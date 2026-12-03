import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  RedirectURLListResponse,
  RedirectURLResponse,
} from '../components'

export const redirectUrlsHandler = new Hono()
  .get(
    '/redirect_urls',
    describeRoute({
      summary: 'List all redirect URLs',
      description: 'Lists all whitelisted redirect_urls for the instance',
      operationId: 'ListRedirectURLs',
      tags: ['Redirect URLs'],
      responses: { '200': RedirectURLListResponse },
    }),
    validator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
  .post(
    '/redirect_urls',
    describeRoute({
      summary: 'Create a redirect URL',
      description: 'Create a redirect URL',
      operationId: 'CreateRedirectURL',
      tags: ['Redirect URLs'],
      responses: {
        '200': RedirectURLResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      type({
        url: type('string').describe(
          'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redirect_urls/:id',
    describeRoute({
      summary: 'Retrieve a redirect URL',
      description: 'Retrieve the details of the redirect URL with the given ID',
      operationId: 'GetRedirectURL',
      tags: ['Redirect URLs'],
      responses: { '200': RedirectURLResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect_urls/:id',
    describeRoute({
      summary: 'Delete a redirect URL',
      description: 'Remove the selected redirect URL from the whitelist of the instance',
      operationId: 'DeleteRedirectURL',
      tags: ['Redirect URLs'],
      responses: { '200': DeletedObjectResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
