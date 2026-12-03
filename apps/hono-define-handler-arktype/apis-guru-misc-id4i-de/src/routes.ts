import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountCredentialsSchema = type({ 'login?': 'string', 'password?': 'string' })

export type AccountCredentials = typeof AccountCredentialsSchema.infer

export const AddApiKeyPrivilegeRequestSchema = type({ privilege: 'string' })

export type AddApiKeyPrivilegeRequest = typeof AddApiKeyPrivilegeRequestSchema.infer

export const AddPartnerRequestSchema = type({
  organizationId: type('string').describe('The namespace of the partner organization to add'),
})

export type AddPartnerRequest = typeof AddPartnerRequestSchema.infer

export const ApiErrorSchema = scope({
  ApiErrorSchema: {
    code: type.enumerated(
      'ERR_REGISTRATION_VERIFICATION_NO_TOKEN',
      'ERR_REGISTRATION_VERIFICATION_INVALID_TOKEN',
      'ERR_REGISTRATION_VERIFICATION_EXPIRED_TOKEN',
      'ERR_AUTHENTICATION_NO_TOKEN',
      'ERR_AUTHENTICATION_INVALID_TOKEN',
      'ERR_AUTHENTICATION_EXPIRED_TOKEN',
      'ERR_AUTHENTICATION_FAILED',
      'ERR_AUTHORIZATION_MISSING_PRIVILEGES',
      'ERR_AUTHORIZATION_FORBIDDEN',
      'ERR_AUTHORIZATION_REQUIRE_USER',
      'ERR_INPUT_VALIDATION_FAILED',
      'ERR_FIELD_INPUT_VALIDATION_FAILED',
      'ERR_VALIDATION_CONSTRAINT_FAILED',
      'ERR_INPUT_NOT_READABLE',
      'ERR_INVALID_INPUT_PARAMETER',
      'ERR_GUID_CREATION',
      'ERR_INVALID_ID4N_OBJECT_TYPE',
      'ERR_MISSING_BILLING_INFORMATION',
      'ERR_COLLECTION_UPDATE_DENIED',
      'ERR_ENTITY_NOT_FOUND',
      'ERR_ENTITY_TOO_BIG',
      'ERR_DUPLICATE',
      'ERR_INTERNAL',
      'ERR_UNKNOWN',
      'ERR_INVALID_ORGANIZATION_USERROLE',
      'ERR_ORGANIZATION_ROLE_INCONSISTENCY',
      'ERR_ORGANIZATION_NOT_DELETABLE',
      'ERR_USER_ALREADY_IN_ORGANIZATION',
      'ERR_USER_INVITATION_NEEDS_MINIMUM_ONE_ROLE',
      'ERR_USER_INVITATION_SPECIFY_EMAIL_OR_USERNAME',
      'ERR_USER_DEACTIVATED',
      'ERR_LANGUAGE_NOT_SUPPORTED',
      'ERR_EMAIL_MISSING_TEMPLATE_PARAM',
      'ERR_EMAIL_TEMPLATE_NOT_AVAILABLE',
      'ERR_EMAIL_PREPARATION_FAILED',
      'ERR_IMAGE_CONVERSION',
      'ERR_UPLOAD_TOO_LARGE',
      'ERR_INVALID_ALIAS_TYPE',
      'ERR_INVALID_URI_TEMPLATE',
      'ERR_INVALID_URI_TEMPLATE_VARIABLE',
      'ERR_INVALID_NAMESPACE',
      'ERR_INVALID_PROPERTY_KEY',
      'ERR_INVALID_FILTER',
      'ERR_NAMESPACE_ALREADY_EXISTS',
      'ERR_INSECURE_PASSWORD',
      'ERR_TRANSFER_DENIED',
      'ERR_INVALID_PHYSICAL_STATE',
      'ERR_INVALID_HISTORY_PROPERTY_NAMESPACE',
      'ERR_INVALID_HISTORY_PROPERTY_VALUE',
      'ERR_ORGA_CANNOT_BE_OWN_PARTNER',
      'ERR_INVALID_GS1_CODE',
      'ERR_INVALID_GS1_CHAR_IN_CODE',
      'ERR_INVALID_GS1_CODE_NOT_UNIQUE',
      'ERR_INVALID_GS1_GTIN',
      'ERR_GS1_CODE_CURRENTLY_UNSUPPORTED',
    ),
    errorId: 'string',
    errorList: 'ApiErrorSchema[]',
    message: 'string',
  },
}).export().ApiErrorSchema

