import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const convertHandler = new Hono().post(
  '/convert',
  tbValidator(
    'form',
    Type.Object({
      hundreds_form: Type.Optional(
        Type.String({
          description:
            'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
          examples: ['مائة'],
        }),
      ),
      the_number: Type.Optional(
        Type.String({
          description: 'Put the number here. Decimal is supported by most units.',
          examples: ['2519.50'],
        }),
      ),
      unit: Type.Optional(
        Type.String({
          description:
            'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
          examples: [' ريال سعودي'],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
