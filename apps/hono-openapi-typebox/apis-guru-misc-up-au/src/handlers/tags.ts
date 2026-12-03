import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ListTagsResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    description:
      'Retrieve a list of all tags currently in use. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered lexicographically.\nThe `transactions` relationship for each tag exposes a link\nto get the transactions with the given tag.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListTagsResponseSchema)) },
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
    toStandardSchemaV1(
      Type.Object({
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
