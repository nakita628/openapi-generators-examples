import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ListTagsResponseSchema } from '../components'

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    description:
      'Retrieve a list of all tags currently in use. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered lexicographically.\nThe `transactions` relationship for each tag exposes a link\nto get the transactions with the given tag.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsResponseSchema)),
          },
        },
        description: 'Successful Response',
        'x-up:example': {
          request: {
            headers: { Authorization: 'Bearer up:demo:Z4FAB4Tl7jVHdp3w' },
            pathParameters: {},
            payload: null,
            queryParameters: { 'page[size]': 2 },
          },
          response: {
            data: [
              {
                id: 'Holiday',
                relationships: {
                  transactions: {
                    links: {
                      related: 'https://api.up.com.au/api/v1/transactions?filter%5Btag%5D=Holiday',
                    },
                  },
                },
                type: 'tags',
              },
              {
                id: 'Pizza Night',
                relationships: {
                  transactions: {
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/transactions?filter%5Btag%5D=Pizza+Night',
                    },
                  },
                },
                type: 'tags',
              },
            ],
            links: {
              next: 'https://api.up.com.au/api/v1/tags?page%5Bafter%5D=WyJQaXp6YSBOaWdodCJd&page%5Bsize%5D=2',
              prev: null,
            },
          },
          type: 'exampleRequestResponse',
        },
      },
    },
    summary: 'List tags',
    tags: ['Tags'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'page[size]': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