export type ApiError = typeof ApiErrorSchema.infer

export const ApiKeyChangeRequestSchema = type({
  'active?': 'boolean',
  newLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
})

export type ApiKeyChangeRequest = typeof ApiKeyChangeRequestSchema.infer

export const ApiKeyCreationRequestSchema = type({
  label: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  organizationId: 'string',
  secret: type('string')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
})

export type ApiKeyCreationRequest = typeof ApiKeyCreationRequestSchema.infer

export const ApiKeyPresentationSchema = type({
  active: type('boolean').describe('Whether this API key is active'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The UTC unix timestamp of when this api key has been created'),
  createdBy: 'string',
  key: type('string').describe('The api key identifier'),
  label: type('string').describe('The label / name of the api key'),
  organizationId: type('string').describe('The organization namespace this api key belongs to'),
})

export type ApiKeyPresentation = typeof ApiKeyPresentationSchema.infer

export const ApiKeyPrivilegeSchema = type({ id4nAssociated: 'boolean', privilege: 'string' })

export type ApiKeyPrivilege = typeof ApiKeyPrivilegeSchema.infer

export const ApiKeyPrivilegeInfoSchema = type({
  'allowsBillableOperations?': 'boolean',
  'helpText?': 'string',
  id4nAssociated: 'boolean',
  name: 'string',
})

export type ApiKeyPrivilegeInfo = typeof ApiKeyPrivilegeInfoSchema.infer

export const AppInfoPresentationSchema = type({
  'branch?': 'string',
  'commitTime?': 'string',
  'name?': 'string',
  'productionMode?': 'boolean',
  'revision?': 'string',
  'version?': 'string',
})

export type AppInfoPresentation = typeof AppInfoPresentationSchema.infer

export const BillingPositionSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  count: 'number',
  description: 'string',
  service: 'string',
  singlePrice: 'number',
  sum: 'number',
  unit: 'string',
})

export type BillingPosition = typeof BillingPositionSchema.infer

export const ChangeLogEntrySchema = type({
  'id?': type('string').describe('The unique id of the changelog entry'),
  'message?': type('string').describe('The message as template or rendered as plain text'),
  'messageProperties?': type({ '[string]': type({}) }).describe(
    'The values of the properties in the message. May be nested as object with a value field ',
  ),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The UTC unix timestamp when this change occurred'),
}).describe('A changelog entry')

export type ChangeLogEntry = typeof ChangeLogEntrySchema.infer

export const ChangeRoleRequestSchema = type({ 'roles?': 'string[]' })

export type ChangeRoleRequest = typeof ChangeRoleRequestSchema.infer

export const CompleteUserRegistrationRequestSchema = type({
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
  username: type('string').and(/[a-zA-Z0-9_.-]{6,50}/),
  verificationToken: 'string',
})

export type CompleteUserRegistrationRequest = typeof CompleteUserRegistrationRequestSchema.infer

export const CountrySchema = type({ code: 'string', name: 'string' })

export type Country = typeof CountrySchema.infer

export const CreateCollectionRequestSchema = type({
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  length:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 6 & number.integer <= 255',
  organizationId: 'string',
  type: "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
})

export type CreateCollectionRequest = typeof CreateCollectionRequestSchema.infer

export const CreateGuidRequestSchema = type({
  count: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  ).describe('The total number of GUIDs to create'),
  length: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 7 & number.integer <= 255',
  ).describe('The charactersequence length of the GUID'),
  organizationId: type('string').describe(
    'The namespace of the organization where the generated GUIDs should be assigned.',
  ),
}).describe('GUID creation information')

export type CreateGuidRequest = typeof CreateGuidRequestSchema.infer

export const VisibilitySchema = type({
  'public?': type('boolean').describe(
    'Document is publicly readable (if ID4N is owned by the same organization)',
  ),
  'sharedOrganizationIds?': type('string[]').describe(
    'Document is readable by these organizations (independend of ID4N ownership)',
  ),
})

export type Visibility = typeof VisibilitySchema.infer

