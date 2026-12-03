import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { QuoteResponseSchema } from '../components'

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

export const quoteHandler = new Hono()
  .get(
    '/quote',
    describeRoute({
      description: 'Gets a `Quote` with a given `id`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "quote": "The day soldiers stop bringing you their problems is the day you have stopped leading them. They have either lost confidence that you can help them or concluded that you do not care. Either case is a failure of leadership.",\n    "author": "Colin Powell",\n    "id": "XLa1AmylKv1XF_dXcyhvdweF",\n    "language": "en",\n    "sfw": "sfw",\n    "permalink": "https://theysaidso.com/quote/colin-powell-the-day-soldiers-stop-bringing-you-their-problems-is-the-day-you-ha",\n    "requested_category": "inspire",\n    "categories": [\n      "confidence",\n      "leadership",\n      "management",\n      "tod"\n    ]\n  }\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteResponseSchema)),
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0"?> <response>\n  <success>\n    <total>1</total>\n  </success>\n  <contents>\n    <quotes>\n      <quote>Sometimes you climb out of bed in the morning and you think, I\'m not going to make it, but you laugh inside &#x2014; remembering all the times you\'ve felt that way.</quote>\n      <length>164</length>\n      <author>Charles Bukowski</author>\n      <tags>depression</tags>\n      <tags>inspire</tags>\n      <tags>tso-life</tags>\n      <category>inspire</category>\n      <date>2016-11-23</date>\n      <title>Inspiring Quote of the day</title>\n      <background>https://theysaidso.com/img/bgs/man_on_the_mountain.jpg</background>\n      <id>k7rTMtmveYHUN2ImwxNhhAeF</id>\n    </quotes>\n  </contents>\n</response>        ',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote', 'Private Quotes'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quote',
    describeRoute({
      description: 'Add a new quote to your private collection.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "quote": {\n      "id": "0tztT1wYHRzdTf7jIccAzweF"\n    }\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}              ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quote: Type.String(),
          author: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
          language: Type.Optional(Type.String({ default: 'en' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote',
    describeRoute({
      description:
        "Add a new quote to your private collection. Same as 'PUT' but added since some clients don't handle PUT well.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "quote": {\n      "id": "0tztT1wYHRzdTf7jIccAzweF"\n    }\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}              ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quote: Type.String(),
          author: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
          language: Type.Optional(Type.String({ default: 'en' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote',
    describeRoute({
      description:
        'Delete a quote. The user needs to be the owner of the quote to be able to delete it.\n',
      responses: {
        '200': {
          content: { 'application/xml': { examples: { response: { value: '{}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/quote',
    describeRoute({
      description: 'Update a quote',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "quote": {\n      "id": "0tztT1wYHRzdTf7jIccAzweF"\n    }\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}              ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          quote: Type.Optional(Type.String()),
          author: Type.Optional(Type.String()),
          language: Type.Optional(Type.String({ default: 'en' })),
          tags: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/popular',
    describeRoute({
      description: 'Gets a list of popular author names in the system. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": "2646",\n    "range": {\n      "start": 0,\n      "end": 5\n    }\n  },\n  "contents": {\n    "authors": [\n      {\n        "name": "Robert Louis Stevenson",\n        "slug": "robert-louis-stevenson",\n        "occupation": "Author",\n        "born": "1850-11-13 00:00:00",\n        "dead": "1894-12-03 00:00:00",\n        "description": null,\n        "id": "_kobR6QdDXDw_HCo2J_n0AeF"\n      },\n      {\n        "name": "Steve Jobs",\n        "slug": "steve-jobs",\n        "occupation": "Business",\n        "born": "1955-02-24 00:00:00",\n        "dead": "2011-10-05 00:00:00",\n        "description": "",\n        "id": "WKCl3utqIPYnCXiZubNNKAeF"\n      },\n      {\n        "name": "Steve Maraboli",\n        "slug": "steve-maraboli",\n        "occupation": null,\n        "born": null,\n        "dead": null,\n        "description": null,\n        "id": "GfOeOBX2Gwp1emdunDiXDweF"\n      },\n      {\n        "name": "Steven Wright",\n        "slug": "steven-wright",\n        "occupation": "Comic",\n        "born": "1955-12-06 00:00:00",\n        "dead": null,\n        "description": null,\n        "id": "j144PP_Pew72rXVrRKAmgAeF"\n      },\n      {\n        "name": "Wallace Stevens",\n        "slug": "wallace-stevens",\n        "occupation": "Poet",\n        "born": "1879-10-02 00:00:00",\n        "dead": "1955-08-02 00:00:00",\n        "description": null,\n        "id": "IF8HZp3hHsP_BzepN65atQeF"\n      }\n    ],\n    "matched_query": "steve"\n  },\n  "baseurl": "https://theysaidso.com",\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "error": {\n    "code": 400,\n    "message": "Bad Request: Author details retrieval options are not supported for this user (please upgrade your subscription)"\n  }\n}',
                },
              },
            },
          },
          description: '400  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String({ default: 'en' })),
          detailed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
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
  .get(
    '/quote/authors/search',
    describeRoute({
      description: 'Gets a list of author names in the system. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": "2646",\n    "range": {\n      "start": 0,\n      "end": 5\n    }\n  },\n  "contents": {\n    "authors": [\n      {\n        "name": "Robert Louis Stevenson",\n        "slug": "robert-louis-stevenson",\n        "occupation": "Author",\n        "born": "1850-11-13 00:00:00",\n        "dead": "1894-12-03 00:00:00",\n        "description": null,\n        "id": "_kobR6QdDXDw_HCo2J_n0AeF"\n      },\n      {\n        "name": "Steve Jobs",\n        "slug": "steve-jobs",\n        "occupation": "Business",\n        "born": "1955-02-24 00:00:00",\n        "dead": "2011-10-05 00:00:00",\n        "description": "",\n        "id": "WKCl3utqIPYnCXiZubNNKAeF"\n      },\n      {\n        "name": "Steve Maraboli",\n        "slug": "steve-maraboli",\n        "occupation": null,\n        "born": null,\n        "dead": null,\n        "description": null,\n        "id": "GfOeOBX2Gwp1emdunDiXDweF"\n      },\n      {\n        "name": "Steven Wright",\n        "slug": "steven-wright",\n        "occupation": "Comic",\n        "born": "1955-12-06 00:00:00",\n        "dead": null,\n        "description": null,\n        "id": "j144PP_Pew72rXVrRKAmgAeF"\n      },\n      {\n        "name": "Wallace Stevens",\n        "slug": "wallace-stevens",\n        "occupation": "Poet",\n        "born": "1879-10-02 00:00:00",\n        "dead": "1955-08-02 00:00:00",\n        "description": null,\n        "id": "IF8HZp3hHsP_BzepN65atQeF"\n      }\n    ],\n    "matched_query": "steve"\n  },\n  "baseurl": "https://theysaidso.com",\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "error": {\n    "code": 400,\n    "message": "Bad Request: Author details retrieval options are not supported for this user (please upgrade your subscription)"\n  }\n}',
                },
              },
            },
          },
          description: '400  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          language: Type.Optional(Type.String({ default: 'en' })),
          detailed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
  .get(
    '/quote/categories/popular',
    describeRoute({
      description: 'Gets a list of popular `Quote` Categories.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 18,\n    "range": {\n      "start": 0,\n      "end": 5\n    }\n  },\n  "contents": {\n    "categories": [\n      {\n        "name": "inspirational",\n        "title": "Inspirational Quotes"\n      },\n      {\n        "name": "work",\n        "title": null\n      },\n      {\n        "name": "women",\n        "title": null\n      },\n      {\n        "name": "people",\n        "title": null\n      },\n      {\n        "name": "death",\n        "title": null\n      }\n    ]\n  },\n  "baseurl": "https://theysaidso.com",\n  "copyright": "2019-22 https://theysaidso.com"\n}               ',
                },
              },
            },
          },
          description: '200  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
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
  .get(
    '/quote/categories/search',
    describeRoute({
      description: 'Gets a list of `Quote` Categories matching the query string.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 34,\n    "range": {\n      "start": 0,\n      "end": 5\n    }\n  },\n  "contents": {\n    "categories": [\n      {\n        "name": "inspire",\n        "title": null\n      },\n      {\n        "name": "inspired",\n        "title": null\n      },\n      {\n        "name": "words-to-inspire-you",\n        "title": null\n      },\n      {\n        "name": "self-inspired",\n        "title": null\n      },\n      {\n        "name": "inspire-the-world",\n        "title": null\n      }\n    ]\n  },\n  "baseurl": "https://theysaidso.com",\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String({ default: '0' })),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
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
  .put(
    '/quote/dislike',
    describeRoute({
      description:
        "Dislike the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": "Disliked the quote"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/dislike',
    describeRoute({
      description:
        "Dislike the given Quote as a user of the API Key. Same as `put` but a convenient alias for those clients that don't support `put` cleanly.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": "Disliked the quote"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/dislike',
    describeRoute({
      description: 'Remove the disLike for the given Quote as a user of the API Key.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": "Like / Dislike removed from quote."\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}                       ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image',
    describeRoute({
      description:
        'Gets a Quote image for a given id. Response can be an image file as a binary or a base64 encoded contents wrapped in json. `TODO`\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n} ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image not found"\n    }\n}                       ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          binary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quote/image',
    describeRoute({
      description:
        'Create a new quote image for a given quote. Choose background colors/images , choose different font styles and generate a beautiful quote image. Did you just had a feeling of being a god or what?!\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n} ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image not found"\n    }\n}                         ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quote_id: Type.String(),
          bgimage_id: Type.Optional(
            Type.String({ default: 'theysaidso_default_background_image' }),
          ),
          bg_color: Type.Optional(Type.String()),
          font_id: Type.Optional(Type.String({ default: 'theysaidso_default_font' })),
          text_color: Type.Optional(Type.String()),
          text_size: Type.Optional(Type.String()),
          halign: Type.Optional(Type.String({ default: 'center' })),
          valign: Type.Optional(Type.String({ default: 'center' })),
          width: Type.Optional(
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
          height: Type.Optional(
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
          branding: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_transparent_layer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/image',
    describeRoute({
      description:
        'Delete a quote image. The user needs to be the owner of the quote image to be able to delete it.\n',
      responses: {
        '200': {
          content: { 'application/xml': { examples: { response: { value: '{}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background',
    describeRoute({
      description: 'Add an image for use later as a quote background image.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n     "id" : "afBLte5678bnzxc_iRbcg"\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String({
            description: 'Image file to add to your collection (png/jpg/gif are supported)',
          }),
          tags: Type.Optional(Type.String({ description: 'Optional comma separated tags' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/image/background',
    describeRoute({
      description:
        'Delete a background image file. The user needs to be the owner of the background image to be able to delete it.\n',
      responses: {
        '200': {
          content: {
            'application/xml': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": "Resource Deleted"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Resource not found"\n    }\n}                                          ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/background/list',
    describeRoute({
      description: 'Lists background images in your private collection. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}     ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image matching the query criteria not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
  .get(
    '/quote/image/background/search',
    describeRoute({
      description: 'Searches for a background image with a given tag. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}     ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image matching the query criteria not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/add',
    describeRoute({
      description: 'Add a tag to a given Image.',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: '{\n}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Image not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/remove',
    describeRoute({
      description: 'Remove a tag from a given Image.',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: '{\n}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Image not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font',
    describeRoute({
      description:
        'Add a font file for use later in creating a quote image. This is essentially a `PUT` but not many clients handle PUT with binary stream i.e. a file, gracefully.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n     "id" : "afBLte5678bnzxc_iRbcg"\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          font: Type.String({
            description: 'Font file to add to your collection (ttf/otf are supported)',
          }),
          tags: Type.Optional(Type.String({ description: 'Optional comma separated tags' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/image/font',
    describeRoute({
      description:
        'Delete a font file. The user needs to be the owner of the font to be able to delete it.\n',
      responses: {
        '200': {
          content: {
            'application/xml': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": "Resource Deleted"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Resource not found"\n    }\n}                                          ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/font/list',
    describeRoute({
      description: 'Lists background images in your private collection. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}     ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image matching the query criteria not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
  .get(
    '/quote/image/font/search',
    describeRoute({
      description: 'Searches for a font with a given tag. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}     ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image matching the query criteria not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/add',
    describeRoute({
      description: 'Add a tag to a given font.',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: '{\n}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: font not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/remove',
    describeRoute({
      description: 'Remove a tag from a given Font.',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: '{\n}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Font not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/search',
    describeRoute({
      description:
        'Gets a Random Quote image. Optional `category` param determines the category of quote used in the image. Optional `author` param gets the quote image of a given author. \n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "qimage": {\n      "id": "75c3EoOmPVolqfB4KeUhXgeF",\n      "quote_id": "5e0QH_0k5srOUN1Wdu9AgweF",\n      "permalink": "https://theysaidso.com/i/75c3EoOmPVolqfB4KeUhXgeF",\n      "download_uri": "https://theysaidso.com/i/image/75c3EoOmPVolqfB4KeUhXgeF"\n    }\n  },\n  "copyright": "2019-22 https://theysaidso.com"\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}     ',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote image matching the query criteria not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote Images'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Optional(Type.String()),
          author: Type.Optional(Type.String()),
          private: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quote/like',
    describeRoute({
      description:
        "Like the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "message": "Like added to the quote"\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/like',
    describeRoute({
      description:
        "Like the given Quote as a user of the API Key. Same as `PUT` but a convenient alias for those clients that don't support `PUT` cleanly.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "message": "Like added to the quote"\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/like',
    describeRoute({
      description: 'Remove the Like for the given Quote as a user of the API Key.',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: '{\n}' } } } },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": "Like / Dislike removed from quote."\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ quote_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/list',
    describeRoute({
      description: 'Get the list of quotes in your private collection.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": "263",\n        "range": {\n            "start": 0,\n            "end": 5\n        }\n    },\n    "contents": {\n        "quotes": [\n            {\n                "quote": "I think you should defend to the death their right to march, and then go down and meet them with baseball bats.",\n                "length": "111",\n                "author": "Woody Allen",\n                "tags": [],\n                "id": "GkeLUydBfiAH0Tcs2w_gwAeF"\n            },\n            {\n                "quote": "We have come to dedicate a portion of that field, as a final resting place for those who here gave their lives that that nation might live. It is altogether fitting and proper that we should do this. ... The world will little note nor long remember what we say here, but it can never forget what they did here.",\n                "length": "310",\n                "author": "Abraham Lincoln",\n                "tags": [],\n                "id": "u6fD9eRFA2NFMHuEoeujaAeF"\n            },\n            {\n                "quote": "Eighty percent of success is showing up.",\n                "length": "40",\n                "author": "Woody Allen",\n                "tags": [\n                    "success",\n                    "tso-top-100"\n                ],\n                "id": "nLvp0vLfofW06PILxmERHgeF"\n            },\n            {\n                "quote": "Great ambition is the passion of a great character.  Those endowed with it may perform very good or very bad acts.  All depends on the principals which direct them.",\n                "length": "164",\n                "author": "Napoleon Bonaparte",\n                "tags": [\n                    "ambition",\n                    "inspire",\n                    "passion"\n                ],\n                "id": "X8juAoTtvxSEdgA0sGbYeQeF"\n            },\n            {\n                "quote": "I have had dreams, and I have had nightmares. I overcame the nightmares because of my dreams.",\n                "length": "93",\n                "author": "Dr. Jonas Salk",\n                "tags": [\n                    "dream",\n                    "nightmare"\n                ],\n                "id": "m_6Fj8QcXlVsQiiW7SAMLAeF"\n            }\n        ]\n    }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n} ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
  .get(
    '/quote/random',
    describeRoute({
      description:
        'Gets a `Random Quote`. When you are in a hurry this is what you call to get a random famous quote.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "quotes": [\n            {\n                "quote": "The day soldiers stop bringing you their problems is the day you have stopped leading them. They have either lost confidence that you can help them or concluded that you do not care. Either case is a failure of leadership.",\n                "length": "222",\n                "author": "Colin Powell",\n                "tags": [\n                    "confidence",\n                    "leadership",\n                    "management"\n                ],\n                "category": "management",\n                "id": "XLa1AmylKv1XF_dXcyhvdweF"\n            }\n        ]\n    }\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteResponseSchema)),
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0"?> <response>\n  <success>\n    <total>1</total>\n  </success>\n  <contents>\n    <quotes>\n      <quote>Sometimes you climb out of bed in the morning and you think, I\'m not going to make it, but you laugh inside &#x2014; remembering all the times you\'ve felt that way.</quote>\n      <length>164</length>\n      <author>Charles Bukowski</author>\n      <tags>depression</tags>\n      <tags>inspire</tags>\n      <tags>tso-life</tags>\n      <category>inspire</category>\n      <date>2016-11-23</date>\n      <title>Inspiring Quote of the day</title>\n      <background>https://theysaidso.com/img/bgs/man_on_the_mountain.jpg</background>\n      <id>k7rTMtmveYHUN2ImwxNhhAeF</id>\n    </quotes>\n  </contents>\n</response>      ',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(Type.String({ default: 'en' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
  .get(
    '/quote/search',
    describeRoute({
      description:
        'Search for a `Quote` in They Said So platform. Optional `category` , `author`, `minlength`, `maxlength` params determines the filters applied while searching for the quote. ',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "quotes": [\n            {\n                "quote": "The day soldiers stop bringing you their problems is the day you have stopped leading them. They have either lost confidence that you can help them or concluded that you do not care. Either case is a failure of leadership.",\n                "length": "222",\n                "author": "Colin Powell",\n                "tags": [\n                    "confidence",\n                    "leadership",\n                    "management"\n                ],\n                "category": "management",\n                "id": "XLa1AmylKv1XF_dXcyhvdweF"\n            }\n        ]\n    }\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteResponseSchema)),
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0"?> <response>\n  <success>\n    <total>1</total>\n  </success>\n  <contents>\n    <quotes>\n      <quote>Sometimes you climb out of bed in the morning and you think, I\'m not going to make it, but you laugh inside &#x2014; remembering all the times you\'ve felt that way.</quote>\n      <length>164</length>\n      <author>Charles Bukowski</author>\n      <tags>depression</tags>\n      <tags>inspire</tags>\n      <tags>tso-life</tags>\n      <category>inspire</category>\n      <date>2016-11-23</date>\n      <title>Inspiring Quote of the day</title>\n      <background>https://theysaidso.com/img/bgs/man_on_the_mountain.jpg</background>\n      <id>k7rTMtmveYHUN2ImwxNhhAeF</id>\n    </quotes>\n  </contents>\n</response>   ',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "No Quote found matching the search filters. Try with different search filters."\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Quote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Optional(Type.String()),
          author: Type.Optional(Type.String()),
          minlength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          private: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(Type.String({ default: 'en' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sfw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/add',
    describeRoute({
      description: 'Add a tag to a given Quote.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "message": "Tags added"\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/remove',
    describeRoute({
      description: 'Remove a tag from a given quote.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "message": "Tags removed."\n    }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Quote not found"\n    }\n}',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Private Quotes'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String(), tags: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
