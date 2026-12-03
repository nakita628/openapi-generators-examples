import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post(
    '/Repositories',
    sValidator(
      'json',
      v.pipe(
        v.nullable(v.array(RepositoryInfoSchema)),
        v.description('The list of package repositories.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
