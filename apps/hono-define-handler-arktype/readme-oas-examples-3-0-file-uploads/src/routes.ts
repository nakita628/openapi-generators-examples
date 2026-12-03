import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postAnythingImagePngHandler = defineHandler({})

export const putAnythingMultipartFormdataHandler = defineHandler({
  form: {
    '~standard': type({
      'filename?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]'),
    })['~standard'],
  },
})

export const postAnythingMultipartFormdataHandler = defineHandler({
  form: {
    '~standard': type({
      'orderId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'documentFile?': 'File',
    })['~standard'],
  },
})
