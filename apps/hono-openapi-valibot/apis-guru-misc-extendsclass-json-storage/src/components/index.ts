import * as v from 'valibot'

export const CreateStatusSchema = v.pipe(
  v.partial(v.object({ id: v.string(), status: v.pipe(v.number(), v.integer()), uri: v.string() })),
  v.metadata({ ref: 'CreateStatus' }),
)

export type CreateStatus = v.InferOutput<typeof CreateStatusSchema>

export const DeleteStatusSchema = v.pipe(
  v.partial(v.object({ status: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'DeleteStatus' }),
)

export type DeleteStatus = v.InferOutput<typeof DeleteStatusSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ message: v.string(), status: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const UpdateStatusSchema = v.pipe(
  v.partial(v.object({ data: v.object({}), status: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'UpdateStatus' }),
)

export type UpdateStatus = v.InferOutput<typeof UpdateStatusSchema>
