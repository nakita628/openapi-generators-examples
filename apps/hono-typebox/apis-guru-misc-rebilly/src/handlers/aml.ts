import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  tbValidator(
    'query',
    Type.Object({
      firstName: Type.String(),
      lastName: Type.String(),
      dob: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
  (c) => { throw new Error('Not implemented') },
)
