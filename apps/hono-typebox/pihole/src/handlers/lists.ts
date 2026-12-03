import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listsHandler = new Hono()
  .get('/lists/:list', tbValidator('param', Type.Object({ list: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lists/:list',
    tbValidator(
      'json',
      Type.Intersect([
        Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('block')], {
              description: 'Type of list',
              examples: ['block'],
            }),
          ),
        }),
        Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
        Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lists/:list', (c) => { throw new Error('Not implemented') })
  .get(
    '/lists',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('allow'), Type.Literal('block')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    tbValidator(
      'query',
      Type.Object({ type: Type.Union([Type.Literal('allow'), Type.Literal('block')]) }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          address: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Address of the list',
                examples: ['https://hosts-file.net/ad_servers.txt'],
              }),
              Type.Array(Type.String(), {
                description: 'array of list addresses',
                examples: [['https://hosts-file.net/ad_servers.txt']],
              }),
            ]),
          ),
        }),
        Type.Object({
          comment: Type.Optional(
            Type.Union([
              Type.String({
                description: 'User-provided free-text comment for this list',
                examples: ['Some comment for this list'],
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
        Type.Object({
          enabled: Type.Optional(
            Type.Boolean({ description: 'Status of domain', examples: [true], default: true }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
