import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getPassportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postPassportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
})

export const getImagesFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const putImagesFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const deleteImagesFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})
