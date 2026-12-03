import { Elysia, t } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia()
  .post('/auth/poll', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthPollBody,
    response: {
      200: AuthModel.postAuthPollResponse200,
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Poll whether an authentication request was confirmed',
      description:
        "Using the token acquired in the `start` endpoint, you can start polling this endpoint once every 10 seconds.\n\nWhen the user has confirmed the authentication request on their end, this endpoint will return the user's API key that you can use in subsequent authenticated endpoints. Note that it'll do so only once, subsequent requests after the initial 200 response will return a 404.\n\nFor as long as the user did not yet confirm their authentication request, this endpoint will return a 403.\n",
      operationId: 'postAuthPoll',
    },
  })
  .post('/auth/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthStartBody,
    response: {
      200: AuthModel.postAuthStartResponse200,
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Start an authentication request',
      description:
        "If you want to access the TVmaze API on behalf of a user without querying them for their password, use this endpoint.\n\nTo get started, send a POST request containing the user's email address. The response will contain a `token`, which you can use as input to the `poll` endpoint. The user will receive an email prompting them to confirm the authentication request.\n\nAlternatively, if you expect the user to be logged in to TVmaze on the device they are currently interacting with, you can set `email_confirmation` to false and redirect them to the `confirm_url` URL. If they are logged in to TVmaze, they will be able to confirm the authentication request instantly.\n",
      operationId: 'postAuthStart',
    },
  })
  .get('/auth/validate', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.getAuthValidateResponse200, 401: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Validate your authentication credentials',
      description:
        "If the credentials supplied as HTTP basic are valid, the user's level of premium - if any - is returned.",
      operationId: 'getAuthValidate',
    },
  })
