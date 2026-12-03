import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cookiesHandler = new Hono().get(
  '/cookies',
  describeRoute({
    operationId: 'cookies_standard',
    summary: 'Standard (no style)',
    description:
      'Support and handling of cookie parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
    tags: ['Cookie'],
  }),
  validator(
    'cookie',
    v.partial(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
