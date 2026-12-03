import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Intersect([
          Type.Object({
            type: Type.Optional(
              Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                description: 'String specifying domain type',
                examples: ['allow'],
              }),
            ),
          }),
          Type.Object({
            kind: Type.Optional(
              Type.Union([Type.Literal('exact'), Type.Literal('regex')], {
                description: 'String specifying domain kind',
                examples: ['exact'],
              }),
            ),
          }),
          Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
          Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
          Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:type/:kind/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    tbValidator(
      'param',
      Type.Object({ kind: Type.Union([Type.Literal('exact'), Type.Literal('regex')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    tbValidator(
      'param',
      Type.Object({ kind: Type.Union([Type.Literal('exact'), Type.Literal('regex')]) }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          domain: Type.Optional(
            Type.Union([
              Type.String({ description: 'Domain', examples: ['testdomain.com'] }),
              Type.Array(Type.String(), {
                description: 'array of domains',
                examples: [['testdomain.com', 'otherdomain.de']],
              }),
            ]),
          ),
        }),
        Type.Object({
          comment: Type.Optional(
            Type.Union([
              Type.String({
                description: 'User-provided free-text comment for this domain',
                examples: ['Some comment describing this domain'],
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
        Type.Object({
          groups: Type.Optional(Type.Array(Type.Integer(), { description: 'Array of group IDs' })),
        }),
        Type.Object({
          enabled: Type.Optional(Type.Boolean({ description: 'Status of domain', default: true })),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    tbValidator(
      'param',
      Type.Object({ type: Type.Union([Type.Literal('allow'), Type.Literal('deny')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', (c) => { throw new Error('Not implemented') })
