import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsHandler = new Hono()
  .get('/groups/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          name: Type.Optional(
            Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
          ),
        }),
        Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
        Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Group name', examples: ['test_group'] }),
              Type.Array(Type.String(), {
                description: 'array of group names',
                examples: [['test1', 'test2', 'test3']],
              }),
            ]),
          ),
        }),
        Type.Object({
          comment: Type.Optional(
            Type.Union([
              Type.String({
                description: 'User-provided free-text comment for this group',
                examples: ['Some comment for this group'],
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
        Type.Object({
          enabled: Type.Optional(
            Type.Boolean({ description: 'Status of item', examples: [true], default: true }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
