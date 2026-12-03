import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
} from '../components'

export const plansHandler = new Hono().get(
  '/plans',
  tbValidator(
    'query',
    Type.Object({
      categories: Type.Optional(Type.Array(FindOrganizationDevicesCategoriesParameterInnerSchema)),
      type: Type.Optional(FindPlansTypeParameterSchema),
      slug: Type.Optional(Type.String({ examples: ['c3.small.x86'] })),
      include: Type.Optional(Type.Array(Type.String())),
      exclude: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
