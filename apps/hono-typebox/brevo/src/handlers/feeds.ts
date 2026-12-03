import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        authType: Type.Optional(
          Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Name of the feed', examples: ['Product Catalog Feed'] }),
        url: Type.String({
          description: 'URL of the external data source',
          examples: ['https://api.example.com/products'],
        }),
        authType: Type.Optional(
          Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')], {
            description: 'Authentication type for accessing the feed',
            examples: ['token'],
            default: 'noAuth',
          }),
        ),
        username: Type.Optional(
          Type.String({
            description: "Username for basic authentication (required if authType is 'basic')",
            examples: ['api_user'],
          }),
        ),
        password: Type.Optional(
          Type.String({
            description: "Password for basic authentication (required if authType is 'basic')",
            examples: ['secure_pass123'],
          }),
        ),
        token: Type.Optional(
          Type.String({
            description: "Token for token-based authentication (required if authType is 'token')",
            examples: ['token_abc123'],
          }),
        ),
        maxRetries: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 5,
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
            default: 5,
          }),
        ),
        cache: Type.Optional(
          Type.Boolean({
            description: 'Whether to cache the feed response',
            examples: [true],
            default: true,
          }),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.String({ description: 'Header name', examples: ['Authorization'] }),
              value: Type.String({ description: 'Header value', examples: ['Bearer xyz789'] }),
            }),
            { description: 'Custom HTTP headers for the feed request' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:uuid', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/feeds/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the feed', examples: ['Updated Product Catalog'] }),
        ),
        url: Type.Optional(
          Type.String({
            description: 'URL of the external data source',
            examples: ['https://api.newstore.com/products/v2'],
          }),
        ),
        authType: Type.Optional(
          Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')], {
            description: 'Authentication type for accessing the feed',
            examples: ['token'],
          }),
        ),
        username: Type.Optional(
          Type.String({ description: 'Username for basic authentication', examples: ['apiuser'] }),
        ),
        password: Type.Optional(
          Type.String({
            description: 'Password for basic authentication',
            examples: ['newsecurepass456'],
          }),
        ),
        token: Type.Optional(
          Type.String({
            description: 'Token for token-based authentication',
            examples: ['newabc123token789'],
          }),
        ),
        headers: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.String({ description: 'Header name', examples: ['X-API-Version'] }),
              value: Type.String({ description: 'Header value', examples: ['v2'] }),
            }),
            { description: 'Custom HTTP headers for the feed request' },
          ),
        ),
        maxRetries: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 5,
            description: 'Maximum number of retry attempts for failed requests',
            examples: [3],
          }),
        ),
        cache: Type.Optional(
          Type.Boolean({ description: 'Whether to cache the feed response', examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/feeds/:uuid', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
