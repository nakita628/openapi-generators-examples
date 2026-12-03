import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, SpeakerInfoSchema } from '../components'

export const speakerInfoHandler = new Hono().get(
  '/speaker_info',
  describeRoute({
    tags: ['話者情報'],
    summary: 'UUID で指定された話者の情報を取得する',
    description:
      'UUID で指定された話者の情報を返します。\n画像や音声は resource_format で指定した形式で返されます。',
    operationId: 'speaker_info',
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
    v.object({
      speaker_uuid: v.string(),
      resource_format: v.optional(v.picklist(['base64', 'url']), 'base64'),
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
