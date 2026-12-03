import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      'string (format: date)': z.iso.date().exactOptional(),
      'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
      'string (format: string)': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
