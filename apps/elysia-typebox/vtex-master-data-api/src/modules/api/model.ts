import { t, type UnwrapSchema } from 'elysia'
import { ListversionSchema } from '../../components/schemas'

export const ApiModel = {
  CreateNewCustomerAddressQuery: t.Object({ _schema: t.Optional(t.String({ example: 'schema' })) }),
  CreateNewCustomerAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  DeleteCustomerAddressParams: t.Object({
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  DeleteCustomerAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateCustomerAddressParams: t.Object({
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  UpdateCustomerAddressQuery: t.Object({ _schema: t.Optional(t.String({ example: 'schema' })) }),
  UpdateCustomerAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateNewCustomerProfilev2Query: t.Object({
    _schema: t.Optional(t.String({ example: 'schema' })),
  }),
  CreateNewCustomerProfilev2Headers: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  DeleteCustomerProfileParams: t.Object({
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  DeleteCustomerProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateCustomerProfileParams: t.Object({
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  UpdateCustomerProfileQuery: t.Object({ _schema: t.Optional(t.String({ example: 'schema' })) }),
  UpdateCustomerProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreatenewdocumentParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  CreatenewdocumentQuery: t.Object({ _schema: t.Optional(t.String({ example: 'schema' })) }),
  CreatenewdocumentHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateorupdatepartialdocumentParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
  }),
  CreateorupdatepartialdocumentQuery: t.Object({
    _schema: t.Optional(t.String({ example: 'schema' })),
  }),
  CreateorupdatepartialdocumentHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetdocumentParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  GetdocumentHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateentiredocumentParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  UpdateentiredocumentQuery: t.Object({
    _where: t.Optional(t.String({ example: 'firstName is not null.' })),
    _schema: t.Optional(t.String({ example: 'schema' })),
  }),
  UpdateentiredocumentHeaders: t.Object({ accept: t.String({ example: 'application/json' }) }),
  DeletedocumentParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  DeletedocumentHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdatepartialdocumentParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  UpdatepartialdocumentQuery: t.Object({
    _where: t.Optional(t.String({ example: 'firstName is not null.' })),
    _schema: t.Optional(t.String({ example: 'schema' })),
  }),
  UpdatepartialdocumentHeaders: t.Object({ accept: t.String({ example: 'application/json' }) }),
  ValidatedocumentbyclustersParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  ValidatedocumentbyclustersHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
  }),
  ValidatedocumentbyclustersBody: t.String({
    default:
      '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
  }),
  ListversionsParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
  }),
  ListversionsQuery: t.Object({
    load: t.Optional(t.Boolean({ default: true })),
    fields: t.Optional(t.String({ default: 'id,dataEntityId,isNewsletterOptIn,createdBy' })),
  }),
  ListversionsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  ListversionsResponse200: t.Array(ListversionSchema),
  GetversionParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
    versionId: t.String({ default: '123456789abc' }),
  }),
  GetversionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  PutversionParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    id: t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' }),
    versionId: t.String({ default: '{{versionId}}' }),
  }),
  PutversionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetindicesParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  GetindicesHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  PutindicesParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  GetindexbynameParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    index_name: t.String({ example: '{{index_name}}' }),
  }),
  GetindexbynameHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  DeleteindexbynameParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    index_name: t.String({ example: '{{index_name}}' }),
  }),
  DeleteindexbynameHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  GetschemasParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  GetschemasHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  GetschemabynameParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    schemaName: t.String({ example: '{{schema}}' }),
  }),
  GetschemabynameHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  SaveschemabynameParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    schemaName: t.String({ example: '{{schema}}' }),
  }),
  DeleteschemabynameParams: t.Object({
    dataEntityName: t.String({ example: 'Client' }),
    schemaName: t.String({ example: '{{schema}}' }),
  }),
  DeleteschemabynameHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
  }),
  ScrolldocumentsParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  ScrolldocumentsQuery: t.Object({
    _token: t.Optional(t.String({ default: '{tokenValueExample}' })),
    _fields: t.Optional(t.String({ default: 'email,firstName,document' })),
    _where: t.Optional(t.String({ example: 'firstName is not null.' })),
    _schema: t.Optional(t.String({ example: 'schema' })),
    _keyword: t.Optional(t.String({ example: 'String to search' })),
    _sort: t.Optional(t.String({ default: 'firstName ASC' })),
  }),
  ScrolldocumentsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
    'rest-range': t.String({ example: 'resources=0-10' }),
  }),
  ScrolldocumentsResponse429: t.Unknown(),
  SearchdocumentsParams: t.Object({ dataEntityName: t.String({ example: 'Client' }) }),
  SearchdocumentsQuery: t.Object({
    _fields: t.Optional(t.String({ default: 'email,firstName,document' })),
    _where: t.Optional(t.String({ example: 'firstName is not null.' })),
    _schema: t.Optional(t.String({ example: 'schema' })),
    _keyword: t.Optional(t.String({ example: 'String to search' })),
    _sort: t.Optional(t.String({ default: 'firstName ASC' })),
  }),
  SearchdocumentsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
    'rest-range': t.String({ example: 'resources=0-10' }),
  }),
  SearchdocumentsResponse503: t.Unknown(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
