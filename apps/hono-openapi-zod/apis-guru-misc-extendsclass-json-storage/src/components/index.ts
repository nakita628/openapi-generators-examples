import * as z from 'zod'

export const CreateStatusSchema = z
  .object({
    id: z.string().exactOptional(),
    status: z.int().exactOptional(),
    uri: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateStatus' })

export type CreateStatus = z.infer<typeof CreateStatusSchema>

export const DeleteStatusSchema = z
  .object({ status: z.int().exactOptional() })
  .meta({ ref: 'DeleteStatus' })

export type DeleteStatus = z.infer<typeof DeleteStatusSchema>

export const ErrorSchema = z
  .object({ message: z.string().exactOptional(), status: z.int().exactOptional() })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const UpdateStatusSchema = z
  .object({ data: z.object({}).exactOptional(), status: z.int().exactOptional() })
  .meta({ ref: 'UpdateStatus' })

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>
