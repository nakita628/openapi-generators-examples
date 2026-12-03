import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/get_profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProfileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Profile',
      description:
        'get_profile Private API: Request confirmed profile data for your unique member ID',
      operationId: 'getProfile',
    },
  })
  .get('/api/request_token', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTokenQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Token',
      description:
        'request_token Private API: Request a Proof token to let the member confirm in a popup interface\n\n        {"id":"qjgblv72bzzio","type":"Proof","active":true,"name":"New Proof"}\n\nStep 2. Create a verifyProfile Public Web link: Use the Proof token id as the token argument in your public URL used to open a new target popup. This activity is where members may confirm immediately.\n    \n        https://staging.truanon.com/verifyProfile?id=john_doe&service=securecannabisalliance&token=qjgblv72bzzio',
      operationId: 'getToken',
    },
  })
