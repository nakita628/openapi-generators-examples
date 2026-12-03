import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccentPhraseSchema, HTTPValidationErrorSchema } from '../components'

export const moraDataHandler = new Hono().post(
  '/mora_data',
  describeRoute({
    tags: ['クエリ編集'],
    summary:
      'アクセント句から音高・音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
    operationId: 'mora_data',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(z.array(AccentPhraseSchema)) } },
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
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  validator('json', z.array(AccentPhraseSchema)),
  (c) => { throw new Error('Not implemented') },
)
