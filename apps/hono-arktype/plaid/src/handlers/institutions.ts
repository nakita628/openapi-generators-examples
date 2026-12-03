import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  InstitutionsGetRequestSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsGetByIdRequestSchema,
} from '../components'

export const institutionsHandler = new Hono()
  .post('/institutions/get', sValidator('json', InstitutionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/institutions/search', sValidator('json', InstitutionsSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/institutions/get_by_id', sValidator('json', InstitutionsGetByIdRequestSchema), (c) => { throw new Error('Not implemented') })
