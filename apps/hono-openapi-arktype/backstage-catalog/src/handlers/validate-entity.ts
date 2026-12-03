import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                errors: type(
                  type({ name: 'string', message: 'string' }).narrow((data) =>
                    Object.entries(data).every(
                      ([key, value]) =>
                        ['name', 'message'].includes(key) || type('unknown').allows(value),
                    ),
                  ),
                ).array(),
              }),
            ),
          },
        },
      },
    },
    security: [{}, { JWT: [] }],
  }),
  validator('json', type({ location: 'string', entity: type({ '[string]': 'unknown' }) })),
  (c) => { throw new Error('Not implemented') },
)
