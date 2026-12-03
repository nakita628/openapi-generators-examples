import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type(JsonSuccessBaseSchema).and(
                type({
                  'result?': 'unknown',
                  'msg?': 'unknown',
                  'ignored_parameters_unsupported?': 'unknown',
                  'stream_id?': type('number.integer').describe('The ID of the given channel.\n'),
                  '+': 'reject',
                }),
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
              type(CodedErrorSchema).and(
                type('unknown').describe(
                  'An example JSON response for when the supplied channel does not exist:\n',
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('query', type({ stream: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
