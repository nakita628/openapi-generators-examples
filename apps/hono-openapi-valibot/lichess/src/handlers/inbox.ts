import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['someplayer'] })) }),
  ),
  validator(
    'form',
    v.object({ text: v.pipe(v.string(), v.metadata({ examples: ['Thank you for the game!'] })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
