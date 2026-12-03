import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      'hundreds_form?': type('string').describe(
        'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
      ),
      'the_number?': type('string').describe(
        'Put the number here. Decimal is supported by most units.',
      ),
      'unit?': type('string').describe(
        'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
