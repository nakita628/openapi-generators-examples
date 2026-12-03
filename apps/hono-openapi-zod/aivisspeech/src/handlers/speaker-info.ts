import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      speaker_uuid: z.string(),
      resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
