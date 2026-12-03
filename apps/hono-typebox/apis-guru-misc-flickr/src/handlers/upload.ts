import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uploadHandler = new Hono().post(
  '/upload',
  tbValidator(
    'form',
    Type.Object({
      api_key: Type.String(),
      content_type: Type.Optional(
        Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('3')]),
      ),
      description: Type.Optional(Type.String()),
      hidden: Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
      is_family: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      is_friend: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      is_public: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
      photo: Type.String(),
      safety_level: Type.Optional(
        Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('3')]),
      ),
      tags: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
