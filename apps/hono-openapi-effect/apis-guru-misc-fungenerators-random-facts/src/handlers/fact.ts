import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const factHandler = new Hono()
  .get(
    '/fact',
    describeRoute({
      description: 'Get a Fact belonging to the id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success":{"total":1},\n  "contents":{\n    "fact":"There are more than 1,100 known tributaries flowing into the Amazon River. Tributaries are sources of water such as a small river, stream  or other water flow that reaches the river.",\n    "id":"LCN5KlSn6BMpcm3ruXhfGweF",\n    "category":null,\n    "subcategory":null\n    \n  }\n\n  \n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Random Facts', 'Private Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fact',
    describeRoute({
      description: 'Add a Fact entry to the database (private collection).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "id": "62D6iKM9GSlJxK5nrMf9XwrE"\n    }\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Private Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fact: Schema.String,
          category: Schema.String,
          subcategory: Schema.String,
          tags: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fact',
    describeRoute({
      description: 'Delete a Fact entry identified by the id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "mesg": "Fact 62D6iKM9GSlJxK5nrMf9XwrE is deleted"\n    }\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Private Facts'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/categories',
    describeRoute({
      description: 'Get a random Fact.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": [\n        {\n            "id": "VO_foToeaTPvaDn_utYcOweF",\n            "question": "What is the unit of currency in the United States of America",\n            "category": "usa",\n            "category_name": "USA",\n            "answer": [\n                "Dollar"\n            ]\n        }\n    ]\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Random Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
  .get(
    '/fact/fod',
    describeRoute({
      description: 'Get fact of the day for the given category.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "facts": [\n      {\n        "description": "Science Fact of the day",\n        "language": "en",\n        "background": "",\n        "category": "Science",\n        "date": "2019-10-09",\n        "fact": "In 1932 it was discovered that astronomical objects emit radio waves, and a system has been developed that makes it possible to create pictures from the radio waves. Astronomers use radio telescopes to study the radio waves being emitted from planets, dust, stars, gas clouds, comets, and other galaxies.",\n        "subcategory": "Radio Waves"\n      }\n    ],\n    "copyright": "2019-22 https://fungenerators.com"\n  }\n}',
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
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                                        ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Fact of the day'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/fod/categories',
    describeRoute({
      description: 'Get the list of supported fact of the day categories.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 2\n  },\n  "contents": {\n    "categories": [\n      {\n        "name": "random",\n        "description": "Random Fact of the day",\n        "language": "en",\n        "background": ""\n      },\n      {\n        "name": "science",\n        "description": "Science Fact of the day",\n        "language": "en",\n        "background": ""\n      }\n    ],\n    "copyright": "2019-22 https://fungenerators.com"\n  }\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Fact of the day'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/numbers',
    describeRoute({
      description: 'Get a random fact about a number',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "copyright": "2019-22 https://fungenerators.com",\n  "contents": {\n    "number": 11,\n    "fact": "11 is the largest known multiplicative persistence."\n  }\n}',
                },
              },
            },
          },
          description: '200 Success response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                                        ',
                },
              },
            },
          },
          description: '401 Unauthorized response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Number Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/born',
    describeRoute({
      description:
        'Returns a random ( famous/ relatively famous ) person born on a given day and month',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n    {\n      "name": "Edward R. Bradley",\n      "occupation": "American businessman and horse owner (1st to own 4 Kentucky Derby winners)",\n      "notable": null,\n      "born": "1859-12-12",\n      "died": "1946-08-15"\n    }\n  ]\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['On this day'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    describeRoute({
      description:
        'Returns a random ( famous/ relatively famous ) person died on a given day and month',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n    {\n      "name": "Edward R. Bradley",\n      "occupation": "American businessman and horse owner (1st to own 4 Kentucky Derby winners)",\n      "notable": null,\n      "born": "1859-12-12",\n      "died": "1946-08-15"\n    }\n  ]\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['On this day'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    describeRoute({
      description:
        'Returns a random ( famous/ relatively famous ) historic event on a given day and month',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "id": "KVlPpVL119DtLFtphgOxqQeF",\n    "day": "26",\n    "month": "8",\n    "year": "1883",\n    "date": "1883-8-26",\n    "event_type": "event",\n    "event": "The Indonesian island of Krakatoa erupts in the largest explosion recorded in history, heard 2,200 miles away in Madagascar. The resulting destruction sends volcanic ash up 50 miles into the atmosphere and kills almost 36,000 people–both on the island itself and from the resulting 131-foot tidal waves that obliterate 163 villages on the shores of nearby Java and Sumatra."\n  }\n}',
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
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['On this day'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    describeRoute({
      description: 'Get a random Fact for a given category(optional) and subcategory(optional).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success":{"total":1},\n  "contents":{\n    "fact":"There are more than 1,100 known tributaries flowing into the Amazon River. Tributaries are sources of water such as a small river, stream  or other water flow that reaches the river.",\n    "id":"LCN5KlSn6BMpcm3ruXhfGweF",\n    "category":null,\n    "subcategory":null\n    \n  }\n\n  \n}',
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
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                    ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Random Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          subcategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    describeRoute({
      description:
        'Search for random Fact which has the text in the query, for a given category(optional) and subcategory(optional).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success":{"total":1},\n  "contents":{\n    "fact":"There are more than 1,100 known tributaries flowing into the Amazon River. Tributaries are sources of water such as a small river, stream  or other water flow that reaches the river.",\n    "id":"LCN5KlSn6BMpcm3ruXhfGweF",\n    "category": "Rivers",\n    "subcategory": "Amazon River"\n    \n  }\n\n  \n}',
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
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                    ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Random Facts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          subcategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
