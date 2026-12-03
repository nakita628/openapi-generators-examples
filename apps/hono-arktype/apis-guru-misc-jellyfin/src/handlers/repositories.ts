import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post(
    '/Repositories',
    sValidator(
      'json',
      type(type(RepositoryInfoSchema).array())
        .or('null')
        .describe('The list of package repositories.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