export const DocumentSchema = type({
  'filename?': type('string').describe('File Name'),
  'mimeType?': type('string').describe('Mime Type'),
  'ownerOrganizationId?': type('string').describe(
    "The organization's namespace which owns the document",
  ),
  'visibility?': VisibilitySchema,
})

export type Document = typeof DocumentSchema.infer

export const VisibilityUpdateSchema = type({
  'public?': type('boolean').describe(
    'Document is publicly readable (if ID4N is owned by the same organization)',
  ),
  'sharedWithOrganizationIds?': type('string[]').describe(
    'Document is readable by these organizations (independend of ID4N ownership)',
  ),
})

export type VisibilityUpdate = typeof VisibilityUpdateSchema.infer

export const DocumentUpdateSchema = type({
  'filename?': type('string').describe('File Name'),
  'mimeType?': type('string').describe('Mime Type'),
  'visibility?': VisibilityUpdateSchema,
})

export type DocumentUpdate = typeof DocumentUpdateSchema.infer

export const GuidSchema = type({
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The UTC unix timestamp of when this GUID has been created'),
  'holderOrganizationId?': type('string').describe('Organization namespace of the GUID holder'),
  'id4n?': type('string').describe('The ID'),
  'ownerOrganizationId?': type('string').describe('Organization namespace of the GUID owner'),
  'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
    'Physical attachment state of the GUID',
  ),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the organization'),
})

export type Guid = typeof GuidSchema.infer

export const GuidAliasSchema = type({
  alias: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('An alias'),
})

export type GuidAlias = typeof GuidAliasSchema.infer

export const GuidCollectionSchema = type({
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The UTC unix timestamp of when this collection has been created'),
  'holderOrganizationId?': type('string').describe(
    'Organization namespace of the holder of the collection',
  ),
  'id4n?': type('string').describe('The ID'),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'ownerOrganizationId?': type('string').describe('Organization namespace of the collection owner'),
  'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
    'Physical attachment state of the collection',
  ),
  'type?': "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
})

export type GuidCollection = typeof GuidCollectionSchema.infer

export const HistoryItemSchema = type({
  'additionalProperties?': type({ '[string]': 'string' }).describe(
    'History items custom additional properties',
  ),
  organizationId: type('string').describe('Originator of the history item'),
  'ownerOrganizationId?': type('string').describe('Owner of the history item'),
  'sequenceId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Forms the primary key of the history item together with the GUID and the organizationId',
  ),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
}).describe('GUID history item')

export type HistoryItem = typeof HistoryItemSchema.infer

export const HistoryItemUpdateSchema = type({
  'organizationId?': type('string').describe(
    'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
  ),
  'visibility?': VisibilitySchema,
}).describe('GUID history item update (diff patch)')

export type HistoryItemUpdate = typeof HistoryItemUpdateSchema.infer

export const Id4nSchema = type({ 'id4n?': type('string').describe('The ID') })

export type Id4n = typeof Id4nSchema.infer

export const Id4nPresentationSchema = type({
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The UTC unix timestamp of when this ID has been created'),
  'holderOrganizationId?': type('string').describe(
    'Organization namespace of the holder of the ID',
  ),
  'id4n?': type('string').describe('The ID'),
  'label?': 'string',
  'ownerOrganizationId?': type('string').describe('Organization namespace of the ID owner'),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the organization'),
  'type?': type(
    "'GUID' | 'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
  ).describe('The type of ID'),
})

export type Id4nPresentation = typeof Id4nPresentationSchema.infer

export const Id4nPropertiesSchema = type({
  'id4n?': type('string').describe('The ID4n'),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the ID4n'),
}).describe('An id4n with its properties')

export type Id4nProperties = typeof Id4nPropertiesSchema.infer

export const ListOfGS1sSchema = type({
  'codes?': type('string[]').describe('A list of GS1/MAPP codes.'),
}).describe('A list of GS1/MAPP codes')

export type ListOfGS1s = typeof ListOfGS1sSchema.infer

export const ImportGS1CodesRequestSchema = type({
  listOfGS1s: ListOfGS1sSchema,
  organizationId: type('string').describe('The organization where the GS1/Mapp code is imported.'),
}).describe('GS1/MAPP codes import information')

export type ImportGS1CodesRequest = typeof ImportGS1CodesRequestSchema.infer

export const ListOfId4nPropertiesSchema = type({
  'list?': type(Id4nPropertiesSchema)
    .array()
    .describe('A list containing the id4n with its properties.'),
}).describe('A list of id4n properties')

