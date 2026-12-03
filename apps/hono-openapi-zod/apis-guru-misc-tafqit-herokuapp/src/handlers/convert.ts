import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      hundreds_form: z
        .string()
        .meta({
          description:
            'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
          examples: ['مائة'],
        })
        .exactOptional(),
      the_number: z
        .string()
        .meta({
          description: 'Put the number here. Decimal is supported by most units.',
          examples: ['2519.50'],
        })
        .exactOptional(),
      unit: z
        .string()
        .meta({
          description:
            'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
          examples: [' ريال سعودي'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
