import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FrameAudioQuerySchema, HTTPValidationErrorSchema } from '../components'

export const frameSynthesisHandler = new Hono().post(
  '/frame_synthesis',
  describeRoute({
    tags: ['音声合成'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    operationId: 'frame_synthesis',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'audio/wav': { schema: resolver(v.file()) } },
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
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  validator('json', FrameAudioQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
