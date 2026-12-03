import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const uuidHandler = new Hono()
  .get(
    '/uuid',
    describeRoute({
      description: 'Generate a random UUID (v4).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 4\n  },\n  "contents": {\n    "uuid": [\n      {\n        "uuid": "b201b88e-b0d2-4e82-9ea8-d2d1e25b3bd0",\n        "version": 4\n      },\n      {\n        "uuid": "75becbbb-ae68-4e1a-95b1-c2dfc7a5891a",\n        "version": 4\n      },\n      {\n        "uuid": "3cffa9ad-00a9-4d7a-87f3-85626808444f",\n        "version": 4\n      },\n      {\n        "uuid": "d2c477c2-a2e3-463a-a3c5-0f131c9826c2",\n        "version": 4\n      }\n    ],\n    "copyright": {\n        "year": "2020",\n        "url": "  https://fungenerators.com/random/uuid"\n    }\n  }\n}',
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
      tags: ['UUID Generation'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uuid',
    describeRoute({
      description: 'Parse a UUID string and return its version and check whether it is valid.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": {\n    "uuid": [\n      {\n        "is_valid": true,\n        "uuid": "14cdb9b4-de01-3faa-aff5-65bc2f771745",\n        "version": 3\n      }\n    ],\n    "copyright": {\n      "year": "2020",\n      "url": "  https://fungenerators.com/random/uuid"\n    }\n  }\n}',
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
      tags: ['UUID Parsing'],
    }),
    validator('query', v.object({ uuidstr: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uuid/version/:version',
    describeRoute({
      description: 'Generate a random UUID (v4).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 4\n  },\n  "contents": {\n    "uuid": [\n      {\n        "uuid": "b201b88e-b0d2-4e82-9ea8-d2d1e25b3bd0",\n        "version": 4\n      },\n      {\n        "uuid": "75becbbb-ae68-4e1a-95b1-c2dfc7a5891a",\n        "version": 4\n      },\n      {\n        "uuid": "3cffa9ad-00a9-4d7a-87f3-85626808444f",\n        "version": 4\n      },\n      {\n        "uuid": "d2c477c2-a2e3-463a-a3c5-0f131c9826c2",\n        "version": 4\n      }\n    ],\n    "copyright": {\n        "year": "2020",\n        "url": "  https://fungenerators.com/random/uuid"\n    }\n  }\n}',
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
      tags: ['UUID Generation'],
    }),
    validator(
      'param',
      v.object({
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.string(),
          text: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
