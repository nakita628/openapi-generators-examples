import * as z from 'zod'

type ErrorMessageType = {
  statusCode?: number
  error?: string | null
  inner?: ErrorMessageType
  canBeRetried?: 'Unknown' | 'Yes' | 'No'
  detailedErrorCode?: number
}

export const ErrorMessageSchema: z.ZodType<ErrorMessageType> = z
  .strictObject({
    statusCode: z.int32().exactOptional(),
    error: z.string().nullable().exactOptional(),
    inner: z.lazy(() => ErrorMessageSchema).exactOptional(),
    canBeRetried: z.enum(['Unknown', 'Yes', 'No']).exactOptional(),
    detailedErrorCode: z.int32().exactOptional(),
  })
  .meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>
