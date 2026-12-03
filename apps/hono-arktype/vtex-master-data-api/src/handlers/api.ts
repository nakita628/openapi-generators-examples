import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DocumentRequestSchema,
  PutindicesRequestSchema,
  SaveschemabynameRequestSchema,
  CreateUpdateAddressRequestsSchema,
  CreateUpdateProfileRequestsSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/dataentities/Address/documents',
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator('query', type({ '_schema?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator('query', type({ '_where?': 'string', '_schema?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator('query', type({ '_where?': 'string', '_schema?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    sValidator('param', type({ dataEntityName: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'load?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator('param', type({ dataEntityName: 'string', id: 'string', versionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator('param', type({ dataEntityName: 'string', id: 'string', versionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator('json', PutindicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator('param', type({ dataEntityName: 'string', index_name: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator('param', type({ dataEntityName: 'string', index_name: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator('param', type({ dataEntityName: 'string', schemaName: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator('param', type({ dataEntityName: 'string', schemaName: 'string' })),
    sValidator('json', SaveschemabynameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator('param', type({ dataEntityName: 'string', schemaName: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    sValidator('param', type({ dataEntityName: 'string' })),
    sValidator(
      'query',
      type({
        '_token?': 'string',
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
  .get(
    '/api/dataentities/:dataEntityName/search',
    sValidator('param', type({ dataEntityName: 'string' })),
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
