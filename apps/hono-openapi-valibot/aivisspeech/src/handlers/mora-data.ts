import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(AccentPhraseSchema)) } },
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
  validator('json', v.array(AccentPhraseSchema)),
  (c) => { throw new Error('Not implemented') },
)
