import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentRequestSchema,
  DocumentResponseSchema,
  GetversionSchema,
  ListversionSchema,
  PropertiesSchema,
  UsingFieldsAllSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiDataentitiesAddressDocuments: t.procedure
    .input(
      type({
        '_schema?': 'string',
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
        'userId?': type('string | null').describe(
          'ID of the customer to whom the address belongs.',
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAddressDocumentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAddressDocumentsId: t.procedure
    .input(
      type({
        '_schema?': 'string',
        id: 'string',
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
        'userId?': type('string | null').describe(
          'ID of the customer to whom the address belongs.',
        ),
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesClientDocuments: t.procedure
    .input(
      type({
        '_schema?': 'string',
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
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesClientDocumentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesClientDocumentsId: t.procedure
    .input(
      type({
        '_schema?': 'string',
        id: 'string',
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
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(type({ dataEntityName: 'string', '_schema?': 'string', body: DocumentRequestSchema }))
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocuments: t.procedure
    .input(type({ dataEntityName: 'string', '_schema?': 'string', body: DocumentRequestSchema }))
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(type({ dataEntityName: 'string', id: 'string' }))
    .output(UsingFieldsAllSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      type({
        dataEntityName: 'string',
        '_where?': 'string',
        '_schema?': 'string',
        id: 'string',
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(type({ dataEntityName: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesDataEntityNameDocumentsId: t.procedure
    .input(
      type({
        dataEntityName: 'string',
        '_where?': 'string',
        '_schema?': 'string',
        id: 'string',
        body: DocumentRequestSchema,
      }),
    )
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesDataEntityNameDocumentsIdClusters: t.procedure
    .input(type({ dataEntityName: 'string', id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersions: t.procedure
    .input(
      type({ dataEntityName: 'string', id: 'string', 'load?': 'boolean', 'fields?': 'string' }),
    )
    .output(type(ListversionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(type({ dataEntityName: 'string', id: 'string', versionId: 'string' }))
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId: t.procedure
    .input(type({ dataEntityName: 'string', id: 'string', versionId: 'string' }))
    .output(DocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndices: t.procedure
    .input(type({ dataEntityName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameIndices: t.procedure
    .input(
      type({
        dataEntityName: 'string',
        fields: type('string').describe('Comma-separted fields of the index'),
        multiple: type('boolean').describe(
          'Determines whether the values need to be unique. If false, values must be unique.',
        ),
        name: type('string').describe('Name to identify the index'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(type({ dataEntityName: 'string', index_name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameIndicesIndexName: t.procedure
    .input(type({ dataEntityName: 'string', index_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemas: t.procedure
    .input(type({ dataEntityName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(type({ dataEntityName: 'string', schemaName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(type({ dataEntityName: 'string', schemaName: 'string', properties: PropertiesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesDataEntityNameSchemasSchemaName: t.procedure
    .input(type({ dataEntityName: 'string', schemaName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameScroll: t.procedure
    .input(
      type({
        dataEntityName: 'string',
        '_token?': 'string',
        '_fields?': 'string',
        '_where?': 'string',
        '_schema?': 'string',
        '_keyword?': 'string',
        '_sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesDataEntityNameSearch: t.procedure
    .input(
      type({
        dataEntityName: 'string',
        '_fields?': 'string',
        '_where?': 'string',
        '_schema?': 'string',
        '_keyword?': 'string',
        '_sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
