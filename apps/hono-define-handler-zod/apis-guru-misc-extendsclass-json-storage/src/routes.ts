import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreateStatusSchema = z.object({
  id: z.string().exactOptional(),
  status: z.int().exactOptional(),
  uri: z.string().exactOptional(),
})

export type CreateStatus = z.infer<typeof CreateStatusSchema>

export const DeleteStatusSchema = z.object({ status: z.int().exactOptional() })

export type DeleteStatus = z.infer<typeof DeleteStatusSchema>

export const ErrorSchema = z.object({
  message: z.string().exactOptional(),
  status: z.int().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const UpdateStatusSchema = z.object({
  data: z.object({}).exactOptional(),
  status: z.int().exactOptional(),
})

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>

export const postBinHandler = defineHandler({ response: CreateStatusSchema })

export const getBinIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const putBinIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UpdateStatusSchema,
})

export const deleteBinIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteStatusSchema,
})

export const patchBinIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UpdateStatusSchema,
})
