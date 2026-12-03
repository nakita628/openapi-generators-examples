import { Type } from 'typebox'

export const MtlsSecurityScheme = { type: 'mutualTLS' }

export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: Type.Object({
            type: Type.Optional(Type.String()),
            int: Type.Optional(Type.Integer({ exclusiveMinimum: 0, exclusiveMaximum: 100 })),
            none: Type.Optional(Type.Null()),
            arr: Type.Optional(Type.Array(Type.Any())),
            either: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
        },
      },
    },
  },
}
