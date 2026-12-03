import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  describeRoute({
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    responses: { '200': { content: { 'application/json': { schema: {} } }, description: 'OK' } },
    summary: 'Update Order Configuration',
    tags: ['Session Management'],
  }),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  validator(
    'json',
    type({
      public: type({
        customSessionKeys: type({
          value: type('string').describe('Order Configuration criteria'),
        }).describe('Contains every schema criteria. This is a serialized JSON object'),
      }).describe('Object to register session criteria'),
    }).describe(''),
  ),
  (c) => { throw new Error('Not implemented') },
)
