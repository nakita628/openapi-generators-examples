import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const listAllPadsHandler = new Hono()
  .get(
    '/listAllPads',
    describeRoute({
      operationId: 'listAllPadsUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(v.object({ padIDs: v.array(v.string()) })),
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
      summary: 'list all the pads',
      tags: ['pad'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listAllPads',
    describeRoute({
      operationId: 'listAllPadsUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                    data: v.partial(v.object({ padIDs: v.array(v.string()) })),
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
      summary: 'list all the pads',
      tags: ['pad'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
