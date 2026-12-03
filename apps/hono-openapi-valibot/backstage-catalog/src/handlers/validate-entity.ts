import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                errors: v.array(
                  v.pipe(
                    v.looseObject({ name: v.string(), message: v.string() }),
                    v.check((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['name', 'message'].includes(key) || v.safeParse(v.any(), value).success,
                      ),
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
  validator('json', v.object({ location: v.string(), entity: v.record(v.string(), v.any()) })),
  (c) => { throw new Error('Not implemented') },
)
