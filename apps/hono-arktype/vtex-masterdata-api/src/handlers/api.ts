import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DeletescorebyfieldRequestSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    sValidator('param', type({ acronym: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    sValidator('param', type({ acronym: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    sValidator('param', type({ acronym: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    sValidator('param', type({ acronym: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type('unknown[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type(PutscoresRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator('param', type({ acronym: 'string', id: 'string', 'field-name': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', PutscorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator('param', type({ acronym: 'string', id: 'string', 'field-name': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', DeletescorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    sValidator('param', type({ acronym: 'string', id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator('param', type({ acronym: 'string', id: 'string', versionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator('param', type({ acronym: 'string', id: 'string', versionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    sValidator('param', type({ acronym: 'string', id: 'string', field: 'string' })),
    sValidator(
      'form',
      type({
        file: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('File to be uploaded')).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    sValidator(
      'param',
      type({ acronym: 'string', id: 'string', field: 'string', 'file-name': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    sValidator('param', type({ acronym: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    sValidator('param', type({ acronym: 'string' })),
    sValidator(
      'query',
      type({
        '_fields?': 'string',
        '_where?': 'string',
        '_schema?': 'string',
        '_keyword?': 'string',
        '_sort?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({ 'content-type': 'string', accept: 'string', 'rest-range': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
