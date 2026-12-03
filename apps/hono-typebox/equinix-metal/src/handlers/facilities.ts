import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  tbValidator(
    'query',
    Type.Object({
      include: Type.Optional(Type.Array(FindFacilitiesIncludeParameterInnerSchema)),
      exclude: Type.Optional(
        Type.Array(FindFacilitiesIncludeParameterInnerSchema, { default: ['address'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
