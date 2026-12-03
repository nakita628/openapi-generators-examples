import { t, type UnwrapSchema } from 'elysia'

export const ConvertModel = {
  convertBody: t.Form({
    hundreds_form: t.Optional(
      t.String({
        example: 'مائة',
        description:
          'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
      }),
    ),
    the_number: t.Optional(
      t.String({
        example: '2519.50',
        description: 'Put the number here. Decimal is supported by most units.',
      }),
    ),
    unit: t.Optional(
      t.String({
        example: ' ريال سعودي',
        description:
          'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
      }),
    ),
  }),
} as const

export type ConvertModel = {
  [k in keyof typeof ConvertModel]: UnwrapSchema<(typeof ConvertModel)[k]>
}
