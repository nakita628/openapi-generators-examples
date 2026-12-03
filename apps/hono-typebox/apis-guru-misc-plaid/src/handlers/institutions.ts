import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetRequestSchema,
  InstitutionsSearchRequestSchema,
} from '../components'

export const institutionsHandler = new Hono()
  .post('/institutions/get', tbValidator('json', InstitutionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/institutions/get_by_id', tbValidator('json', InstitutionsGetByIdRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/institutions/search', tbValidator('json', InstitutionsSearchRequestSchema), (c) => { throw new Error('Not implemented') })
