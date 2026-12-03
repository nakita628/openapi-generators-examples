import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get('/Repositories', (c) => { throw new Error('Not implemented') })
  .post(
    '/Repositories',
    tbValidator(
      'json',
      Type.Union([
        Type.Array(RepositoryInfoSchema, { description: 'The list of package repositories.' }),
        Type.Null(),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
