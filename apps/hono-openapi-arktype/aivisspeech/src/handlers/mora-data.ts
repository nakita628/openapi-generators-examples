import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(AccentPhraseSchema).array()) } },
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
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  ),
  validator('json', type(AccentPhraseSchema).array()),
  (c) => { throw new Error('Not implemented') },
)
