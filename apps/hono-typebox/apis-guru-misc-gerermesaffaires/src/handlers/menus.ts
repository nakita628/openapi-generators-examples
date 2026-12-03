import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const menusHandler = new Hono()
  .get('/menus', (c) => { throw new Error('Not implemented') })
  .post(
    '/menus/:menuId/documents',
    tbValidator('param', Type.Object({ menuId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Object({
          Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
        }),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.String(),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
