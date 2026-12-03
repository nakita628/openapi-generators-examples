import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, PresetSchema } from '../components'

export const addPresetHandler = new Hono().post(
  '/add_preset',
  describeRoute({
    tags: ['プリセット'],
    summary: '新しいプリセットを追加する',
    description: '新しいプリセットを追加します。',
    operationId: 'add_preset',
    responses: {
      '200': {
        description: '追加したプリセットのプリセットID',
        content: { 'application/json': { schema: resolver(v.pipe(v.number(), v.integer())) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'json',
    v.pipe(
      PresetSchema,
      v.description(
        '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
