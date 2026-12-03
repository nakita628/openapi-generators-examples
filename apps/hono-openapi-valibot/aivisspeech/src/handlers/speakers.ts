import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(SpeakerSchema)) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        core_version: v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
