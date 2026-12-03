import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        authType: z.enum(['basic', 'token', 'noAuth']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .default('noAuth')
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: "Username for basic authentication (required if authType is 'basic')",
            examples: ['api_user'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: "Password for basic authentication (required if authType is 'basic')",
            examples: ['secure_pass123'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: "Token for token-based authentication (required if authType is 'token')",
            examples: ['token_abc123'],
          })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .default(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['Authorization'] }),
              value: z.string().meta({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:uuid', sValidator('param', z.object({ uuid: z.uuidv4() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/feeds/:uuid',
    sValidator('param', z.object({ uuid: z.uuidv4() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the feed', examples: ['Updated Product Catalog'] })
          .exactOptional(),
        url: z
          .url()
          .meta({
            description: 'URL of the external data source',
            examples: ['https://api.newstore.com/products/v2'],
          })
          .exactOptional(),
        authType: z
          .enum(['basic', 'token', 'noAuth'])
          .meta({ description: 'Authentication type for accessing the feed', examples: ['token'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Username for basic authentication', examples: ['apiuser'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: 'Password for basic authentication',
            examples: ['newsecurepass456'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'Token for token-based authentication',
            examples: ['newabc123token789'],
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name', examples: ['X-API-Version'] }),
              value: z.string().meta({ description: 'Header value', examples: ['v2'] }),
            }),
          )
          .meta({ description: 'Custom HTTP headers for the feed request' })
          .exactOptional(),
        maxRetries: z
          .int()
          .min(1)
          .max(5)
          .meta({
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          })
          .exactOptional(),
        cache: z
          .boolean()
          .meta({ description: 'Whether to cache the feed response', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/feeds/:uuid', sValidator('param', z.object({ uuid: z.uuidv4() })), (c) => { throw new Error('Not implemented') })
