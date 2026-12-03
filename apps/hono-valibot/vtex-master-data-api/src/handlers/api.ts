import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    sValidator(
      'query',
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          _where: v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
          _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          _where: v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
          _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
    ),
    sValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
    ),
    sValidator(
      'json',
      v.optional(
        v.string(),
        '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        load: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(v.string(), 'id,dataEntityId,isNewsletterOptIn,createdBy'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        versionId: v.optional(v.string(), '123456789abc'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        ),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator('json', PutindicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
      }),
    ),
    sValidator('json', SaveschemabynameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    sValidator(
      'param',
      v.object({
        dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
        schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        _token: v.optional(v.string(), '{tokenValueExample}'),
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'rest-range': v.pipe(v.string(), v.metadata({ examples: ['resources=0-10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    sValidator(
      'param',
      v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
        ),
        _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
        _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'rest-range': v.pipe(v.string(), v.metadata({ examples: ['resources=0-10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
