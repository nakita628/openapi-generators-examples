import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  UrlMappingSchema,
  UrlMappingCreateRequestBodySchema,
  ErrorResponse,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/url-redirects/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List URL Redirects',
      description:
        'Retrieve a list of URL redirects in your HubSpot account. This endpoint allows you to filter redirects based on their creation or update timestamps, and sort the results. It supports pagination and can include archived redirects if specified.',
      operationId: 'get-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalUrlMappingForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/url-redirects/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create URL Redirect',
      description:
        'Create a new URL redirect in your HubSpot account. This endpoint allows you to define the destination URL, redirect style, and route prefix for the redirect. It is useful for managing URL redirections and ensuring that users are directed to the correct pages.',
      operationId: 'post-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      responses: {
        '201': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(UrlMappingSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', UrlMappingCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'List URL Mappings',
      description:
        'Retrieve a list of URL mappings for redirects in your HubSpot account. This endpoint allows you to access all URL mappings, which can be useful for managing and auditing redirects. The response includes details about each URL mapping, such as the destination and route prefix.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            '*/*': {
              schema: resolver(z.array(UrlMappingSchema).meta({ examples: [null] })),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/url-redirects/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create URL Mapping',
      description:
        'Create a new URL mapping in your HubSpot account. This endpoint allows you to define a new URL redirect rule by specifying the route prefix, destination URL, and redirect style. The request body must include these required fields to successfully create a URL mapping.',
      operationId:
        'post-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve URL Mapping',
      description:
        'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL redirect configuration within your HubSpot account. It requires the unique ID of the URL mapping to be specified in the path.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(UrlMappingSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation is useful for removing outdated or incorrect URL redirects. Ensure you have the necessary permissions to perform this action.',
      operationId:
        'delete-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get details for a redirect',
      description: 'Returns the details for a single existing URL redirect by ID.',
      operationId: 'get-/cms/url-redirects/2026-09/{urlRedirectId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(UrlMappingSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a redirect',
      description: 'Delete one existing redirect, so it is no longer mapped.',
      operationId: 'delete-/cms/url-redirects/2026-09/{urlRedirectId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a redirect',
      description: 'Updates the settings for an existing URL redirect.',
      operationId: 'patch-/cms/url-redirects/2026-09/{urlRedirectId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(UrlMappingSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    validator('json', UrlMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
