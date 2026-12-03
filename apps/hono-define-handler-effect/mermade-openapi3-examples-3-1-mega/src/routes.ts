import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const MtlsSecurityScheme = { type: 'mutualTLS' }

export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            int: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThan(100)),
            ),
            none: Schema.optionalKey(Schema.Null),
            arr: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            either: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        },
      },
    },
  },
}

export const getHandler = defineHandler({})
