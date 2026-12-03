import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema, SpeakerInfoSchema } from '../components'

export const singerInfoHandler = new Hono().get(
  '/singer_info',
  describeRoute({
    tags: ['話者情報'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    operationId: 'singer_info',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(SpeakerInfoSchema) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    type({
      speaker_uuid: 'string',
      'resource_format?': "'base64' | 'url'",
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
