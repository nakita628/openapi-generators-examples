import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      file: Type.Optional(Type.String({ description: 'File to delete a comment from.' })),
      id: Type.Optional(Type.String({ description: 'The comment to delete.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
