import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const singleTypeMultipleExamplesHandler = new Hono().get(
  '/single-type-multiple-examples',
  describeRoute({
    summary: 'Single media type with multiple examples',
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
  (c) => { throw new Error('Not implemented') },
)
