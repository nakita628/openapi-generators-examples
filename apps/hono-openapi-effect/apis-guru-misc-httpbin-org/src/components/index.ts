import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            url: Schema.String,
          }),
        ),
      ),
    },
  },
  required: true,
}
