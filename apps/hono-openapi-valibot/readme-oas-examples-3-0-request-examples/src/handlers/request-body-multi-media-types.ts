import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const requestBodyMultiMediaTypesHandler = new Hono().post(
  '/requestBody-multi-media-types',
  describeRoute({
    tags: ['Multiple media types'],
    summary: 'Within `examples`',
    description:
      'This operation has a `requestBody` containing multiple media types with each containing a separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'text/plain': { examples: { response: { value: 'OK' } } },
          'application/json': {
            examples: {
              cat: { summary: 'An example of a cat', value: { name: 'Fluffy', petType: 'Cat' } },
              dog: { summary: 'An example of a dog', value: { name: 'Buster', petType: 'Dog' } },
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
                  '<?xml version="1.0" encoding="UTF-8"?><note><body>Invalid pet!</body></note>',
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
