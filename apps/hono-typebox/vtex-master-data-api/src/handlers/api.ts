import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', CreateUpdateAddressRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', CreateUpdateProfileRequestsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'query',
      Type.Object({ _schema: Type.Optional(Type.String({ examples: ['schema'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        _where: Type.Optional(Type.String({ examples: ['firstName is not null.'] })),
        _schema: Type.Optional(Type.String({ examples: ['schema'] })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String({ examples: ['application/json'] }) })),
    tbValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        _where: Type.Optional(Type.String({ examples: ['firstName is not null.'] })),
        _schema: Type.Optional(Type.String({ examples: ['schema'] })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String({ examples: ['application/json'] }) })),
    tbValidator('json', DocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String({ examples: ['application/json'] }) })),
    tbValidator(
      'json',
      Type.Optional(
        Type.String({
          default:
            '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        load: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fields: Type.Optional(
          Type.String({ default: 'id,dataEntityId,isNewsletterOptIn,createdBy' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: Type.Optional(Type.String({ default: '123456789abc' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        id: Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
        versionId: Type.Optional(Type.String({ default: '{{versionId}}' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator('json', PutindicesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        index_name: Type.String({ examples: ['{{index_name}}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        index_name: Type.String({ examples: ['{{index_name}}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        schemaName: Type.String({ examples: ['{{schema}}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        schemaName: Type.String({ examples: ['{{schema}}'] }),
      }),
    ),
    tbValidator('json', SaveschemabynameRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    tbValidator(
      'param',
      Type.Object({
        dataEntityName: Type.String({ examples: ['Client'] }),
        schemaName: Type.String({ examples: ['{{schema}}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'query',
      Type.Object({
        _token: Type.Optional(Type.String({ default: '{tokenValueExample}' })),
        _fields: Type.Optional(Type.String({ default: 'email,firstName,document' })),
        _where: Type.Optional(Type.String({ examples: ['firstName is not null.'] })),
        _schema: Type.Optional(Type.String({ examples: ['schema'] })),
        _keyword: Type.Optional(Type.String({ examples: ['String to search'] })),
        _sort: Type.Optional(Type.String({ default: 'firstName ASC' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'rest-range': Type.String({ examples: ['resources=0-10'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    tbValidator('param', Type.Object({ dataEntityName: Type.String({ examples: ['Client'] }) })),
    tbValidator(
      'query',
      Type.Object({
        _fields: Type.Optional(Type.String({ default: 'email,firstName,document' })),
        _where: Type.Optional(Type.String({ examples: ['firstName is not null.'] })),
        _schema: Type.Optional(Type.String({ examples: ['schema'] })),
        _keyword: Type.Optional(Type.String({ examples: ['String to search'] })),
        _sort: Type.Optional(Type.String({ default: 'firstName ASC' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'rest-range': Type.String({ examples: ['resources=0-10'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
