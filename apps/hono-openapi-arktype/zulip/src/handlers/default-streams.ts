import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CodedErrorSchema, InvalidChannelErrorSchema, SimpleSuccessResponse } from '../components'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
    describeRoute({
      operationId: 'add-default-stream',
      tags: ['channels'],
      summary: 'Add a default channel',
      description:
        'Add a channel to the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(InvalidChannelErrorSchema).and(
                    type('unknown').describe(
                      'A typical failed JSON response for when an invalid channel ID is passed:\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'A typical failed JSON response for when a user tries to add a private channel\nto the default channels set:\n',
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        stream_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The ID of the target channel.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/default_streams',
    describeRoute({
      operationId: 'remove-default-stream',
      summary: 'Remove a default channel',
      tags: ['channels'],
      description:
        'Remove a channel from the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(InvalidChannelErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when an invalid channel ID is passed:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        stream_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The ID of the target channel.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
