import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeltaCommitSchema, DeltaGetCommitsSchema } from '../components'

export const deltaHandler = new Hono()
  .get('/delta/preview/commits', sValidator('json', DeltaGetCommitsSchema), (c) => { throw new Error('Not implemented') })
  .post('/delta/preview/commits', sValidator('json', DeltaCommitSchema), (c) => { throw new Error('Not implemented') })
