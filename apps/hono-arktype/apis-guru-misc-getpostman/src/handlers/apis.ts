import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apisHandler = new Hono()
  .get(
    '/apis',
    sValidator(
      'query',
      type({
        'workspace?': 'string',
        'since?': 'string',
        'until?': 'string',
        'createdBy?': 'string',
        'updatedBy?': 'string',
        'isPublic?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'description?': 'string',
        'sort?': 'string',
        'direction?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    sValidator('query', type({ 'workspace?': 'string' })),
    sValidator(
      'json',
      type({ 'api?': type({ 'description?': 'string', 'name?': 'string', 'summary?': 'string' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apis/:apiId', sValidator('param', type({ apiId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apis/:apiId',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('json', type({ 'api?': type({ 'description?': 'string', 'name?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apis/:apiId', sValidator('param', type({ apiId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/apis/:apiId/versions', sValidator('param', type({ apiId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/:apiId/versions',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'json',
      type({
        'version?': type({
          'name?': 'string',
          'source?': type({
            'id?': 'string',
            'relations?': type({
              'documentation?': 'boolean',
              'mock?': 'boolean',
              'monitor?': 'boolean',
            }),
            'schema?': 'boolean',
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    sValidator('json', type({ 'version?': type({ 'name?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    sValidator(
      'json',
      type({
        'contracttest?': 'string[]',
        'documentation?': 'string[]',
        'mock?': 'string[]',
        'testsuite?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    sValidator(
      'json',
      type({ 'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })),
    sValidator(
      'json',
      type({ 'schema?': type({ 'language?': 'string', 'schema?': 'string', 'type?': 'string' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string', schemaId: 'string' })),
    sValidator('query', type({ 'workspace?': 'string' })),
    sValidator(
      'json',
      type({ 'name?': 'string', 'relations?': type(type({ 'type?': 'string' })).array() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    sValidator('param', type({ apiId: 'string', apiVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    sValidator(
      'param',
      type({ apiId: 'string', apiVersionId: 'string', entityType: 'string', entityId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
