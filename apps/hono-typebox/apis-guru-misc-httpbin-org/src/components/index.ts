import { Type } from 'typebox'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Type.Object({ status_code: Type.Optional(Type.Integer()), url: Type.String() }),
    },
  },
  required: true,
}
