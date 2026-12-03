import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const convertHandler = new Hono().post(
  '/convert',
  sValidator(
    'form',
    v.partial(
      v.object({
        hundreds_form: v.pipe(
          v.string(),
          v.description(
            'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
          ),
          v.metadata({ examples: ['مائة'] }),
        ),
        the_number: v.pipe(
          v.string(),
          v.description('Put the number here. Decimal is supported by most units.'),
          v.metadata({ examples: ['2519.50'] }),
        ),
        unit: v.pipe(
          v.string(),
          v.description(
            'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
          ),
          v.metadata({ examples: [' ريال سعودي'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
