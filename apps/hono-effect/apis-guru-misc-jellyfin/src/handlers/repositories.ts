import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post(
    '/Repositories',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.NullOr(Schema.Array(RepositoryInfoSchema)).annotate({
          description: 'The list of package repositories.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
