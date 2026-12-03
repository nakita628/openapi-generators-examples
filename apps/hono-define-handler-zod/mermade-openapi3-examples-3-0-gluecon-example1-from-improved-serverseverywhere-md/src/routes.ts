import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getPassportsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postPassportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.any(),
})

export const getImagesFilenameHandler = defineHandler({ param: z.object({ filename: z.string() }) })

export const putImagesFilenameHandler = defineHandler({ param: z.object({ filename: z.string() }) })

export const deleteImagesFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})
