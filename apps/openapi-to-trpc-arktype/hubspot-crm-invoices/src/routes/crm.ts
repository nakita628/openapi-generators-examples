import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationSpecSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  LabelsBetweenObjectPairSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609Invoices: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'associations?': 'string[]',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609Invoices: t.procedure
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesBatchArchive: t.procedure
    .input(BatchInputSimplePublicObjectIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesBatchCreate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesBatchRead: t.procedure
    .input(
      type({
        'archived?': 'boolean',
        'idProperty?': type('string').describe(
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects representing the IDs of the objects to be read.',
          ),
        properties: type('string[]').describe(
          'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'An array of strings specifying the properties to be returned along with their history of previous values. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesBatchUpdate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesBatchUpsert: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesGdprDelete: t.procedure
    .input(PublicGdprDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesMerge: t.procedure
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609InvoicesSearch: t.procedure
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609InvoicesInvoiceId: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/.+/),
        'archived?': 'boolean',
        'associations?': 'string[]',
        'idProperty?': 'string',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609InvoicesInvoiceId: t.procedure
    .input(type({ invoiceId: type('string').and(/.+/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609InvoicesInvoiceId: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/.+/),
        'idProperty?': 'string',
        properties: type({ '[string]': 'string' }).describe(
          'An object containing key-value pairs representing the properties of the CRM object to be updated. Each key is a property name, and each value is the new value for that property. All properties are expected to be strings.',
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609InvoicesInvoiceIdAssociationsToObjectType: t.procedure
    .input(
      type({
        invoiceId: type('string').and(/.+/),
        toObjectType: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        type({
          fromObjectId: 'string',
          fromObjectType: 'string',
          toObjectId: 'string',
          toObjectType: 'string',
        }),
      )
      .output(BatchResponsePublicDefaultAssociationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
        body: type(AssociationSpecSchema).array(),
      }),
    )
    .output(LabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