export type ListOfId4nProperties = typeof ListOfId4nPropertiesSchema.infer

export const ListOfId4nsSchema = type({
  'id4ns?': type('string[]').describe('A list of id4ns.'),
}).describe('A list of id4ns')

export type ListOfId4ns = typeof ListOfId4nsSchema.infer

export const OrganizationSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the organization ( Deprecated: Use namespace instead. )'),
  'logoURL?': type('string').describe('URL to a logo of the organization'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('The name of the organization'),
  namespace: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The namespace of the organization'),
}).describe('An organization')

export type Organization = typeof OrganizationSchema.infer

export const OrganizationAddressSchema = type({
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
})

export type OrganizationAddress = typeof OrganizationAddressSchema.infer

export const OrganizationUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('The name of the organization'),
}).describe('An organization')

export type OrganizationUpdate = typeof OrganizationUpdateSchema.infer

export const OrganizationUserInvitationSchema = type({
  'email?': 'string',
  roles: 'string[]',
  'userName?': 'string',
})

export type OrganizationUserInvitation = typeof OrganizationUserInvitationSchema.infer

export const OrganizationUserInvitationListRequestSchema = type({
  invitations: type(OrganizationUserInvitationSchema).array(),
})

export type OrganizationUserInvitationListRequest =
  typeof OrganizationUserInvitationListRequestSchema.infer

