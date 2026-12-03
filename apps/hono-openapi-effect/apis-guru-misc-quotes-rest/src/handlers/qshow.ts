import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const qshowHandler = new Hono()
  .get(
    '/qshow',
    describeRoute({
      description: 'Gets a details about a qshow.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "qshow": {\n            "title": "A tribute to Steve Jobs!",\n            "description": "A collection of great quotes from the master inventor Steve Jobs!",\n            "background": "https://theysaidso.com",\n            "language": "en",\n            "id": "CodzN7F_vU_URoHrPSUvDgeF"\n        }\n    },\n    "copyright": {\n        "year": "2016-18",\n        "url": "http://theysaidso.com"\n    }\n}',
                },
              },
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<?xml version="1.0"?> <response>\n  <success>\n    <total>1</total>\n  </success>\n  <contents>\n    <qshow>\n      <title>A tribute to Steve Jobs!</title>\n      <description>A collection of great quotes from the master inventor Steve Jobs!</description>\n      <background>https://theysaidso.com</background>\n      <language>en</language>\n      <id>CodzN7F_vU_URoHrPSUvDgeF</id>\n    </qshow>\n  </contents>\n  <copyright>\n    <year>2016-18</year>\n    <url>http://theysaidso.com</url>\n  </copyright>\n</response>',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                 ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/qshow',
    describeRoute({
      description: 'Create and add a new qshow to your private collection.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "quote": {\n      "id": "CodzN7F_vU_URoHrPSUvDgeF"\n    }\n  }\n}',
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
      tags: ['Qshow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String,
          description: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/qshow',
    describeRoute({
      description: 'Delete a qshow.\n',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/qshow',
    describeRoute({
      description: 'Update an existing qshow.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "quote": {\n      "id": "CodzN7F_vU_URoHrPSUvDgeF"\n    }\n  }\n}',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                    ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/list',
    describeRoute({
      description: 'Get the list of Qshows in They Said So platform.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": "39",\n        "start": 0,\n        "limit": 5\n    },\n    "contents": {\n        "qshows": [\n            {\n                "title": "A tribute to Steve Jobs!",\n                "description": "A collection of great quotes from the master inventor Steve Jobs!",\n                "background": "/img/bgs/stevejobs.jpg",\n                "language": "en",\n                "id": "CodzN7F_vU_URoHrPSUvDgeF"\n            },\n            {\n                "title": "Celebrating Life!",\n                "description": "Eat, Sleep, Live your life!",\n                "background": "/img/slide-01.jpg",\n                "language": "en",\n                "id": "opDfpWwAD6lrfxdW_GBoVAeF"\n            },\n            {\n                "title": "Books ",\n                "description": "Reading is the greatest pleasure for many! Here\'s to the bookies!",\n                "background": "/img/bgs/book.jpg",\n                "language": "en",\n                "id": "WMeCgo5WpiLk_qlbdAVyQweF"\n            },\n            {\n                "title": "Kids",\n                "description": "",\n                "background": "",\n                "language": "en",\n                "id": "sx9reMTiaGzXdt7lbVWntQeF"\n            },\n            {\n                "title": "Great quotes to live by",\n                "description": "Here are some powerful words of wisdom that inspire, educate and motivate a person to take action. ",\n                "background": "/img/slide-03.jpg",\n                "language": "en",\n                "id": "k_kwBr7BKzxz3vLTQ6TWMQeF"\n            }\n        ]\n    },\n    "copyright": {\n        "year": "2016-18",\n        "url": "http://theysaidso.com"\n    }\n}',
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
      tags: ['Qshow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/quotes',
    describeRoute({
      description: 'Get the quotes in a given Qshow.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "qshow": {\n            "title": "A tribute to Steve Jobs!",\n            "description": "A collection of great quotes from the master inventor Steve Jobs!",\n            "background": "https://theysaidso.com/img/bgs/stevejobs.jpg",\n            "language": "en",\n            "id": "CodzN7F_vU_URoHrPSUvDgeF"\n        },\n        "quotes": [\n            {\n                "quote": "A lot of people in our industry haven\'t had very diverse experiences. So they don\'t have enough dots to connect, and they end up with very linear solutions without a broad perspective on the problem. The broader one\'s understanding of the human experience, the better design we will have.",\n                "length": "288",\n                "author": "Steve Jobs",\n                "tags": [\n                    "design",\n                    "diversity",\n                    "experience",\n                    "linear-thinking"\n                ],\n                "id": "6HW5Uopw8VFLRKZEqGKDXQeF"\n            },\n            {\n                "quote": "Stay hungry. Stay foolish.",\n                "length": "26",\n                "author": "Steve Jobs",\n                "tags": [\n                    "inspirational"\n                ],\n                "id": "K__p_L1iMZtWulJ1SH4CogeF"\n            },\n            {\n                "quote": "Your time is limited, so don\'t waste it living someone else\'s life.",\n                "length": "67",\n                "author": "Steve Jobs",\n                "tags": [\n                    "life-and-living",\n                    "tso-life"\n                ],\n                "id": "mFjh_dNB_exJMHbyzRFIvQeF"\n            },\n            {\n                "quote": "If you haven\'t found it yet, keep looking. Don\'t settle. As with all matters of the heart, you\'ll know when you find it. And, like any great relationship, it just gets better and better as the years roll on.",\n                "length": "207",\n                "author": "Steve Jobs",\n                "tags": [\n                    "careers",\n                    "ideas",\n                    "ingenuity",\n                    "match",\n                    "passion"\n                ],\n                "id": "l3Cww1Bx7cYGlIpB_wZuOAeF"\n            },\n            {\n                "quote": "Details matter, it\'s worth waiting to get it right.",\n                "length": "51",\n                "author": "Steve Jobs",\n                "tags": [\n                    "apple",\n                    "ileadership",\n                    "jobs",\n                    "mac",\n                    "macintosh",\n                    "steve"\n                ],\n                "id": "A8gqJ6u2x3ZdUDU5VlnIxgeF"\n            },\n            {\n                "quote": "Be a yardstick of quality. Some people aren\'t used to an environment where excellence is expected.",\n                "length": "98",\n                "author": "Steve Jobs",\n                "tags": [\n                    "environment",\n                    "excellence",\n                    "people",\n                    "quality"\n                ],\n                "id": "rlqbJLNmDMPT_qkCpDBjEgeF"\n            },\n            {\n                "quote": "If you live each day as it was your last, someday you\'ll most certainly be right",\n                "length": "80",\n                "author": "Steve Jobs",\n                "tags": [\n                    "death",\n                    "rip",\n                    "steve",\n                    "tso-life"\n                ],\n                "id": "sBse0_uUemQD2l_qdL9BJgeF"\n            },\n            {\n                "quote": "Death is the destination we all share, no one has ever escaped it. And that is as it should be because death is very likely the single best invention of life.",\n                "length": "158",\n                "author": "Steve Jobs",\n                "tags": [\n                    "death",\n                    "destination",\n                    "invention",\n                    "life-and-death",\n                    "tso-life"\n                ],\n                "id": "LvjYLbdYzBOAqPPKfohvmQeF"\n            },\n            {\n                "quote": "Why join the navy if you can be a pirate?",\n                "length": "41",\n                "author": "Steve Jobs",\n                "tags": [\n                    "career"\n                ],\n                "id": "S6xVf_Nluid5r_0iO73ArQeF"\n            },\n            {\n                "quote": "One more thing...",\n                "length": "17",\n                "author": "Steve Jobs",\n                "tags": [\n                    "inspiration"\n                ],\n                "id": "X2QetehlwForyBZ5Nbp2YQeF"\n            }\n        ]\n    },\n    "copyright": {\n        "year": "2016-18",\n        "url": "http://theysaidso.com"\n    }\n}',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/add',
    describeRoute({
      description: 'Add a quote to a given Qshow.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "Quote added"\n  }\n}',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, quoteid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/remove',
    describeRoute({
      description: 'Remove a quote to a given Qshow.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "content": {\n    "Quote removed from Qshow"\n  }\n}',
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
                    '{\n    "error": {\n        "code": 404,\n        "message": "Not Found: Qshow not found"\n    }\n}                      ',
                },
              },
            },
          },
          description: '404  response',
        },
      },
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
      tags: ['Qshow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, quoteid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
