import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const availablePhoneNumberBlocksHandler = new Hono().get(
  '/available_phone_number_blocks',
  tbValidator(
    'query',
    Type.Object({
      'filter[phone_number][starts_with]': Type.Optional(Type.String({ examples: ['201'] })),
      'filter[phone_number][ends_with]': Type.Optional(Type.String({ examples: ['8000'] })),
      'filter[phone_number][contains]': Type.Optional(Type.String({ examples: ['456'] })),
      'filter[locality]': Type.Optional(Type.String()),
      'filter[administrative_area]': Type.Optional(Type.String({ examples: ['IL'] })),
      'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
      'filter[national_destination_code]': Type.Optional(Type.String()),
      'filter[rate_center]': Type.Optional(Type.String({ examples: ['CHICAGO HEIGHTS'] })),
      'filter[number_type]': Type.Optional(Type.Literal('toll-free', { examples: ['toll-free'] })),
      'filter[features]': Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('sms'),
            Type.Literal('mms'),
            Type.Literal('voice'),
            Type.Literal('fax'),
            Type.Literal('emergency'),
          ]),
          { examples: ['voice,sms'] },
        ),
      ),
      'filter[minimum_block_size]': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'filter[limit]': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