export const PaginatedResponseOfApiKeyPresentationSchema = type({
  elements: type(ApiKeyPresentationSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfApiKeyPresentation =
  typeof PaginatedResponseOfApiKeyPresentationSchema.infer

export const PaginatedResponseOfApiKeyPrivilegeSchema = type({
  elements: type(ApiKeyPrivilegeSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfApiKeyPrivilege =
  typeof PaginatedResponseOfApiKeyPrivilegeSchema.infer

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = type({
  elements: type(ApiKeyPrivilegeInfoSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfApiKeyPrivilegeInfo =
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema.infer

export const PaginatedResponseOfChangeLogEntrySchema = type({
  elements: type(ChangeLogEntrySchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfChangeLogEntry = typeof PaginatedResponseOfChangeLogEntrySchema.infer

export const PaginatedResponseOfCountrySchema = type({
  elements: type(CountrySchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfCountry = typeof PaginatedResponseOfCountrySchema.infer

export const PaginatedResponseOfDocumentSchema = type({
  elements: type(DocumentSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfDocument = typeof PaginatedResponseOfDocumentSchema.infer

export const PaginatedResponseOfGuidSchema = type({
  elements: type(GuidSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfGuid = typeof PaginatedResponseOfGuidSchema.infer

export const PaginatedResponseOfGuidCollectionSchema = type({
  elements: type(GuidCollectionSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfGuidCollection = typeof PaginatedResponseOfGuidCollectionSchema.infer

export const PaginatedResponseOfHistoryItemSchema = type({
  elements: type(HistoryItemSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfHistoryItem = typeof PaginatedResponseOfHistoryItemSchema.infer

export const PaginatedResponseOfId4nPresentationSchema = type({
  elements: type(Id4nPresentationSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfId4nPresentation =
  typeof PaginatedResponseOfId4nPresentationSchema.infer

export const PaginatedResponseOfOrganizationSchema = type({
  elements: type(OrganizationSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfOrganization = typeof PaginatedResponseOfOrganizationSchema.infer

export const PartnerOrganizationSchema = type({
  'logoURL?': type('string').describe('URL to a logo of the organization'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('The name of the organization'),
  'namespace?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The namespace of the organization'),
}).describe('A partner organization')

export type PartnerOrganization = typeof PartnerOrganizationSchema.infer

export const PaginatedResponseOfPartnerOrganizationSchema = type({
  elements: type(PartnerOrganizationSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfPartnerOrganization =
  typeof PaginatedResponseOfPartnerOrganizationSchema.infer

export const RoleSchema = type({ 'name?': 'string', 'privileges?': 'string[]' })

export type Role = typeof RoleSchema.infer

export const PaginatedResponseOfRoleSchema = type({
  elements: type(RoleSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfRole = typeof PaginatedResponseOfRoleSchema.infer

export const UserPresentationSchema = type({ 'id?': 'string', 'name?': 'string' })

export type UserPresentation = typeof UserPresentationSchema.infer

export const PaginatedResponseOfUserPresentationSchema = type({
  elements: type(UserPresentationSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfUserPresentation =
  typeof PaginatedResponseOfUserPresentationSchema.infer

export const UserRolesSchema = type({ 'roles?': 'string[]', 'user?': UserPresentationSchema })

export type UserRoles = typeof UserRolesSchema.infer

export const PaginatedResponseOfUserRolesSchema = type({
  elements: type(UserRolesSchema).array(),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfUserRoles = typeof PaginatedResponseOfUserRolesSchema.infer

export const PaginatedResponseOfstringSchema = type({
  elements: 'string[]',
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of returned elements',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting with the n-th element',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of elements',
  ),
})

export type PaginatedResponseOfstring = typeof PaginatedResponseOfstringSchema.infer

export const PasswordResetRequestSchema = type({ username: 'string' })

export type PasswordResetRequest = typeof PasswordResetRequestSchema.infer

export const PasswordResetVerificationRequestSchema = type({ password: 'string', token: 'string' })

export type PasswordResetVerificationRequest = typeof PasswordResetVerificationRequestSchema.infer

export const PublicImagePresentationSchema = type({
  'uri?': type('string').describe('The uri/url of the image'),
})

export type PublicImagePresentation = typeof PublicImagePresentationSchema.infer

export const QueuePresentationSchema = type({
  active: 'boolean',
  id: 'string',
  'waitingMessages?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of queued messages'),
})

export type QueuePresentation = typeof QueuePresentationSchema.infer

export const QueueUpdateRequestSchema = type({
  'active?': type('boolean').describe('If this value is set to false the queue will be deleted.'),
  'id?': 'string',
  'purgeQueue?': type('boolean').describe('Set this value to true if you want to purge the queue.'),
})

export type QueueUpdateRequest = typeof QueueUpdateRequestSchema.infer

export const RegistrationVerificationTokenPresentationSchema = type({ token: 'string' })

export type RegistrationVerificationTokenPresentation =
  typeof RegistrationVerificationTokenPresentationSchema.infer

export const RemoveApiKeyPrivilegeRequestSchema = type({ privilege: 'string' })

export type RemoveApiKeyPrivilegeRequest = typeof RemoveApiKeyPrivilegeRequestSchema.infer

export const RemovePartnerRequestSchema = type({
  organizationId: type('string').describe('The namespace of the partner organization to remove'),
})

export type RemovePartnerRequest = typeof RemovePartnerRequestSchema.infer

export const RouteSchema = type({
  params: type({ '[string]': 'string' }),
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  public: 'boolean',
  type: 'string',
  'validUntil?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Route = typeof RouteSchema.infer

export const RoutingOptionsSchema = type({ 'deleteOutdatedRoutes?': 'boolean' })

export type RoutingOptions = typeof RoutingOptionsSchema.infer

export const RoutingFileSchema = type({
  'options?': RoutingOptionsSchema,
  routes: type(RouteSchema).array(),
})

export type RoutingFile = typeof RoutingFileSchema.infer

export const RoutingFileRequestSchema = type({
  'organizationId?': 'string',
  routing: RoutingFileSchema,
})

export type RoutingFileRequest = typeof RoutingFileRequestSchema.infer

export const SendCustomMessageSchema = type({
  data: type({ '[string]': 'string' }).describe('Custom data in a map. You may use JSON content'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the message (organisation specific)'),
})

export type SendCustomMessage = typeof SendCustomMessageSchema.infer

export const ServiceCostsSchema = type({ listing: type({ '[string]': 'number' }) })

export type ServiceCosts = typeof ServiceCostsSchema.infer

export const SimpleMessageResponseSchema = type({ message: 'string' })

export type SimpleMessageResponse = typeof SimpleMessageResponseSchema.infer

export const TransferReceiveInfoSchema = type({
  organizationId: type('string').describe(
    'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
  ),
})

export type TransferReceiveInfo = typeof TransferReceiveInfoSchema.infer

export const TransferSendInfoSchema = type({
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
})

export type TransferSendInfo = typeof TransferSendInfoSchema.infer

export const UserRegistrationRequestSchema = type({
  email: 'string',
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
  username: type('string').and(/[a-zA-Z0-9_.-]{6,50}/),
})

export type UserRegistrationRequest = typeof UserRegistrationRequestSchema.infer

export const UserRegistrationResponseSchema = type({
  'email?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'message?': 'string',
  'username?': 'string',
})

export type UserRegistrationResponse = typeof UserRegistrationResponseSchema.infer

export const WhoIsResponseSchema = type({
  'aliases?': type({ '[string]': 'string' }),
  'organization?': OrganizationSchema,
  'organizationAddress?': OrganizationAddressSchema,
})

export type WhoIsResponse = typeof WhoIsResponseSchema.infer

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const ChangeRoleRequestRequestBody = {
  content: {
    'application/json': { schema: ChangeRoleRequestSchema },
    'application/xml': { schema: ChangeRoleRequestSchema },
  },
  description: 'changeRoleRequest',
  required: true,
}
export const ListOfId4nsRequestBody = {
  content: {
    'application/json': { schema: ListOfId4nsSchema },
    'application/xml': { schema: ListOfId4nsSchema },
  },
  description: 'id4ns',
  required: true,
}
export const ListOfId4ns2RequestBody = {
  content: {
    'application/json': { schema: ListOfId4nsSchema },
    'application/xml': { schema: ListOfId4nsSchema },
  },
  description: 'listOfGuids',
  required: true,
}
export const OrganizationAddressRequestBody = {
  content: {
    'application/json': { schema: OrganizationAddressSchema },
    'application/xml': { schema: OrganizationAddressSchema },
  },
  description: 'addressResource',
  required: true,
}
export const CreateDocumentRequestBody = {
  content: {
    'multipart/form-data': { schema: type({ content: type('File').describe('content') }) },
  },
  required: true,
}

export const putAccountPasswordHandler = defineHandler({
  json: { '~standard': PasswordResetVerificationRequestSchema['~standard'] },
  response: { '~standard': SimpleMessageResponseSchema['~standard'] },
})

export const postAccountPasswordHandler = defineHandler({
  json: { '~standard': PasswordResetRequestSchema['~standard'] },
  response: { '~standard': SimpleMessageResponseSchema['~standard'] },
})

export const putAccountRegistrationHandler = defineHandler({
  json: { '~standard': CompleteUserRegistrationRequestSchema['~standard'] },
})

export const postAccountRegistrationHandler = defineHandler({
  json: { '~standard': UserRegistrationRequestSchema['~standard'] },
  response: { '~standard': UserRegistrationResponseSchema['~standard'] },
})

export const postAccountVerificationHandler = defineHandler({
  json: { '~standard': RegistrationVerificationTokenPresentationSchema['~standard'] },
})

export const getApiV1ApikeysHandler = defineHandler({
  query: {
    '~standard': type({
      'organizationId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfApiKeyPresentationSchema['~standard'] },
})

export const postApiV1ApikeysHandler = defineHandler({
  json: { '~standard': ApiKeyCreationRequestSchema['~standard'] },
  response: { '~standard': ApiKeyPresentationSchema['~standard'] },
})

export const getApiV1ApikeysPrivilegesHandler = defineHandler({
  query: {
    '~standard': type({
      'id4nConcerning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfApiKeyPrivilegeInfoSchema['~standard'] },
})

export const getApiV1ApikeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': ApiKeyPresentationSchema['~standard'] },
})

export const putApiV1ApikeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': ApiKeyChangeRequestSchema['~standard'] },
})

export const deleteApiV1ApikeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const getApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfApiKeyPrivilegeSchema['~standard'] },
})

export const postApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': AddApiKeyPrivilegeRequestSchema['~standard'] },
})

export const deleteApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': RemoveApiKeyPrivilegeRequestSchema['~standard'] },
})

export const getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: { '~standard': type({ key: 'string', privilege: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfId4nPresentationSchema['~standard'] },
})

export const postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: { '~standard': type({ key: 'string', privilege: 'string' })['~standard'] },
  json: { '~standard': ListOfId4nsSchema['~standard'] },
})

export const deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: { '~standard': type({ key: 'string', privilege: 'string' })['~standard'] },
  json: { '~standard': ListOfId4nsSchema['~standard'] },
})

export const getApiV1BillingOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ServiceCostsSchema['~standard'] },
})

export const getApiV1BillingOrganizationIdPositionsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(BillingPositionSchema).array()['~standard'] },
})

export const getApiV1ChangelogOrganizationOrganizationIdIndexHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'messageMimeType?': 'string',
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfChangeLogEntrySchema['~standard'] },
})

export const postApiV1CollectionsHandler = defineHandler({
  json: { '~standard': CreateCollectionRequestSchema['~standard'] },
  response: { '~standard': Id4nSchema['~standard'] },
})

export const getApiV1CollectionsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  response: { '~standard': GuidCollectionSchema['~standard'] },
})

export const deleteApiV1CollectionsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
})

export const patchApiV1CollectionsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': GuidCollectionSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1CollectionsId4nElementsHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organizationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfGuidSchema['~standard'] },
})

export const postApiV1CollectionsId4nElementsHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': ListOfId4nsSchema['~standard'] },
})

export const deleteApiV1CollectionsId4nElementsHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': ListOfId4nsSchema['~standard'] },
})

export const getApiV1CountriesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfCountrySchema['~standard'] },
})

export const getApiV1DocumentsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'owner?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfDocumentSchema['~standard'] },
})

export const getApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'owner?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfDocumentSchema['~standard'] },
})

export const putApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', id4n: 'string' })['~standard'] },
  form: { '~standard': type({ content: type('File').describe('content') })['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const postApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', id4n: 'string' })['~standard'] },
  form: { '~standard': type({ content: type('File').describe('content') })['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
})

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': DocumentUpdateSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const postApiV1GuidsHandler = defineHandler({
  json: { '~standard': CreateGuidRequestSchema['~standard'] },
  response: { '~standard': ListOfId4nsSchema['~standard'] },
})

export const getApiV1GuidsWithoutCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      organizationId: 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfGuidSchema['~standard'] },
})

export const getApiV1GuidsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ 'organizationId?': 'string' })['~standard'] },
  response: { '~standard': GuidSchema['~standard'] },
})

