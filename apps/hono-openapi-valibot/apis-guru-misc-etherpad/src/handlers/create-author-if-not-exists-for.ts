import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    describeRoute({
      operationId: 'createAuthorIfNotExistsForUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(v.object({ authorID: v.string() })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['error message'] })),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['no or wrong API key'] })),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['internal error'] })),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      tags: ['author'],
    }),
    validator('query', v.partial(v.object({ authorMapper: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    describeRoute({
      operationId: 'createAuthorIfNotExistsForUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(v.object({ authorID: v.string() })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['error message'] })),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['no or wrong API key'] })),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                    data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['internal error'] })),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      tags: ['author'],
    }),
    validator('query', v.partial(v.object({ authorMapper: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
