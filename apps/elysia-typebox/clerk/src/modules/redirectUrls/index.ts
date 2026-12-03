import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  RedirectURLSchema,
} from '../../components/schemas'
import { RedirectUrlsModel } from './model'

export const redirectUrls = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    RedirectURL: RedirectURLSchema,
  })
  .get('/redirect_urls', ({ query }) => { throw new Error('Not implemented') }, {
    query: RedirectUrlsModel.ListRedirectURLsQuery,
    response: { 200: RedirectUrlsModel.ListRedirectURLsResponse200 },
    detail: {
      tags: ['Redirect URLs'],
      summary: 'List all redirect URLs',
      description: 'Lists all whitelisted redirect_urls for the instance',
      operationId: 'ListRedirectURLs',
    },
  })
  .post('/redirect_urls', ({ body }) => { throw new Error('Not implemented') }, {
    body: RedirectUrlsModel.CreateRedirectURLBody,
    response: { 200: 'RedirectURL', 400: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Redirect URLs'],
      summary: 'Create a redirect URL',
      description: 'Create a redirect URL',
      operationId: 'CreateRedirectURL',
    },
  })
  .get('/redirect_urls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedirectUrlsModel.GetRedirectURLParams,
    response: { 200: 'RedirectURL', 404: 'ClerkErrors' },
    detail: {
      tags: ['Redirect URLs'],
      summary: 'Retrieve a redirect URL',
      description: 'Retrieve the details of the redirect URL with the given ID',
      operationId: 'GetRedirectURL',
    },
  })
  .delete('/redirect_urls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedirectUrlsModel.DeleteRedirectURLParams,
    response: { 200: 'DeletedObject', 404: 'ClerkErrors' },
    detail: {
      tags: ['Redirect URLs'],
      summary: 'Delete a redirect URL',
      description: 'Remove the selected redirect URL from the whitelist of the instance',
      operationId: 'DeleteRedirectURL',
    },
  })
