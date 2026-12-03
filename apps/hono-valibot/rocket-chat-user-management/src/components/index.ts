import * as v from 'valibot'

export const AuthTokenParamsSchema = v.string()
export const UserIdParamsSchema = v.string()
export const X2faCodeParamsSchema = v.string()
export const X2faMethodParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SortParamsSchema = v.any()
export const CountParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
