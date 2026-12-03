import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const webauthHandler = new Hono().get(
  '/webauth',
  describeRoute({
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'First step to establish an oAuth2 connection.',
    tags: ['Authentication', 'Transfer'],
  }),
  validator(
    'form',
    v.partial(
      v.object({
        client_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Client Application ID'),
        ),
        id_transfer: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('ID of the transfer'),
        ),
        redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
        state: v.pipe(v.string(), v.description('Optional state')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
