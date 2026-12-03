import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post('/Repositories', sValidator('json', type(RepositoryInfoSchema).array()), (c) => { throw new Error('Not implemented') })
