import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({ file: Type.Optional(Type.String({ description: 'ID of file to delete.' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
