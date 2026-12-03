import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PetSchema, PetsSchema } from '../components'

export const requestBodyPrimitiveExampleHandler = new Hono()
  .put('/requestBody-primitive-example', tbValidator('json', PetsSchema), (c) => { throw new Error('Not implemented') })
  .post('/requestBody-primitive-example', tbValidator('json', Type.String()), (c) => { throw new Error('Not implemented') })
  .patch('/requestBody-primitive-example', tbValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
