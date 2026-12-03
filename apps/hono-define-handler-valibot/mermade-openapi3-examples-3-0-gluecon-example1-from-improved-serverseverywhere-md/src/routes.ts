import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getPassportsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postPassportsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.any(),
})

export const getImagesFilenameHandler = defineHandler({ param: v.object({ filename: v.string() }) })

export const putImagesFilenameHandler = defineHandler({ param: v.object({ filename: v.string() }) })

export const deleteImagesFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})
