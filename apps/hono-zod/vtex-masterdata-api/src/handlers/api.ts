import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.array(z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', z.array(PutscoresRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        'field-name': z.string().default('{{field-name}}'),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', PutscorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        'field-name': z.string().default('{{field-name}}'),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
    ),
    sValidator('json', DeletescorebyfieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    sValidator(
      'param',
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        versionId: z.string().default('{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        versionId: z.string().default('{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        field: z.string().default('{{field}}'),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file().meta({ description: 'File to be uploaded' })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    sValidator(
      'param',
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        field: z.string().default('{{field}}'),
        'file-name': z.string().default('{{file-name}}'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    sValidator('param', z.object({ acronym: z.string().default('{{acronym}}') })),
    sValidator(
      'query',
      z.object({
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z.string().default('firstName is not null').exactOptional(),
        _schema: z.string().default('{{schema}}').exactOptional(),
        _keyword: z.string().default('String to search').exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/vnd.vtex.ds.v10+json'),
        'rest-range': z.string().default('resources=0-10'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
