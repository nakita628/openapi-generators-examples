import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UrlMappingSchema, ErrorResponse } from '../components'

export const urlMappingsHandler = new Hono()
  .get(
    '/url-mappings/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'List URL mappings',
      description:
        'Retrieve a list of URL mappings from the HubSpot account. This endpoint provides access to URL mapping configurations, which can be used to manage and redirect URLs within the HubSpot CMS. It is useful for understanding how URLs are structured and redirected in your content management setup.',
      operationId: 'get-/url-mappings/2026-09/url-mappings_/url-mappings/v3/url-mappings',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.array(UrlMappingSchema), v.metadata({ examples: [null] }))),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.url_redirects.read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/url-mappings/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create URL mapping',
      description:
        'Create a new URL mapping in your HubSpot account. This endpoint allows you to define URL redirections and mappings, which can be useful for managing site navigation and SEO. The request body must include all required properties of the UrlMapping schema.',
      operationId: 'post-/url-mappings/2026-09/url-mappings_/url-mappings/v3/url-mappings',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['cms.url_redirects.write'] }],
    }),
    validator('json', UrlMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/url-mappings/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve URL mapping',
      description:
        'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL mapping configuration within your HubSpot account. It requires the ID of the URL mapping as a path parameter.',
      operationId: 'get-/url-mappings/2026-09/url-mappings/{id}_/url-mappings/v3/url-mappings/{id}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(UrlMappingSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.url_redirects.read'] }],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/url-mappings/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete URL mapping',
      description:
        'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation will remove the URL mapping permanently, and it requires appropriate write and delete permissions.',
      operationId:
        'delete-/url-mappings/2026-09/url-mappings/{id}_/url-mappings/v3/url-mappings/{id}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['cms.url_redirects.write'] }],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
