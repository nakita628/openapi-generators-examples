import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const namesHandler = new Hono().get(
  '/names',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            examples: {
              list: {
                summary: 'List of Names',
                description:
                  'A long and _very_ detailed description of this representation that includes rich text.',
                value: ['Bob', 'Diane', 'Mary', 'Bill'],
              },
              empty: { summary: 'Empty', value: [] },
            },
          },
          'application/xml': {
            examples: {
              list: {
                summary: 'List of names',
                value:
                  "<Users><User name='Bob'/><User name='Diane'/><User name='Mary'/><User name='Bill'/></Users>",
              },
              empty: { summary: 'Empty list', value: '<Users/>' },
            },
          },
          'text/plain': {
            examples: {
              list: { summary: 'List of names', value: 'Bob,Diane,Mary,Bill' },
              empty: { summary: 'Empty', value: '' },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
