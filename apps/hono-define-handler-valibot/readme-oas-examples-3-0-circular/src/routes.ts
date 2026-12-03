import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type ErrorMessageType = {
  statusCode?: number | undefined
  error?: (string | null) | undefined
  inner?: ErrorMessageType | undefined
  canBeRetried?: 'Unknown' | 'Yes' | 'No' | undefined
  detailedErrorCode?: number | undefined
}

export const ErrorMessageSchema: v.GenericSchema<ErrorMessageType> = v.partial(
  v.strictObject({
    statusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    error: v.nullable(v.string()),
    inner: v.lazy(() => ErrorMessageSchema),
    canBeRetried: v.picklist(['Unknown', 'Yes', 'No']),
    detailedErrorCode: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const getAnythingHandler = defineHandler({})
