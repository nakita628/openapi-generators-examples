import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const clientsHandler = new Hono()
  .get('/clients/:client', tbValidator('param', Type.Object({ client: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:client',
    tbValidator('param', Type.Object({ client: Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Intersect([
          Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
          Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:client',
    tbValidator('param', Type.Object({ client: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Intersect([
          Type.Object({
            client: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'client IP / MAC / hostname / interface',
                  examples: ['127.0.0.1'],
                }),
                Type.Array(Type.String(), {
                  description: 'array of client IPs / MACs / hostnames / interfaces',
                  examples: [['127.0.0.1', '192.168.2.12']],
                }),
              ]),
            ),
          }),
          Type.Object({
            comment: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'User-provided free-text comment for this client',
                  examples: ['Some comment for this client'],
                  default: null,
                }),
                Type.Null(),
              ]),
            ),
          }),
          Type.Object({
            groups: Type.Optional(
              Type.Array(Type.Integer(), { description: 'Array of group IDs', default: [0] }),
            ),
          }),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
