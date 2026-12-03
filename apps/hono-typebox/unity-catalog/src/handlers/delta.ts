import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeltaCommitSchema, DeltaGetCommitsSchema } from '../components'

export const deltaHandler = new Hono()
  .get('/delta/preview/commits', tbValidator('json', DeltaGetCommitsSchema), (c) => { throw new Error('Not implemented') })
  .post('/delta/preview/commits', tbValidator('json', DeltaCommitSchema), (c) => { throw new Error('Not implemented') })
