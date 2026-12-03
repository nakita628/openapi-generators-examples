import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post('/Repositories', sValidator('json', v.array(RepositoryInfoSchema)), (c) => { throw new Error('Not implemented') })
