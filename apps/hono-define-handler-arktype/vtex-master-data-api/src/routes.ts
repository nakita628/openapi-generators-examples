import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArEVentilaOSchema = type({
  Date: 'string',
  Point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Until: 'string',
})

export type ArEVentilaO = typeof ArEVentilaOSchema.infer

export const DEPRECATEDDocumentRequestSchema = type({
  'field?': type('string').describe('This can be any JSON document field.'),
}).describe('This can be any pure JSON document.')

export type DEPRECATEDDocumentRequest = typeof DEPRECATEDDocumentRequestSchema.infer

export const ScoresSchema = type({
  'Ar e Ventilação': type(ArEVentilaOSchema).array().describe(''),
})

export type Scores = typeof ScoresSchema.infer

export const DepartmentVisitedTagSchema = type({ DisplayValue: 'string', Scores: ScoresSchema })

export type DepartmentVisitedTag = typeof DepartmentVisitedTagSchema.infer

export const DocumentSchema = type({
  accountId: 'string',
  accountName: 'string',
  carttag: 'string | null',
  checkouttag: 'string | null',
  dataEntityId: 'string',
  departmentVisitedTag: DepartmentVisitedTagSchema,
  email: 'string',
  followers: type('string[]').describe(''),
  id: 'string',
  rclastsession: 'string',
  rclastsessiondate: 'string',
})

export type Document = typeof DocumentSchema.infer

export const DocumentRequestSchema = type({
  '[string]': type('string').describe('JSON document fields.'),
}).describe('This can be any pure JSON document. Add new _Key-Value_ pairs to test.')

export type DocumentRequest = typeof DocumentRequestSchema.infer

export const GetversionSchema = type({ author: 'string', document: DocumentSchema, id: 'string' })

export type Getversion = typeof GetversionSchema.infer

export const ListversionSchema = type({ date: 'string', 'document?': type({}), id: 'string' })

export type Listversion = typeof ListversionSchema.infer

export const NameSchema = type({ type: 'string' })

export type Name = typeof NameSchema.infer

export const PropertiesSchema = type({ name: NameSchema })

export type Properties = typeof PropertiesSchema.infer

export const PutindicesRequestSchema = type({
  fields: type('string').describe('Comma-separted fields of the index'),
  multiple: type('boolean').describe(
    'Determines whether the values need to be unique. If false, values must be unique.',
  ),
  name: type('string').describe('Name to identify the index'),
})

export type PutindicesRequest = typeof PutindicesRequestSchema.infer

export const SaveschemabynameRequestSchema = type({ properties: PropertiesSchema })

export type SaveschemabynameRequest = typeof SaveschemabynameRequestSchema.infer

export const UsingFieldsAllSchema = type({
  accountId: 'string',
  accountName: 'string',
  dataEntityId: 'string',
  id: 'string',
})

export type UsingFieldsAll = typeof UsingFieldsAllSchema.infer

export const ValidatedocumentbyclustersRequestSchema = type({ name: 'string', rule: 'string' })

export type ValidatedocumentbyclustersRequest = typeof ValidatedocumentbyclustersRequestSchema.infer

export const CreateUpdateAddressRequestsSchema = type({
  'addressName?': type('string | null').describe('Address name.'),
  'addressType?': type('string | null').describe(
    'Type of address. For example, `Residential` or `Pickup`, among others.',
  ),
  'city?': type('string | null').describe('City of the shipping address.'),
  'complement?': type('string | null').describe(
    'Complement to the shipping address in case it applies.',
  ),
  'country?': type('string | null').describe(
    'Three letter ISO code of the country of the shipping address.',
  ),
  'neighborhood?': type('string | null').describe('Neighborhood of the address.'),
  'number?': type('string | null').describe(
    'Number of the building, house or apartment in the shipping address.',
  ),
  'postalCode?': type('string | null').describe('Postal Code.'),
  'receiverName?': type('string | null').describe(
    'Name of the person who is going to receive the order.',
  ),
  'reference?': type('string | null').describe(
    'Complement that might help locate the shipping address more precisely in case of delivery.',
  ),
  'state?': type('string | null').describe('State of the shipping address.'),
  'street?': type('string | null').describe('Street of the address.'),
  'userId?': type('string | null').describe('ID of the customer to whom the address belongs.'),
})

