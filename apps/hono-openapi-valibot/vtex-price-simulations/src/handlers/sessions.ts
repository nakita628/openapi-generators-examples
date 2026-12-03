import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  describeRoute({
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    responses: { '200': { content: { 'application/json': { schema: {} } }, description: 'OK' } },
    summary: 'Update Order Configuration',
    tags: ['Session Management'],
  }),
  validator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  validator(
    'json',
    v.pipe(
      v.object({
        public: v.pipe(
          v.object({
            customSessionKeys: v.pipe(
              v.optional(
                v.object({
                  value: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Order Configuration criteria'),
                  ),
                }),
                { value: '{"state":"ES","orderType":"res"}' },
              ),
              v.description('Contains every schema criteria. This is a serialized JSON object'),
            ),
          }),
          v.description('Object to register session criteria'),
        ),
      }),
      v.description(''),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
