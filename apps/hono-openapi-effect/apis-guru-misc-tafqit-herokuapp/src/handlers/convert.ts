import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const convertHandler = new Hono().post(
  '/convert',
  describeRoute({
    description:
      'Convert the number into its Arabic text representation\nحول العدد إلى ما يقابله كتابة',
    externalDocs: { description: '', url: '' },
    operationId: 'convert',
    responses: {
      '200': { description: 'number converted to text successfully, تمت عملية التفقيط بنجاح' },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hundreds_form: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
            jsonSchemaExamples: ['مائة'],
          }),
        ),
        the_number: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Put the number here. Decimal is supported by most units.',
            jsonSchemaExamples: ['2519.50'],
          }),
        ),
        unit: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
            jsonSchemaExamples: [' ريال سعودي'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
