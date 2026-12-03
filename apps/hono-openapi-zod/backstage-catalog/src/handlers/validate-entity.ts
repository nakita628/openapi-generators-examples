import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  describeRoute({
    operationId: 'ValidateEntity',
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    responses: {
      '200': { description: 'Ok' },
      '400': {
        description: 'Validation errors.',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                errors: z.array(
                  z
                    .looseObject({ name: z.string(), message: z.string() })
                    .refine((val) =>
                      Object.entries(val).every(
                        ([key, value]) =>
                          ['name', 'message'].includes(key) || z.any().safeParse(value).success,
                      ),
                    ),
                ),
              }),
            ),
          },
        },
      },
    },
    security: [{}, { JWT: [] }],
  }),
  validator('json', z.object({ location: z.string(), entity: z.record(z.string(), z.any()) })),
  (c) => { throw new Error('Not implemented') },
)
