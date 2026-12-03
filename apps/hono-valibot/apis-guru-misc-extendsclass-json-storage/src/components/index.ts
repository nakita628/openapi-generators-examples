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
