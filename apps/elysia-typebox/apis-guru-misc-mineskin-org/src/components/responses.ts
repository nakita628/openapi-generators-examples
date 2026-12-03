import { t } from 'elysia'
import { SkinInfoSchema } from './schemas'

export const DelayInfoResponseSchema = t.Object({
  delay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  next: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nextRelative: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ErrorResponseResponseSchema = t.Object({
  error: t.String({ description: 'Error message' }),
  errorCode: t.Optional(
    t.String({
      description:
        'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
    }),
  ),
})

export const GeneratedSkinResponseSchema = t.Intersect([
  SkinInfoSchema,
  t.Object({
    duplicate: t.Optional(t.Boolean()),
    nextRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const RateLimitResponseResponseSchema = t.Object({
  delay: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: "The API's current delay in seconds" }),
  ),
  error: t.String({ description: 'Error message' }),
  nextRequest: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the next request is allowed',
    }),
  ),
})
