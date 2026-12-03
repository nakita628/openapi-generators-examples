import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.xor([
                  z.intersection(
                    InvalidChannelErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when an invalid channel ID is passed:\n',
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A typical failed JSON response for when a user tries to add a private channel\nto the default channels set:\n',
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Private channels cannot be made default.',
                            result: 'error',
                          },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The ID of the target channel.\n', examples: [10] }),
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
                z.intersection(
                  InvalidChannelErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when an invalid channel ID is passed:\n',
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The ID of the target channel.\n', examples: [10] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
