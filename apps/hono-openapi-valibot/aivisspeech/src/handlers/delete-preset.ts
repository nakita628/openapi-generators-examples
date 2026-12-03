import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema } from '../components'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '既存のプリセットを削除する',
    description: '既存のプリセットを削除します。',
    operationId: 'delete_preset',
    responses: {
      '204': { description: 'Successful Response' },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('削除するプリセットのプリセットID'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
