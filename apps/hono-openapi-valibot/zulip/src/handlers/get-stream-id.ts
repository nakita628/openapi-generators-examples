import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, CodedErrorSchema } from '../components'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  describeRoute({
    operationId: 'get-stream-id',
    summary: 'Get channel ID',
    tags: ['channels'],
    description: 'Get the unique ID of a given channel.\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                JsonSuccessBaseSchema,
                v.pipe(
                  v.partial(
                    v.strictObject({
                      result: v.any(),
                      msg: v.any(),
                      ignored_parameters_unsupported: v.any(),
                      stream_id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ID of the given channel.\n'),
                      ),
                    }),
                  ),
                  v.metadata({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
                ),
              ]),
            ),
          },
        },
      },
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                CodedErrorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An example JSON response for when the supplied channel does not exist:\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        code: 'BAD_REQUEST',
                        msg: "Invalid channel name 'nonexistent'",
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
  validator('query', v.object({ stream: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
