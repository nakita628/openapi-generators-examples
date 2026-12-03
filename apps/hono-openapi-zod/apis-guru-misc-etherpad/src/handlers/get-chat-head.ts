import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [0] })
                    .exactOptional(),
                  data: z
                    .object({
                      chatHead: z
                        .object({
                          text: z.string().exactOptional(),
                          time: z.int().exactOptional(),
                          userId: z.string().exactOptional(),
                          userName: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['error message'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [4] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['no or wrong API key'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [2] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['internal error'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [0] })
                    .exactOptional(),
                  data: z
                    .object({
                      chatHead: z
                        .object({
                          text: z.string().exactOptional(),
                          time: z.int().exactOptional(),
                          userId: z.string().exactOptional(),
                          userName: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['error message'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [4] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['no or wrong API key'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .int()
                    .meta({ examples: [2] })
                    .exactOptional(),
                  data: z
                    .object({})
                    .meta({ examples: [null] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['internal error'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator('query', z.object({ padID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
