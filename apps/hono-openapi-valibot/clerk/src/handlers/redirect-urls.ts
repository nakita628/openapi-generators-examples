import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
