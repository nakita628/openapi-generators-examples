import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.union([
                  v.intersect([
                    InvalidChannelErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when an invalid channel ID is passed:\n',
                      ),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when a user tries to add a private channel\nto the default channels set:\n',
                      ),
                      v.metadata({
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
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        stream_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The ID of the target channel.\n'),
          v.metadata({ examples: [10] }),
        ),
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
                v.intersect([
                  InvalidChannelErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when an invalid channel ID is passed:\n',
                    ),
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
      v.object({
        stream_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The ID of the target channel.\n'),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
