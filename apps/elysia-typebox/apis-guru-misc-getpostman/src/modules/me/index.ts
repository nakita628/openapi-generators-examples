import { Elysia } from 'elysia'
import { MeModel } from './model'

export const me = new Elysia().get('/me', () => { throw new Error('Not implemented') }, {
  response: { 200: MeModel.apiKeyOwnerResponse200 },
  detail: {
    tags: ['User'],
    summary: 'API Key Owner',
    description:
      'the `/me` Postman API endpoint lets you access information about the authenticated user. You can retrieve the authenticated user\'s username, full name, e-mail address, and any other available information.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    operationId: 'apiKeyOwner',
  },
})
