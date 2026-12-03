import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SaveMultipleReviewsRequestSchema } from '../components'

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

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of reviews.',
      operationId: 'GetalistofReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              approved: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'If the review was approved (`true`) or not (`false`).',
                                }),
                              ),
                              id: Type.Optional(Type.String({ description: 'Review ID.' })),
                              locale: Type.Optional(
                                Type.Union([
                                  Type.String({ description: "Review's locale." }),
                                  Type.Null(),
                                ]),
                              ),
                              location: Type.Optional(
                                Type.Union([
                                  Type.String({ description: "Review's origin location." }),
                                  Type.Null(),
                                ]),
                              ),
                              pastReviews: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Past reviews of the same product.' }),
                                  Type.Null(),
                                ]),
                              ),
                              productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                              rating: Type.Optional(
                                Type.Number({ description: 'Customer rating.' }),
                              ),
                              reviewDateTime: Type.Optional(
                                Type.String({ description: "Review's date and time." }),
                              ),
                              reviewerName: Type.Optional(
                                Type.String({ description: 'Reviewer name.' }),
                              ),
                              searchDate: Type.Optional(
                                Type.String({ description: "Review's search date." }),
                              ),
                              shopperId: Type.Optional(
                                Type.String({ description: 'Shopper email.' }),
                              ),
                              sku: Type.Optional(
                                Type.Union([Type.String({ description: 'SKU ID.' }), Type.Null()]),
                              ),
                              text: Type.Optional(Type.String({ description: "Review's text." })),
                              title: Type.Optional(Type.String({ description: "Review's title." })),
                              verifiedPurchaser: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                                }),
                              ),
                            },
                            { description: "Review's information." },
                          ),
                          { description: 'Array of reviews.' },
                        ),
                      ),
                      range: Type.Optional(
                        Type.Object(
                          {
                            from: Type.Optional(
                              Type.Number({ description: 'Zero base starting record number.' }),
                            ),
                            to: Type.Optional(
                              Type.Number({ description: 'Zero base ending record number.' }),
                            ),
                            total: Type.Optional(
                              Type.Number({ description: 'Total number of reviews on the list.' }),
                            ),
                          },
                          { description: "Range of the review's list." },
                        ),
                      ),
                    },
                    {
                      description: '',
                      examples: [
                        {
                          data: [
                            {
                              approved: true,
                              id: '1',
                              locale: null,
                              location: '',
                              pastReviews: null,
                              productId: '880035',
                              rating: 3,
                              reviewDateTime: '06/02/2021 20:58:43',
                              reviewerName: 'anon',
                              searchDate: '2021-06-02T20:58:43Z',
                              shopperId: 'anon@email.com',
                              sku: null,
                              text: 'anon',
                              title: 'anon',
                              verifiedPurchaser: false,
                            },
                            {
                              approved: true,
                              id: '2',
                              locale: null,
                              location: '',
                              pastReviews: null,
                              productId: '880035',
                              rating: 5,
                              reviewDateTime: '06/02/2021 21:00:00',
                              reviewerName: 'Brian',
                              searchDate: '2021-06-02T21:00:00Z',
                              shopperId: 'brian@email.com.br',
                              sku: null,
                              text: "it's cool",
                              title: 'logged in',
                              verifiedPurchaser: false,
                            },
                            {
                              approved: true,
                              id: 'c66d8bc0-787c-11ec-82ac-028dd4526e77',
                              locale: 'ko-KR',
                              location: null,
                              pastReviews: null,
                              productId: '880035',
                              rating: 3,
                              reviewDateTime: '01/18/2022 16:36:33',
                              reviewerName: 'ko-KR',
                              searchDate: '2022-01-18T16:36:33Z',
                              shopperId: 'user@email.com',
                              sku: null,
                              text: 'ko-KR',
                              title: 'Korean',
                              verifiedPurchaser: false,
                            },
                          ],
                          range: { from: 0, to: 3, total: 26 },
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of Reviews',
      tags: ['Review'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search_term: Type.String({ examples: ['search_term'] }),
          from: Type.String({ examples: ['0'] }),
          to: Type.String({ examples: ['3'] }),
          order_by: Type.String({ examples: [':asc'] }),
          status: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          product_id: Type.String({ examples: ['1'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Creates multiple reviews.',
      operationId: 'SaveMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                '8e1a5e11-c0c9-11ec-835d-0a591b8a3ec1',
                '9257c203-c0c9-11ec-835d-0e02dd207951',
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.String({ description: 'Review ID.' }), {
                    description: 'List of review IDs.',
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Multiple Reviews',
      tags: ['Review'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(SaveMultipleReviewsRequestSchema, { description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Deletes multiple reviews at once.',
      operationId: 'DeleteMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Boolean({
                    description: 'If the review was deleted (`true`) or not (`false`).',
                    examples: [true],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete Multiple Reviews',
      tags: ['Review'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Optional(
          Type.Array(Type.String({ description: 'Review ID.' }), {
            description: 'Array of reviews IDs.',
            default: ['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'],
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
