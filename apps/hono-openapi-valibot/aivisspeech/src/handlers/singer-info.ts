import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