export type CreateUpdateAddressRequests = typeof CreateUpdateAddressRequestsSchema.infer

export const CreateUpdateProfileRequestsSchema = type({
  'document?': type('string | null').describe('Client document.'),
  'documentType?': type('string | null').describe('Client document type.'),
  'email?': type('string | null').describe('Client email address.'),
  'firstName?': type('string | null').describe('Client first name.'),
  'isCorporate?': type('boolean | null').describe('Indicates whether client is corporate.'),
  'isNewsletterOptIn?': type('boolean | null').describe(
    'Indicates whether client otped to receive the store newsletter.',
  ),
  'lastName?': type('string | null').describe('Client last name.'),
  'localeDefault?': type('string | null').describe(
    'Default locale, used to set store language and currency, for example.',
  ),
  'phone?': type('string | null').describe('Client telephone number.'),
})

export type CreateUpdateProfileRequests = typeof CreateUpdateProfileRequestsSchema.infer

export const DocumentResponseSchema = type({
  Href: type('string').describe('Document reference URL.'),
  Id: type('string').describe('ID of the document that was created or updated.'),
})

export type DocumentResponse = typeof DocumentResponseSchema.infer

export const AcceptParamsSchema = type('string')
export const ContentTypeParamsSchema = type('string')
export const RESTRangeParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeywordParamsSchema = type('string')
export const SchemaParamsSchema = type('string')
export const SizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('string')
export const TokenParamsSchema = type('string')
export const WhereParamsSchema = type('string')
export const DataEntityNameParamsSchema = type('string')
export const IdParamsSchema = type('string')
export const IndexNameParamsSchema = type('string')
export const SchemaNameParamsSchema = type('string')
export const VersionIdParamsSchema = type('string')

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiDataentitiesAddressDocumentsHandler = defineHandler({
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateUpdateAddressRequestsSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const deleteApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const patchApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateUpdateAddressRequestsSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const postApiDataentitiesClientDocumentsHandler = defineHandler({
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateUpdateProfileRequestsSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const deleteApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const patchApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CreateUpdateProfileRequestsSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const postApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': DocumentRequestSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const patchApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  query: { '~standard': type({ '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': DocumentRequestSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const getApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': UsingFieldsAllSchema['~standard'] },
})

export const putApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ '_where?': 'string', '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  json: { '~standard': DocumentRequestSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const deleteApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const patchApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ '_where?': 'string', '_schema?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  json: { '~standard': DocumentRequestSchema['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const postApiDataentitiesDataEntityNameDocumentsIdClustersHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'load?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(ListversionSchema).array()['~standard'] },
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ dataEntityName: 'string', id: 'string', versionId: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': GetversionSchema['~standard'] },
})

export const putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({ dataEntityName: 'string', id: 'string', versionId: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': DocumentResponseSchema['~standard'] },
})

export const getApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const putApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  json: { '~standard': PutindicesRequestSchema['~standard'] },
})

export const getApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', index_name: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const deleteApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', index_name: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const getApiDataentitiesDataEntityNameSchemasHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const getApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', schemaName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const putApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', schemaName: 'string' })['~standard'] },
  json: { '~standard': SaveschemabynameRequestSchema['~standard'] },
})

export const deleteApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string', schemaName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
})

export const getApiDataentitiesDataEntityNameScrollHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_token?': 'string',
      '_fields?': 'string',
      '_where?': 'string',
      '_schema?': 'string',
      '_keyword?': 'string',
      '_sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'content-type': 'string', accept: 'string', 'rest-range': 'string' })[
      '~standard'
    ],
  },
})

export const getApiDataentitiesDataEntityNameSearchHandler = defineHandler({
  param: { '~standard': type({ dataEntityName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_fields?': 'string',
      '_where?': 'string',
      '_schema?': 'string',
      '_keyword?': 'string',
      '_sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'content-type': 'string', accept: 'string', 'rest-range': 'string' })[
      '~standard'
    ],
  },
})
