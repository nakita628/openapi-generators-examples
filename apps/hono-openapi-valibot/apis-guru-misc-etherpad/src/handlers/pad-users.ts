import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const padUsersHandler = new Hono()
  .get(
    '/padUsers',
    describeRoute({
      operationId: 'padUsersUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(
                      v.object({
                        padUsers: v.array(
                          v.partial(
                            v.object({
                              colorId: v.string(),
                              id: v.string(),
                              name: v.string(),
                              timestamp: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        ),
                      }),
                    ),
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
      summary: 'returns the list of users that are currently editing this pad',
      tags: ['pad'],
    }),
    validator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/padUsers',
    describeRoute({
      operationId: 'padUsersUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(
                      v.object({
                        padUsers: v.array(
                          v.partial(
                            v.object({
                              colorId: v.string(),
                              id: v.string(),
                              name: v.string(),
                              timestamp: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        ),
                      }),
                    ),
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
      summary: 'returns the list of users that are currently editing this pad',
      tags: ['pad'],
    }),
    validator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