export const patchApiV1GuidsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': GuidSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1HistoryId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includePrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'qualifier?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfHistoryItemSchema['~standard'] },
})

export const postApiV1HistoryId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': HistoryItemSchema['~standard'] },
})

export const getApiV1HistoryId4nOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string', organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includePrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfHistoryItemSchema['~standard'] },
})

export const getApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: {
    '~standard': type({
      id4n: 'string',
      organizationId: 'string',
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HistoryItemSchema['~standard'] },
})

export const patchApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: {
    '~standard': type({
      id4n: 'string',
      organizationId: 'string',
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': HistoryItemUpdateSchema['~standard'] },
  response: { '~standard': HistoryItemSchema['~standard'] },
})

export const putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler = defineHandler({
  param: {
    '~standard': type({
      id4n: 'string',
      organizationId: 'string',
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': VisibilitySchema['~standard'] },
  response: { '~standard': HistoryItemSchema['~standard'] },
})

export const getApiV1Id4nsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ 'organizationId?': 'string' })['~standard'] },
  response: { '~standard': Id4nPresentationSchema['~standard'] },
})

export const getApiV1Id4nsId4nAliasHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const postApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id4n: 'string',
      aliasType:
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
    })['~standard'],
  },
  json: { '~standard': GuidAliasSchema['~standard'] },
})

