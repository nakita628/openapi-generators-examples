import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  dateTime: z.iso.datetime({ offset: true }).exactOptional(),
                  offsetAfter: OffsetSchema.exactOptional(),
                  offsetBefore: OffsetSchema.exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything',
    describeRoute({
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(SalesLineSchema)) } },
        },
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SalesLineSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        content: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                stock: z
                  .object({
                    test_param: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(SalesLineSchema),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('json', z.object({ circular: OffsetSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
