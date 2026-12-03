import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OkSchema, ErrorSchema } from '../components'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  describeRoute({
    operationId: 'inboxUsername',
    summary: 'Send a private message',
    description: 'Send a private message to another player.\n',
    tags: ['Messaging'],
    security: [{ OAuth2: ['msg:write'] }],
    responses: {
      '200': {
        description: 'The private message has been successfully sent.',
        content: {
          'application/json': {
            schema: resolver(OkSchema),
            examples: {
              default: { $ref: '#/components/examples/messaging-sendPrivateMessage.json' },
            },
          },
        },
      },
      '400': {
        description: 'The sending of the private message has failed.',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator('param', z.object({ username: z.string().meta({ examples: ['someplayer'] }) })),
  validator('form', z.object({ text: z.string().meta({ examples: ['Thank you for the game!'] }) })),
  (c) => { throw new Error('Not implemented') },
)