export const deleteApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id4n: 'string',
      aliasType:
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
    })['~standard'],
  },
})

export const getApiV1Id4nsId4nCollectionsHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'organizationId?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfGuidCollectionSchema['~standard'] },
})

export const getApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ 'organizationId?': 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const deleteApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
})

export const patchApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const postApiV1ImportGs1Handler = defineHandler({
  json: { '~standard': ImportGS1CodesRequestSchema['~standard'] },
})

export const getApiV1InfoHandler = defineHandler({
  response: { '~standard': AppInfoPresentationSchema['~standard'] },
})

export const getApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: { '~standard': type({ organization: 'string', id4n: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: { '~standard': type({ organization: 'string', id4n: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'content-type?': 'string',
      'content-length?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1MultipleId4nsPropertiesHandler = defineHandler({
  query: {
    '~standard': type({
      id4ns: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'organizationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOfId4nPropertiesSchema['~standard'] },
})

export const postApiV1OrganizationsHandler = defineHandler({
  json: { '~standard': OrganizationSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const putApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': OrganizationUpdateSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const deleteApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': OrganizationAddressSchema['~standard'] },
})

export const putApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': OrganizationAddressSchema['~standard'] },
  response: { '~standard': OrganizationAddressSchema['~standard'] },
})

export const deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': OrganizationAddressSchema['~standard'] },
})

export const putApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': OrganizationAddressSchema['~standard'] },
  response: { '~standard': OrganizationAddressSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
      'label?': 'string',
      'labelPrefix?': 'string',
      'property?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfGuidCollectionSchema['~standard'] },
})

export const postApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  form: {
    '~standard': type({ file: type('File').describe('An image containing the new logo.') })[
      '~standard'
    ],
  },
  response: { '~standard': PublicImagePresentationSchema['~standard'] },
})

