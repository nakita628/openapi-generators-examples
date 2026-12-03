import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

type ErrorMessageType = {
  statusCode?: number
  error?: string | null
  inner?: ErrorMessageType
  canBeRetried?: 'Unknown' | 'Yes' | 'No'
  detailedErrorCode?: number
}

export const ErrorMessageSchema: Schema.Codec<ErrorMessageType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
    inner: Schema.optionalKey(Schema.suspend(() => ErrorMessageSchema)),
    canBeRetried: Schema.optionalKey(Schema.Literals(['Unknown', 'Yes', 'No'])),
    detailedErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['statusCode', 'error', 'inner', 'canBeRetried', 'detailedErrorCode'].includes(key),
    ),
  ),
)

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const getAnythingHandler = defineHandler({})
