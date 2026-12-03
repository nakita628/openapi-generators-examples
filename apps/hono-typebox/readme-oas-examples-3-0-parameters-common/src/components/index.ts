import { Type, Codec } from 'typebox'

export const LimitParamParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 50,
      () => 'must be <= 50',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
