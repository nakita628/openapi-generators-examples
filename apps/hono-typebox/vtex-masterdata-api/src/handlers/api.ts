import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DeletescorebyfieldRequestSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Array(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', Type.Array(PutscoresRequestSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        'field-name': Type.Optional(Type.String({ default: '{{field-name}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', PutscorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        'field-name': Type.Optional(Type.String({ default: '{{field-name}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    tbValidator('json', DeletescorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        versionId: Type.Optional(Type.String({ default: '{{versionId}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        versionId: Type.Optional(Type.String({ default: '{{versionId}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        field: Type.Optional(Type.String({ default: '{{field}}' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ file: Type.Array(Type.String({ description: 'File to be uploaded' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    tbValidator(
      'param',
      Type.Object({
        acronym: Type.Optional(Type.String({ default: '{{acronym}}' })),
        id: Type.Optional(Type.String({ default: '{{id}}' })),
        field: Type.Optional(Type.String({ default: '{{field}}' })),
        'file-name': Type.Optional(Type.String({ default: '{{file-name}}' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    tbValidator(
      'param',
      Type.Object({ acronym: Type.Optional(Type.String({ default: '{{acronym}}' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        _fields: Type.Optional(Type.String({ default: 'email,firstName,document' })),
        _where: Type.Optional(Type.String({ default: 'firstName is not null' })),
        _schema: Type.Optional(Type.String({ default: '{{schema}}' })),
        _keyword: Type.Optional(Type.String({ default: 'String to search' })),
        _sort: Type.Optional(Type.String({ default: 'firstName ASC' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/vnd.vtex.ds.v10+json' })),
        'rest-range': Type.Optional(Type.String({ default: 'resources=0-10' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
