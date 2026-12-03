import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema, SpeakerSchema } from '../components'

export const speakersHandler = new Hono().get(
  '/speakers',
  describeRoute({
    tags: ['話者情報'],
    summary: '話者情報の一覧を取得する',
    description: '話者情報の一覧を返します。',
    operationId: 'speakers',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(type(SpeakerSchema).array()) } },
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
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
