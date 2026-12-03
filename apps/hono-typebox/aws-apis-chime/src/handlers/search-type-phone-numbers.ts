import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  tbValidator(
    'query',
    Type.Object({
      'area-code': Type.Optional(Type.String()),
      city: Type.Optional(Type.String()),
      country: Type.Optional(Type.String({ pattern: '[A-Z]{2}' })),
      state: Type.Optional(Type.String()),
      'toll-free-prefix': Type.Optional(
        Type.String({ pattern: '^8(00|33|44|55|66|77|88)$', minLength: 3, maxLength: 3 }),
      ),
      'phone-number-type': Type.Optional(
        Type.Union([Type.Literal('Local'), Type.Literal('TollFree')]),
      ),
      'max-results': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 500,
            () => 'must be <= 500',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'next-token': Type.Optional(Type.String()),
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
      type: Type.Literal('phone-numbers'),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
