import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GenerateOptionsSchema } from '../components'

export const generateHandler = new Hono()
  .post(
    '/generate/upload',
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    tbValidator(
      'form',
      Type.Intersect([GenerateOptionsSchema, Type.Object({ file: Type.Optional(Type.String()) })]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/url',
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([GenerateOptionsSchema, Type.Object({ url: Type.Optional(Type.String()) })]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/user',
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        GenerateOptionsSchema,
        Type.Object({ uuid: Type.Optional(Type.String({ minLength: 32, maxLength: 36 })) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
