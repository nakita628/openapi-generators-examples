import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  tbValidator(
    'json',
    Type.Object({
      features: Type.Optional(Type.Array(FeatureSchema)),
      name: Type.Optional(Type.String({ default: 'Clutter' })),
      type: Type.Optional(Type.String({ default: 'FeatureCollection' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
