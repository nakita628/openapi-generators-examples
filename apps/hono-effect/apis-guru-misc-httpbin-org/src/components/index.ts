import { Schema } from 'effect'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.String,
      }),
    },
  },
  required: true,
}
