import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateStatusSchema = v.partial(
  v.object({ id: v.string(), status: v.pipe(v.number(), v.integer()), uri: v.string() }),
)

export type CreateStatus = v.InferOutput<typeof CreateStatusSchema>

export const DeleteStatusSchema = v.partial(v.object({ status: v.pipe(v.number(), v.integer()) }))

export type DeleteStatus = v.InferOutput<typeof DeleteStatusSchema>

export const ErrorSchema = v.partial(
  v.object({ message: v.string(), status: v.pipe(v.number(), v.integer()) }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const UpdateStatusSchema = v.partial(
  v.object({ data: v.object({}), status: v.pipe(v.number(), v.integer()) }),
)

export type UpdateStatus = v.InferOutput<typeof UpdateStatusSchema>

export const postBinHandler = defineHandler({ response: CreateStatusSchema })

export const getBinIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const putBinIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UpdateStatusSchema,
})

export const deleteBinIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeleteStatusSchema,
})

export const patchBinIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UpdateStatusSchema,
})