export const deleteApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': QueuePresentationSchema['~standard'] },
})

export const patchApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': QueueUpdateRequestSchema['~standard'] },
})

export const postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler =
  defineHandler({
    param: { '~standard': type({ organizationId: 'string' })['~standard'] },
    json: { '~standard': SendCustomMessageSchema['~standard'] },
  })

export const getApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfPartnerOrganizationSchema['~standard'] },
})

export const putApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': AddPartnerRequestSchema['~standard'] },
})

export const deleteApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': RemovePartnerRequestSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdPrivilegesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfUserRolesSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdUsersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfUserPresentationSchema['~standard'] },
})

export const postApiV1OrganizationsOrganizationIdUsersInviteHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': OrganizationUserInvitationListRequestSchema['~standard'] },
})

export const getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfstringSchema['~standard'] },
})

export const postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', username: 'string' })['~standard'] },
  json: { '~standard': ChangeRoleRequestSchema['~standard'] },
})

export const deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string', username: 'string' })['~standard'] },
  json: { '~standard': ChangeRoleRequestSchema['~standard'] },
})

export const getApiV1PublicDocumentsId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'organizationId?': 'string',
      'owner?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfDocumentSchema['~standard'] },
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: {
    '~standard': type({ organizationId: 'string', id4n: 'string', fileName: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getApiV1PublicHistoryId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfHistoryItemSchema['~standard'] },
})

export const getApiV1PublicImageImageIDHandler = defineHandler({
  param: { '~standard': type({ imageID: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV1PublicOrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getApiV1PublicRoutesId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: {
    '~standard': type({
      type: 'string',
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RouteSchema).array()['~standard'] },
})

export const getApiV1RolesHandler = defineHandler({
  query: {
    '~standard': type({
      'privilege?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfRoleSchema['~standard'] },
})

export const getApiV1RoutingfilesId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  query: { '~standard': type({ 'organizationId?': 'string' })['~standard'] },
  response: { '~standard': RoutingFileSchema['~standard'] },
})

export const putApiV1RoutingfilesId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': RoutingFileRequestSchema['~standard'] },
})

export const getApiV1RoutingfilesId4nRouteTypeHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'privateRoutes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'publicRoutes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RouteSchema['~standard'] },
})

export const getApiV1RoutingfilesId4nRoutesTypeHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'organizationId?': 'string',
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RouteSchema).array()['~standard'] },
})

export const getApiV1SearchGuidsHandler = defineHandler({
  query: {
    '~standard': type({
      alias: 'string',
      aliasType:
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfGuidSchema['~standard'] },
})

export const getApiV1SearchGuidsAliasesTypesHandler = defineHandler({
  response: {
    '~standard': type(
      "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
    ).array()['~standard'],
  },
})

export const putApiV1TransfersId4nReceiveInfoHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': TransferReceiveInfoSchema['~standard'] },
})

export const getApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  response: { '~standard': TransferSendInfoSchema['~standard'] },
})

export const putApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  json: { '~standard': TransferSendInfoSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1UserOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfOrganizationSchema['~standard'] },
})

export const getApiV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'usernamePrefix?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseOfUserPresentationSchema['~standard'] },
})

export const getApiV1UsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': UserPresentationSchema['~standard'] },
})

export const getGoGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
})

export const postLoginHandler = defineHandler({
  json: { '~standard': AccountCredentialsSchema['~standard'] },
})

export const getWhoisId4nHandler = defineHandler({
  param: { '~standard': type({ id4n: 'string' })['~standard'] },
  response: { '~standard': WhoIsResponseSchema['~standard'] },
})
