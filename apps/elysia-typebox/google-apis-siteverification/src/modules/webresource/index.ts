import { Elysia, t } from 'elysia'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../../components/schemas'
import { WebresourceModel } from './model'

export const webresource = new Elysia()
  .model({
    SiteVerificationWebResourceListResponse: SiteVerificationWebResourceListResponseSchema,
    SiteVerificationWebResourceResource: SiteVerificationWebResourceResourceSchema,
  })
  .get('/webResource', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebresourceModel.siteVerificationWebResourceListQuery,
    response: { 200: 'SiteVerificationWebResourceListResponse' },
    detail: {
      tags: ['webResource'],
      description: 'Get the list of your verified websites and domains.',
      operationId: 'siteVerification.webResource.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
    },
  })
  .post('/webResource', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebresourceModel.siteVerificationWebResourceInsertQuery,
    body: 'SiteVerificationWebResourceResource',
    response: { 200: 'SiteVerificationWebResourceResource' },
    detail: {
      tags: ['webResource'],
      description: 'Attempt verification of a website or domain.',
      operationId: 'siteVerification.webResource.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification.verify_only'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification.verify_only'],
        },
      ],
    },
  })
  .get('/webResource/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebresourceModel.siteVerificationWebResourceGetParams,
    query: WebresourceModel.siteVerificationWebResourceGetQuery,
    response: { 200: 'SiteVerificationWebResourceResource' },
    detail: {
      tags: ['webResource'],
      description: 'Get the most current data for a website or domain.',
      operationId: 'siteVerification.webResource.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
    },
  })
  .put('/webResource/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebresourceModel.siteVerificationWebResourceUpdateParams,
    query: WebresourceModel.siteVerificationWebResourceUpdateQuery,
    body: 'SiteVerificationWebResourceResource',
    response: { 200: 'SiteVerificationWebResourceResource' },
    detail: {
      tags: ['webResource'],
      description: 'Modify the list of owners for your website or domain.',
      operationId: 'siteVerification.webResource.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
    },
  })
  .delete('/webResource/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebresourceModel.siteVerificationWebResourceDeleteParams,
    query: WebresourceModel.siteVerificationWebResourceDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['webResource'],
      description: 'Relinquish ownership of a website or domain.',
      operationId: 'siteVerification.webResource.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
    },
  })
  .patch('/webResource/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebresourceModel.siteVerificationWebResourcePatchParams,
    query: WebresourceModel.siteVerificationWebResourcePatchQuery,
    body: 'SiteVerificationWebResourceResource',
    response: { 200: 'SiteVerificationWebResourceResource' },
    detail: {
      tags: ['webResource'],
      description:
        'Modify the list of owners for your website or domain. This method supports patch semantics.',
      operationId: 'siteVerification.webResource.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/siteverification'],
          Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
        },
      ],
    },
  })
