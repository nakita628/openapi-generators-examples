import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DeletescorebyfieldRequestSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.array(v.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', v.pipe(v.array(PutscoresRequestSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        'field-name': v.optional(v.string(), '{{field-name}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', PutscorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        'field-name': v.optional(v.string(), '{{field-name}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', DeletescorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        field: v.optional(v.string(), '{{field}}'),
      }),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.file(), v.description('File to be uploaded'))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    sValidator(
      'param',
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        field: v.optional(v.string(), '{{field}}'),
        'file-name': v.optional(v.string(), '{{file-name}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    sValidator('param', v.object({ acronym: v.optional(v.string(), '{{acronym}}') })),
    sValidator(
      'query',
      v.object({
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(v.string(), 'firstName is not null'),
        _schema: v.optional(v.string(), '{{schema}}'),
        _keyword: v.optional(v.string(), 'String to search'),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
        'rest-range': v.optional(v.string(), 'resources=0-10'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
