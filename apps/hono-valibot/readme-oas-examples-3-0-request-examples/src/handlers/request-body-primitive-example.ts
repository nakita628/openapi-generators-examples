import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PetSchema, PetsSchema } from '../components'

export const requestBodyPrimitiveExampleHandler = new Hono()
  .put('/requestBody-primitive-example', sValidator('json', PetsSchema), (c) => { throw new Error('Not implemented') })
  .post('/requestBody-primitive-example', sValidator('json', v.string()), (c) => { throw new Error('Not implemented') })
  .patch('/requestBody-primitive-example', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
