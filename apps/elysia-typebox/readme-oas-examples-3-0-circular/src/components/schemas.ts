import { t } from 'elysia'

export const ErrorMessageSchema = t.Recursive((Self) =>
  t.Object(
    {
      statusCode: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      error: t.Optional(t.Union([t.String(), t.Null()])),
      inner: t.Optional(Self),
      canBeRetried: t.Optional(t.UnionEnum(['Unknown', 'Yes', 'No'], { default: undefined })),
      detailedErrorCode: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
)
