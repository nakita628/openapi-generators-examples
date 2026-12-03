import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      client_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Client Application ID' })
        .exactOptional(),
      id_transfer: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'ID of the transfer' })
        .exactOptional(),
      redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
      state: z.string().meta({ description: 'Optional state' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
