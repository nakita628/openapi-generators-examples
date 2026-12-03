import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RealmRepresentationSchema } from '../components'

export const rootHandler = new Hono()
  .get('/', (c) => { throw new Error('Not implemented') })
  .post('/', tbValidator('json', RealmRepresentationSchema), (c) => { throw new Error('Not implemented') })
