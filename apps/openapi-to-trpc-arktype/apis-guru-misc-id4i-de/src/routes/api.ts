import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyCreationRequestSchema,
  ApiKeyPresentationSchema,
  AppInfoPresentationSchema,
  BillingPositionSchema,
  CreateCollectionRequestSchema,
  CreateGuidRequestSchema,
  DocumentSchema,
  GuidCollectionSchema,
  GuidSchema,
  HistoryItemSchema,
  Id4nPresentationSchema,
  Id4nSchema,
  ImportGS1CodesRequestSchema,
  ListOfId4nPropertiesSchema,
  ListOfId4nsSchema,
  OrganizationAddressSchema,
  OrganizationSchema,
  OrganizationUserInvitationSchema,
  PaginatedResponseOfApiKeyPresentationSchema,
  PaginatedResponseOfApiKeyPrivilegeInfoSchema,
  PaginatedResponseOfApiKeyPrivilegeSchema,
  PaginatedResponseOfChangeLogEntrySchema,
  PaginatedResponseOfCountrySchema,
  PaginatedResponseOfDocumentSchema,
  PaginatedResponseOfGuidCollectionSchema,
  PaginatedResponseOfGuidSchema,
  PaginatedResponseOfHistoryItemSchema,
  PaginatedResponseOfId4nPresentationSchema,
  PaginatedResponseOfOrganizationSchema,
  PaginatedResponseOfPartnerOrganizationSchema,
  PaginatedResponseOfRoleSchema,
  PaginatedResponseOfUserPresentationSchema,
  PaginatedResponseOfUserRolesSchema,
  PaginatedResponseOfstringSchema,
  PublicImagePresentationSchema,
  QueuePresentationSchema,
  RouteSchema,
  RoutingFileSchema,
  ServiceCostsSchema,
  TransferSendInfoSchema,
  UserPresentationSchema,
  VisibilitySchema,
  VisibilityUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Apikeys: t.procedure
    .input(
      type({
        'organizationId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfApiKeyPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apikeys: t.procedure
    .input(ApiKeyCreationRequestSchema)
    .output(ApiKeyPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysPrivileges: t.procedure
    .input(
      type({
        'id4nConcerning?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKey: t.procedure
    .input(type({ key: 'string' }))
    .output(ApiKeyPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApikeysKey: t.procedure
    .input(
      type({
        key: 'string',
        'active?': 'boolean',
        newLabel: type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      type({
        key: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivileges: t.procedure
    .input(type({ key: 'string', privilege: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivileges: t.procedure
    .input(type({ key: 'string', privilege: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      type({
        key: 'string',
        privilege: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfId4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      type({
        key: 'string',
        privilege: 'string',
        'id4ns?': type('string[]').describe('A list of id4ns.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      type({
        key: 'string',
        privilege: 'string',
        'id4ns?': type('string[]').describe('A list of id4ns.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationId: t.procedure
    .input(
      type({
        organizationId: 'string',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ServiceCostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationIdPositions: t.procedure
    .input(
      type({
        organizationId: 'string',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(BillingPositionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChangelogOrganizationOrganizationId: t.procedure
    .input(
      type({
        organizationId: 'string',
        'messageMimeType?': 'string',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfChangeLogEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(Id4nSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4n: t.procedure
    .input(type({ id4n: 'string' }))
    .output(GuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4n: t.procedure.input(type({ id4n: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The UTC unix timestamp of when this collection has been created'),
        'holderOrganizationId?': type('string').describe(
          'Organization namespace of the holder of the collection',
        ),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'ownerOrganizationId?': type('string').describe(
          'Organization namespace of the collection owner',
        ),
        'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
          'Physical attachment state of the collection',
        ),
        'type?': "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4nElements: t.procedure
    .input(
      type({
        id4n: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'organizationId?': 'string',
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsId4nElements: t.procedure
    .input(type({ id4n: 'string', 'id4ns?': type('string[]').describe('A list of id4ns.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4nElements: t.procedure
    .input(type({ id4n: 'string', 'id4ns?': type('string[]').describe('A list of id4ns.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Countries: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'owner?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      type({
        organizationId: 'string',
        id4n: 'string',
        'owner?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsId4nOrganizationId: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string' }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsId4nOrganizationId: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string' }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string', fileName: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string', fileName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string', fileName: 'string' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(
      type({
        organizationId: 'string',
        id4n: 'string',
        fileName: 'string',
        'filename?': type('string').describe('File Name'),
        'mimeType?': type('string').describe('Mime Type'),
        'visibility?': VisibilityUpdateSchema,
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Guids: t.procedure
    .input(CreateGuidRequestSchema)
    .output(ListOfId4nsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsWithoutCollection: t.procedure
    .input(
      type({
        organizationId: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsId4n: t.procedure
    .input(type({ id4n: 'string', 'organizationId?': 'string' }))
    .output(GuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1GuidsId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The UTC unix timestamp of when this GUID has been created'),
        'holderOrganizationId?': type('string').describe(
          'Organization namespace of the GUID holder',
        ),
        'ownerOrganizationId?': type('string').describe('Organization namespace of the GUID owner'),
        'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
          'Physical attachment state of the GUID',
        ),
        'properties?': type({ '[string]': 'string' }).describe(
          'The properties of the organization',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'includePrivate?': 'boolean',
        'organization?': 'string',
        'type?': type.enumerated(
          'CREATED',
          'DESTROYED',
          'RECYCLED',
          'SHIPMENT_PREPARED',
          'STORED',
          'RETRIEVED_FROM_STORAGE',
          'PACKAGED',
          'DISPATCHED',
          'RECEIVED',
          'DELIVERY_REFUSED',
          'REPROCESSING_STARTED',
          'REPROCESSING_STEP_STARTED',
          'REPROCESSING_STEP_CANCELLED',
          'REPROCESSING_STEP_FINISHED',
          'REPROCESSING_CANCELLED',
          'REPROCESSING_FINISHED',
          'DISASSEMBLED',
          'MAINTENANCE_STARTED',
          'MAINTENANCE_STEP_STARTED',
          'MAINTENANCE_STEP_CANCELLED',
          'MAINTENANCE_STEP_FINISHED',
          'MAINTENANCE_CANCELLED',
          'MAINTENANCE_FINISHED',
          'PRODUCTION_STARTED',
          'PRODUCTION_CANCELLED',
          'PRODUCTION_FINISHED',
          'PRODUCTION_STEP_STARTED',
          'PRODUCTION_STEP_CANCELLED',
          'PRODUCTION_STEP_FINISHED',
          'QUALITY_CHECK_PERFORMED',
        ),
        'qualifier?': 'string[]',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'additionalProperties?': type({ '[string]': 'string' }).describe(
          'History items custom additional properties',
        ),
        organizationId: type('string').describe('Originator of the history item'),
        'ownerOrganizationId?': type('string').describe('Owner of the history item'),
        'sequenceId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Forms the primary key of the history item together with the GUID and the organizationId',
        ),
        'timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('History item timestamp'),
        type: type
          .enumerated(
            'CREATED',
            'DESTROYED',
            'RECYCLED',
            'SHIPMENT_PREPARED',
            'STORED',
            'RETRIEVED_FROM_STORAGE',
            'PACKAGED',
            'DISPATCHED',
            'RECEIVED',
            'DELIVERY_REFUSED',
            'REPROCESSING_STARTED',
            'REPROCESSING_STEP_STARTED',
            'REPROCESSING_STEP_CANCELLED',
            'REPROCESSING_STEP_FINISHED',
            'REPROCESSING_CANCELLED',
            'REPROCESSING_FINISHED',
            'DISASSEMBLED',
            'MAINTENANCE_STARTED',
            'MAINTENANCE_STEP_STARTED',
            'MAINTENANCE_STEP_CANCELLED',
            'MAINTENANCE_STEP_FINISHED',
            'MAINTENANCE_CANCELLED',
            'MAINTENANCE_FINISHED',
            'PRODUCTION_STARTED',
            'PRODUCTION_CANCELLED',
            'PRODUCTION_FINISHED',
            'PRODUCTION_STEP_STARTED',
            'PRODUCTION_STEP_CANCELLED',
            'PRODUCTION_STEP_FINISHED',
            'QUALITY_CHECK_PERFORMED',
          )
          .describe('Type of the history item'),
        'visibility?': VisibilitySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationId: t.procedure
    .input(
      type({
        id4n: 'string',
        organizationId: 'string',
        'includePrivate?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      type({
        id4n: 'string',
        organizationId: 'string',
        sequenceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(HistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      type({
        id4n: 'string',
        organizationId: 'string',
        sequenceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'visibility?': VisibilitySchema,
      }),
    )
    .output(HistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1HistoryId4nOrganizationIdSequenceIdVisibility: t.procedure
    .input(
      type({
        id4n: 'string',
        organizationId: 'string',
        sequenceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'public?': type('boolean').describe(
          'Document is publicly readable (if ID4N is owned by the same organization)',
        ),
        'sharedOrganizationIds?': type('string[]').describe(
          'Document is readable by these organizations (independend of ID4N ownership)',
        ),
      }),
    )
    .output(HistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4n: t.procedure
    .input(type({ id4n: 'string', 'organizationId?': 'string' }))
    .output(Id4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nAlias: t.procedure
    .input(type({ id4n: 'string' }))
    .output(type({ '[string]': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      type({
        id4n: 'string',
        aliasType:
          "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
        alias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('An alias'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      type({
        id4n: 'string',
        aliasType:
          "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nCollections: t.procedure
    .input(
      type({
        id4n: 'string',
        'organizationId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nProperties: t.procedure
    .input(type({ id4n: 'string', 'organizationId?': 'string' }))
    .output(type({ '[string]': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nProperties: t.procedure
    .input(type({ id4n: 'string', organizationId: 'string', body: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1Id4nsId4nProperties: t.procedure
    .input(type({ id4n: 'string', organizationId: 'string', body: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportGs1: t.procedure.input(ImportGS1CodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Info: t.procedure.output(AppInfoPresentationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MicrostorageId4nOrganization: t.procedure
    .input(type({ organization: 'string', id4n: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MicrostorageId4nOrganization: t.procedure
    .input(type({ organization: 'string', id4n: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MultipleId4nsProperties: t.procedure
    .input(type({ id4ns: 'string[]', 'organizationId?': 'string' }))
    .output(ListOfId4nPropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Organizations: t.procedure
    .input(OrganizationSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationId: t.procedure
    .input(
      type({
        organizationId: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe('The name of the organization'),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(
      type({
        organizationId: 'string',
        city: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
        'companyName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        countryCode: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('The ISO 3166 two-letter country code'),
        'countryName?': type('string').describe('The country name'),
        firstname: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        lastname: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        postCode: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        street: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'telephone?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
          .describe('The telephone number e.g.'),
      }),
    )
    .output(OrganizationAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(
      type({
        organizationId: 'string',
        city: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
        'companyName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        countryCode: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('The ISO 3166 two-letter country code'),
        'countryName?': type('string').describe('The country name'),
        firstname: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        lastname: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        postCode: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        street: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'telephone?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
          .describe('The telephone number e.g.'),
      }),
    )
    .output(OrganizationAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdCollections: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        organizationId: 'string',
        'type?': "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
        'label?': 'string',
        'labelPrefix?': 'string',
        'property?': 'string[]',
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(PublicImagePresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(QueuePresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(
      type({
        organizationId: 'string',
        'active?': type('boolean').describe(
          'If this value is set to false the queue will be deleted.',
        ),
        'id?': 'string',
        'purgeQueue?': type('boolean').describe(
          'Set this value to true if you want to purge the queue.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage: t.procedure
    .input(
      type({
        organizationId: 'string',
        data: type({ '[string]': 'string' }).describe(
          'Custom data in a map. You may use JSON content',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the message (organisation specific)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(
      type({
        organizationId: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfPartnerOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPrivileges: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        organizationId: 'string',
      }),
    )
    .output(PaginatedResponseOfUserRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsers: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        organizationId: 'string',
      }),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersInvite: t.procedure
    .input(
      type({
        organizationId: 'string',
        invitations: type(OrganizationUserInvitationSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      type({
        organizationId: 'string',
        username: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfstringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(type({ organizationId: 'string', username: 'string', 'roles?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(type({ organizationId: 'string', username: 'string', 'roles?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4n: t.procedure
    .input(
      type({
        'organizationId?': 'string',
        id4n: 'string',
        'owner?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileName: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string', fileName: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(type({ organizationId: 'string', id4n: 'string', fileName: 'string' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicHistoryId4n: t.procedure
    .input(
      type({
        id4n: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicImageImageID: t.procedure
    .input(type({ imageID: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicOrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicRoutesId4n: t.procedure
    .input(type({ id4n: 'string', type: 'string', 'interpolate?': 'boolean' }))
    .output(type(RouteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Roles: t.procedure
    .input(
      type({
        'privilege?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4n: t.procedure
    .input(type({ id4n: 'string', 'organizationId?': 'string' }))
    .output(RoutingFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RoutingfilesId4n: t.procedure
    .input(type({ id4n: 'string', 'organizationId?': 'string', routing: RoutingFileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRouteType: t.procedure
    .input(
      type({
        id4n: 'string',
        type: 'string',
        'privateRoutes?': 'boolean',
        'publicRoutes?': 'boolean',
        'interpolate?': 'boolean',
      }),
    )
    .output(RouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRoutesType: t.procedure
    .input(
      type({
        id4n: 'string',
        type: 'string',
        'organizationId?': 'string',
        'interpolate?': 'boolean',
      }),
    )
    .output(type(RouteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuids: t.procedure
    .input(
      type({
        alias: 'string',
        aliasType:
          "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuidsAliasesTypes: t.procedure
    .output(
      type(
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nReceiveInfo: t.procedure
    .input(
      type({
        id4n: 'string',
        organizationId: type('string').describe(
          'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransfersId4nSendInfo: t.procedure
    .input(type({ id4n: 'string' }))
    .output(TransferSendInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nSendInfo: t.procedure
    .input(
      type({
        id4n: 'string',
        'holderOrganizationId?': type('string').describe('The current holder of the object'),
        keepOwnership: type('boolean').describe(
          'Keep the public ownership while transferring the object',
        ),
        openForClaims: type('boolean').describe(
          'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
        ),
        'ownerOrganizationId?': type('string').describe(
          'The current publicly visible owner of the object',
        ),
        recipientOrganizationIds: type('string[]').describe(
          'Allow only these organizations to obtain this object',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserOrganizations: t.procedure
    .input(
      type({
        'role?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      type({
        'usernamePrefix?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(UserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
