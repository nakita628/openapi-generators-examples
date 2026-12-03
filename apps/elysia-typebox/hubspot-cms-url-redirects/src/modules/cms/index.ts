import { Elysia, t } from 'elysia'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  ForwardPagingSchema,
  NextPageSchema,
  UrlMappingSchema,
  UrlMappingCreateRequestBodySchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    CollectionResponseWithTotalUrlMappingForwardPaging:
      CollectionResponseWithTotalUrlMappingForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    UrlMapping: UrlMappingSchema,
    UrlMappingCreateRequestBody: UrlMappingCreateRequestBodySchema,
  })
  .get('/cms/url-redirects/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsUrlRedirects202609CmsUrlRedirectsV3Query,
    response: { 200: 'CollectionResponseWithTotalUrlMappingForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List URL Redirects',
      description:
        'Retrieve a list of URL redirects in your HubSpot account. This endpoint allows you to filter redirects based on their creation or update timestamps, and sort the results. It supports pagination and can include archived redirects if specified.',
      operationId: 'get-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/url-redirects/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UrlMappingCreateRequestBody',
    response: { 201: 'UrlMapping', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create URL Redirect',
      description:
        'Create a new URL redirect in your HubSpot account. This endpoint allows you to define the destination URL, redirect style, and route prefix for the redirect. It is useful for managing URL redirections and ensuring that users are directed to the correct pages.',
      operationId: 'post-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/url-redirects/2026-09/url-mappings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List URL Mappings',
      description:
        'Retrieve a list of URL mappings for redirects in your HubSpot account. This endpoint allows you to access all URL mappings, which can be useful for managing and auditing redirects. The response includes details about each URL mapping, such as the destination and route prefix.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/url-redirects/2026-09/url-mappings', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create URL Mapping',
      description:
        'Create a new URL mapping in your HubSpot account. This endpoint allows you to define a new URL redirect rule by specifying the route prefix, destination URL, and redirect style. The request body must include these required fields to successfully create a URL mapping.',
      operationId:
        'post-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/url-redirects/2026-09/url-mappings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsUrlRedirects202609UrlMappingsIdCmsUrlRedirects202603UrlMappingsIdParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve URL Mapping',
      description:
        'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL redirect configuration within your HubSpot account. It requires the unique ID of the URL mapping to be specified in the path.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      security: [{ oauth2: ['content'] }],
    },
  })
  .delete('/cms/url-redirects/2026-09/url-mappings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CmsModel.deleteCmsUrlRedirects202609UrlMappingsIdCmsUrlRedirects202603UrlMappingsIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation is useful for removing outdated or incorrect URL redirects. Ensure you have the necessary permissions to perform this action.',
      operationId:
        'delete-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/url-redirects/2026-09/:urlRedirectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsUrlRedirects202609UrlRedirectIdGetByIdParams,
    response: { 200: 'UrlMapping', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get details for a redirect',
      description: 'Returns the details for a single existing URL redirect by ID.',
      operationId: 'get-/cms/url-redirects/2026-09/{urlRedirectId}_getById',
      security: [{ oauth2: ['content'] }],
    },
  })
  .delete('/cms/url-redirects/2026-09/:urlRedirectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsUrlRedirects202609UrlRedirectIdArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a redirect',
      description: 'Delete one existing redirect, so it is no longer mapped.',
      operationId: 'delete-/cms/url-redirects/2026-09/{urlRedirectId}_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/url-redirects/2026-09/:urlRedirectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsUrlRedirects202609UrlRedirectIdUpdateParams,
    body: 'UrlMapping',
    response: { 200: 'UrlMapping', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a redirect',
      description: 'Updates the settings for an existing URL redirect.',
      operationId: 'patch-/cms/url-redirects/2026-09/{urlRedirectId}_update',
      security: [{ oauth2: ['content'] }],
    },
  })
