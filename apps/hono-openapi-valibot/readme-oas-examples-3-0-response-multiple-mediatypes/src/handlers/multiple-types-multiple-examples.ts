import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const multipleTypesMultipleExamplesHandler = new Hono().post(
  '/multiple-types-multiple-examples',
  describeRoute({
    summary: 'Multiple response types with multiple examples',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'text/plain': { examples: { response: { value: 'OK' } } },
          'application/json': {
            examples: {
              cat: {
                summary: 'An example of a cat',
                value: {
                  name: 'Fluffy',
                  petType: 'Cat',
                  color: 'White',
                  gender: 'male',
                  breed: 'Persian',
                },
              },
              dog: {
                summary: "An example of a dog with a cat's name",
                value: {
                  name: 'Puma',
                  petType: 'Dog',
                  color: 'Black',
                  gender: 'Female',
                  breed: 'Mixed',
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Validation failed',
        content: {
          'application/xml': {
            examples: {
              response: {
                value:
                  '<?xml version="1.0" encoding="UTF-8"?><note><to>Tove</to><from>Jani</from><heading>Reminder</heading><body>Don\'t forget me this weekend!</body></note>',
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'json',
    v.partial(
      v.object({
        'string (format: date)': v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        'string (format: date-time)': v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'string (format: string)': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
