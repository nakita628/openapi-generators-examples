import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    tbValidator(
      'query',
      Type.Object({
        rules: Type.Optional(Type.Array(Type.Any())),
        directives: Type.Optional(Type.Array(Type.Any())),
        techniques: Type.Optional(Type.Array(Type.Any())),
        groups: Type.Optional(Type.Array(Type.Any())),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all (default)'),
              Type.Literal('none'),
              Type.Literal('directives'),
              Type.Literal('techniques'),
              Type.Literal('groups'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/import',
    tbValidator(
      'form',
      Type.Object({
        archive: Type.Optional(
          Type.String({
            description:
              'The ZIP archive file containing policies in a conventional layout and serialization format',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
