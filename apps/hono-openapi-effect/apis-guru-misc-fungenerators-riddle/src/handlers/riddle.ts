import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const riddleHandler = new Hono()
  .get(
    '/riddle',
    describeRoute({
      description:
        'Get a Riddle entry for a given id. Retrieves a riddle question and answer based on the id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n    {\n      "id": "1g58pgg30eUKunTSqJNLgAeF",\n      "riddle": "Why should you always carry a watch when crossing a desert?",\n      "answers": [\n        "It has a spring in it"\n      ],\n      "category": "",\n      "category_name": ""\n    }\n  ]\n}',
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
      tags: ['Private Riddles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/riddle',
    describeRoute({
      description: 'Create a random Riddle entry.',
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
      tags: ['Private Riddles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    describeRoute({
      description:
        "Create a random Riddle entry. Same as 'PUT' but can be used when some of the client libraries don't support 'PUT'.",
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
      tags: ['Private Riddles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/riddle',
    describeRoute({
      description: 'Create a random Riddle entry.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": {\n        "mesg": "Riddle 62D6iKM9GSlJxK5nrMf9XwrE is deleted"\n    }\n}',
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
      tags: ['Private Riddles'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/random',
    describeRoute({
      description: 'Get a random riddle for a given category(optional)',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n    {\n      "id": "1g58pgg30eUKunTSqJNLgAeF",\n      "riddle": "Why should you always carry a watch when crossing a desert?",\n      "answers": [\n        "It has a spring in it"\n      ],\n      "category": "",\n      "category_name": ""\n    }\n  ]\n}',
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
      tags: ['Random Riddle'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/search',
    describeRoute({
      description:
        'Search for random riddle which has the text in the query, for a given category(optional).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n    {\n      "id": "1g58pgg30eUKunTSqJNLgAeF",\n      "riddle": "Why should you always carry a watch when crossing a desert?",\n      "answers": [\n        "It has a spring in it"\n      ],\n      "category": "",\n      "category_name": ""\n    }\n  ]\n}',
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
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                                   ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Random Riddle'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
