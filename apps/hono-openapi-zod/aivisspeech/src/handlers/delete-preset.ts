import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '削除するプリセットのプリセットID' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
