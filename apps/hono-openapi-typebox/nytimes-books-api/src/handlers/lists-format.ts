import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const listsFormatHandler = new Hono().get(
  '/lists.:format',
  describeRoute({
    description: '',
    operationId: 'GET_lists-format',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  last_modified: '2016-03-11T13:09:01-05:00',
                  num_results: 1,
                  results: [
                    {
                      amazon_product_url:
                        'http://www.amazon.com/Girls-Guide-Moving-On-Novel-ebook/dp/B00ZNE17B4?tag=thenewyorktim-20',
                      asterisk: 0,
                      bestsellers_date: '2016-03-05',
                      book_details: [
                        {
                          age_group: '',
                          author: 'Debbie Macomber',
                          contributor: 'by Debbie Macomber',
                          contributor_note: '',
                          description:
                            'A mother and her daughter-in-law both leave unhappy marriages and take up with new men.',
                          price: 0,
                          primary_isbn10: '0553391925',
                          primary_isbn13: '9780553391923',
                          publisher: 'Ballantine',
                          title: "A GIRL'S GUIDE TO MOVING ON",
                        },
                      ],
                      dagger: 0,
                      display_name: 'Hardcover Fiction',
                      isbns: [{ isbn10: '0553391925', isbn13: '9780553391923' }],
                      list_name: 'Hardcover Fiction',
                      published_date: '2016-03-20',
                      rank: 5,
                      rank_last_week: 2,
                      reviews: [
                        {
                          article_chapter_link: '',
                          book_review_link: '',
                          first_chapter_link: '',
                          sunday_review_link: '',
                        },
                      ],
                      weeks_on_list: 2,
                    },
                  ],
                  status: 'OK',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  last_modified: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(
                    Type.Array(
                      Type.Object({
                        amazon_product_url: Type.Optional(Type.String()),
                        asterisk: Type.Optional(Type.Integer()),
                        bestsellers_date: Type.Optional(Type.String()),
                        book_details: Type.Optional(
                          Type.Array(
                            Type.Object({
                              age_group: Type.Optional(Type.String()),
                              author: Type.Optional(Type.String()),
                              contributor: Type.Optional(Type.String()),
                              contributor_note: Type.Optional(Type.String()),
                              description: Type.Optional(Type.String()),
                              price: Type.Optional(Type.Integer()),
                              primary_isbn10: Type.Optional(Type.String()),
                              primary_isbn13: Type.Optional(Type.String()),
                              publisher: Type.Optional(Type.String()),
                              title: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        dagger: Type.Optional(Type.Integer()),
                        display_name: Type.Optional(Type.String()),
                        isbns: Type.Optional(
                          Type.Array(
                            Type.Object({
                              isbn10: Type.Optional(Type.String()),
                              isbn13: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        list_name: Type.Optional(Type.String()),
                        published_date: Type.Optional(Type.String()),
                        rank: Type.Optional(Type.Integer()),
                        rank_last_week: Type.Optional(Type.Integer()),
                        reviews: Type.Optional(
                          Type.Array(
                            Type.Object({
                              article_chapter_link: Type.Optional(Type.String()),
                              book_review_link: Type.Optional(Type.String()),
                              first_chapter_link: Type.Optional(Type.String()),
                              sunday_review_link: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        weeks_on_list: Type.Optional(Type.Integer()),
                      }),
                    ),
                  ),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Best Seller List',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        list: Type.Optional(Type.String()),
        'weeks-on-list': Type.Optional(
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
        'bestsellers-date': Type.Optional(Type.String({ format: 'date-time' })),
        date: Type.Optional(Type.String()),
        isbn: Type.Optional(Type.String()),
        'published-date': Type.Optional(Type.String()),
        rank: Type.Optional(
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
        'rank-last-week': Type.Optional(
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 20) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 20),
                      Math.abs(remainder + 20),
                    ) < 1e-10)(number % 20))(Number(value)),
              () => 'must be multiple of 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'sort-order': Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
