import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const singleTypeSingleExampleHandler = new Hono().get(
  '/single-type-single-example',
  describeRoute({
    summary: 'Single media type with a single example',
    responses: {
      '200': {
        description: 'OK',
        content: {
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
  (c) => { throw new Error('Not implemented') },
)
