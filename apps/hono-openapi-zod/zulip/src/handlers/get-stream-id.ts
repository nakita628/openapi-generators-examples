import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.intersection(
                JsonSuccessBaseSchema,
                z
                  .strictObject({
                    result: z.any().exactOptional(),
                    msg: z.any().exactOptional(),
                    ignored_parameters_unsupported: z.any().exactOptional(),
                    stream_id: z
                      .int()
                      .meta({ description: 'The ID of the given channel.\n' })
                      .exactOptional(),
                  })
                  .meta({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                CodedErrorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An example JSON response for when the supplied channel does not exist:\n',
                    examples: [
                      {
                        code: 'BAD_REQUEST',
                        msg: "Invalid channel name 'nonexistent'",
                        result: 'error',
                      },
                    ],
                  }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('query', z.object({ stream: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
