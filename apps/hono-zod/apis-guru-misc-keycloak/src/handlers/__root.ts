import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RealmRepresentationSchema } from '../components'

export const rootHandler = new Hono()
  .get('/', (c) => { throw new Error('Not implemented') })
  .post('/', sValidator('json', RealmRepresentationSchema), (c) => { throw new Error('Not implemented') })
