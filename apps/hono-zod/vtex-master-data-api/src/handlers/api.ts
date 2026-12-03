import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'query',
      z.object({
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().meta({ examples: ['application/json'] }) })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().meta({ examples: ['application/json'] }) })),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().meta({ examples: ['application/json'] }) })),
    sValidator(
      'json',
      z
        .string()
        .default(
          '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        load: z.stringbool().default(true).exactOptional(),
        fields: z.string().default('id,dataEntityId,isNewsletterOptIn,createdBy').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: z.string().default('123456789abc'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: z.string().default('{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator('json', PutindicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        index_name: z.string().meta({ examples: ['{{index_name}}'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        index_name: z.string().meta({ examples: ['{{index_name}}'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
      }),
    ),
    sValidator('json', SaveschemabynameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      z.object({
        dataEntityName: z.string().meta({ examples: ['Client'] }),
        schemaName: z.string().meta({ examples: ['{{schema}}'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'query',
      z.object({
        _token: z.string().default('{tokenValueExample}').exactOptional(),
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        _keyword: z
          .string()
          .meta({ examples: ['String to search'] })
          .exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'rest-range': z.string().meta({ examples: ['resources=0-10'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    sValidator('param', z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) })),
    sValidator(
      'query',
      z.object({
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z
          .string()
          .meta({ examples: ['firstName is not null.'] })
          .exactOptional(),
        _schema: z
          .string()
          .meta({ examples: ['schema'] })
          .exactOptional(),
        _keyword: z
          .string()
          .meta({ examples: ['String to search'] })
          .exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'rest-range': z.string().meta({ examples: ['resources=0-10'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
