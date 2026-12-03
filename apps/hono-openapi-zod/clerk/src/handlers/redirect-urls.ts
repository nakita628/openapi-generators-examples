import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        url: z
          .string()
          .meta({
            description:
              'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
