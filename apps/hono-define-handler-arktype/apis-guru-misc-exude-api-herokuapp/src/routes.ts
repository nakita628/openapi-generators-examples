import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ExudeBeanSchema = type({ 'data?': 'string', 'links?': 'string[]' })

export type ExudeBean = typeof ExudeBeanSchema.infer

export const ExudeResponseBeanSchema = type({ 'data?': 'string' })

export type ExudeResponseBean = typeof ExudeResponseBeanSchema.infer

export const postExudeTypeDataHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'data?': 'string',
      'links?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ExudeResponseBeanSchema['~standard'] },
})

export const postExudeTypeFileHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  response: { '~standard': ExudeResponseBeanSchema['~standard'] },
})
