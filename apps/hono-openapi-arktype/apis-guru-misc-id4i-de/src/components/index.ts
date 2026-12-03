import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountCredentialsSchema = type({
  'login?': 'string',
  'password?': 'string',
}).configure({ ref: 'AccountCredentials' })

export type AccountCredentials = typeof AccountCredentialsSchema.infer

export const AddApiKeyPrivilegeRequestSchema = type({ privilege: 'string' }).configure({
  ref: 'AddApiKeyPrivilegeRequest',
})

export type AddApiKeyPrivilegeRequest = typeof AddApiKeyPrivilegeRequestSchema.infer

export const AddPartnerRequestSchema = type({
  organizationId: type('string').describe('The namespace of the partner organization to add'),
}).configure({ ref: 'AddPartnerRequest' })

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
})
  .export()
  .ApiErrorSchema.configure({ ref: 'ApiError' })

export type ApiError = typeof ApiErrorSchema.infer

export const ApiKeyChangeRequestSchema = type({
  'active?': 'boolean',
  newLabel: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
}).configure({ ref: 'ApiKeyChangeRequest' })

export type ApiKeyChangeRequest = typeof ApiKeyChangeRequestSchema.infer

export const ApiKeyCreationRequestSchema = type({
  label: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  organizationId: 'string',
  secret: type('string')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
}).configure({ ref: 'ApiKeyCreationRequest' })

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
}).configure({ ref: 'ApiKeyPresentation' })

export type ApiKeyPresentation = typeof ApiKeyPresentationSchema.infer

export const ApiKeyPrivilegeSchema = type({
  id4nAssociated: 'boolean',
  privilege: 'string',
}).configure({ ref: 'ApiKeyPrivilege' })

export type ApiKeyPrivilege = typeof ApiKeyPrivilegeSchema.infer

export const ApiKeyPrivilegeInfoSchema = type({
  'allowsBillableOperations?': 'boolean',
  'helpText?': 'string',
  id4nAssociated: 'boolean',
  name: 'string',
}).configure({ ref: 'ApiKeyPrivilegeInfo' })

export type ApiKeyPrivilegeInfo = typeof ApiKeyPrivilegeInfoSchema.infer

export const AppInfoPresentationSchema = type({
  'branch?': 'string',
  'commitTime?': 'string',
  'name?': 'string',
  'productionMode?': 'boolean',
  'revision?': 'string',
  'version?': 'string',
}).configure({ ref: 'AppInfoPresentation' })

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
}).configure({ ref: 'BillingPosition' })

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
})
  .describe('A changelog entry')
  .configure({ ref: 'ChangeLogEntry' })

export type ChangeLogEntry = typeof ChangeLogEntrySchema.infer

export const ChangeRoleRequestSchema = type({ 'roles?': 'string[]' }).configure({
  ref: 'ChangeRoleRequest',
})

export type ChangeRoleRequest = typeof ChangeRoleRequestSchema.infer

export const CompleteUserRegistrationRequestSchema = type({
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
  username: type('string').and(/[a-zA-Z0-9_.-]{6,50}/),
  verificationToken: 'string',
}).configure({ ref: 'CompleteUserRegistrationRequest' })

export type CompleteUserRegistrationRequest = typeof CompleteUserRegistrationRequestSchema.infer

export const CountrySchema = type({ code: 'string', name: 'string' }).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const CreateCollectionRequestSchema = type({
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  length:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 6 & number.integer <= 255',
  organizationId: 'string',
  type: "'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'",
}).configure({ ref: 'CreateCollectionRequest' })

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
})
  .describe('GUID creation information')
  .configure({ ref: 'CreateGuidRequest' })

export type CreateGuidRequest = typeof CreateGuidRequestSchema.infer

export const VisibilitySchema = type({
  'public?': type('boolean').describe(
    'Document is publicly readable (if ID4N is owned by the same organization)',
  ),
  'sharedOrganizationIds?': type('string[]').describe(
    'Document is readable by these organizations (independend of ID4N ownership)',
  ),
}).configure({ ref: 'Visibility' })

export type Visibility = typeof VisibilitySchema.infer

export const DocumentSchema = type({
  'filename?': type('string').describe('File Name'),
  'mimeType?': type('string').describe('Mime Type'),
  'ownerOrganizationId?': type('string').describe(
    "The organization's namespace which owns the document",
  ),
  'visibility?': VisibilitySchema,
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const VisibilityUpdateSchema = type({
  'public?': type('boolean').describe(
    'Document is publicly readable (if ID4N is owned by the same organization)',
  ),
  'sharedWithOrganizationIds?': type('string[]').describe(
    'Document is readable by these organizations (independend of ID4N ownership)',
  ),
}).configure({ ref: 'VisibilityUpdate' })

export type VisibilityUpdate = typeof VisibilityUpdateSchema.infer

export const DocumentUpdateSchema = type({
  'filename?': type('string').describe('File Name'),
  'mimeType?': type('string').describe('Mime Type'),
  'visibility?': VisibilityUpdateSchema,
}).configure({ ref: 'DocumentUpdate' })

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
}).configure({ ref: 'Guid' })

export type Guid = typeof GuidSchema.infer

export const GuidAliasSchema = type({
  alias: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('An alias'),
}).configure({ ref: 'GuidAlias' })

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
}).configure({ ref: 'GuidCollection' })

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
})
  .describe('GUID history item')
  .configure({ ref: 'HistoryItem' })

export type HistoryItem = typeof HistoryItemSchema.infer

export const HistoryItemUpdateSchema = type({
  'organizationId?': type('string').describe(
    'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
  ),
  'visibility?': VisibilitySchema,
})
  .describe('GUID history item update (diff patch)')
  .configure({ ref: 'HistoryItemUpdate' })

export type HistoryItemUpdate = typeof HistoryItemUpdateSchema.infer

export const Id4nSchema = type({ 'id4n?': type('string').describe('The ID') }).configure({
  ref: 'Id4n',
})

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
}).configure({ ref: 'Id4nPresentation' })

export type Id4nPresentation = typeof Id4nPresentationSchema.infer

export const Id4nPropertiesSchema = type({
  'id4n?': type('string').describe('The ID4n'),
  'properties?': type({ '[string]': 'string' }).describe('The properties of the ID4n'),
})
  .describe('An id4n with its properties')
  .configure({ ref: 'Id4nProperties' })

export type Id4nProperties = typeof Id4nPropertiesSchema.infer

export const ListOfGS1sSchema = type({
  'codes?': type('string[]').describe('A list of GS1/MAPP codes.'),
})
  .describe('A list of GS1/MAPP codes')
  .configure({ ref: 'ListOfGS1s' })

export type ListOfGS1s = typeof ListOfGS1sSchema.infer

export const ImportGS1CodesRequestSchema = type({
  listOfGS1s: ListOfGS1sSchema,
  organizationId: type('string').describe('The organization where the GS1/Mapp code is imported.'),
})
  .describe('GS1/MAPP codes import information')
  .configure({ ref: 'ImportGS1CodesRequest' })

export type ImportGS1CodesRequest = typeof ImportGS1CodesRequestSchema.infer

export const ListOfId4nPropertiesSchema = type({
  'list?': type(Id4nPropertiesSchema)
    .array()
    .describe('A list containing the id4n with its properties.'),
})
  .describe('A list of id4n properties')
  .configure({ ref: 'ListOfId4nProperties' })

export type ListOfId4nProperties = typeof ListOfId4nPropertiesSchema.infer

export const ListOfId4nsSchema = type({ 'id4ns?': type('string[]').describe('A list of id4ns.') })
  .describe('A list of id4ns')
  .configure({ ref: 'ListOfId4ns' })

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
})
  .describe('An organization')
  .configure({ ref: 'Organization' })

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
}).configure({ ref: 'OrganizationAddress' })

export type OrganizationAddress = typeof OrganizationAddressSchema.infer

export const OrganizationUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('The name of the organization'),
})
  .describe('An organization')
  .configure({ ref: 'OrganizationUpdate' })

export type OrganizationUpdate = typeof OrganizationUpdateSchema.infer

export const OrganizationUserInvitationSchema = type({
  'email?': 'string',
  roles: 'string[]',
  'userName?': 'string',
}).configure({ ref: 'OrganizationUserInvitation' })

export type OrganizationUserInvitation = typeof OrganizationUserInvitationSchema.infer

export const OrganizationUserInvitationListRequestSchema = type({
  invitations: type(OrganizationUserInvitationSchema).array(),
}).configure({ ref: 'OrganizationUserInvitationListRequest' })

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
}).configure({ ref: 'PaginatedResponseOfApiKeyPresentation' })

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
}).configure({ ref: 'PaginatedResponseOfApiKeyPrivilege' })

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
}).configure({ ref: 'PaginatedResponseOfApiKeyPrivilegeInfo' })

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
}).configure({ ref: 'PaginatedResponseOfChangeLogEntry' })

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
}).configure({ ref: 'PaginatedResponseOfCountry' })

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
}).configure({ ref: 'PaginatedResponseOfDocument' })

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
}).configure({ ref: 'PaginatedResponseOfGuid' })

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
}).configure({ ref: 'PaginatedResponseOfGuidCollection' })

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
}).configure({ ref: 'PaginatedResponseOfHistoryItem' })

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
}).configure({ ref: 'PaginatedResponseOfId4nPresentation' })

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
}).configure({ ref: 'PaginatedResponseOfOrganization' })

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
})
  .describe('A partner organization')
  .configure({ ref: 'PartnerOrganization' })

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
}).configure({ ref: 'PaginatedResponseOfPartnerOrganization' })

export type PaginatedResponseOfPartnerOrganization =
  typeof PaginatedResponseOfPartnerOrganizationSchema.infer

export const RoleSchema = type({ 'name?': 'string', 'privileges?': 'string[]' }).configure({
  ref: 'Role',
})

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
}).configure({ ref: 'PaginatedResponseOfRole' })

export type PaginatedResponseOfRole = typeof PaginatedResponseOfRoleSchema.infer

export const UserPresentationSchema = type({ 'id?': 'string', 'name?': 'string' }).configure({
  ref: 'UserPresentation',
})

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
}).configure({ ref: 'PaginatedResponseOfUserPresentation' })

export type PaginatedResponseOfUserPresentation =
  typeof PaginatedResponseOfUserPresentationSchema.infer

export const UserRolesSchema = type({
  'roles?': 'string[]',
  'user?': UserPresentationSchema,
}).configure({ ref: 'UserRoles' })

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
}).configure({ ref: 'PaginatedResponseOfUserRoles' })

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
}).configure({ ref: 'PaginatedResponseOfstring' })

export type PaginatedResponseOfstring = typeof PaginatedResponseOfstringSchema.infer

export const PasswordResetRequestSchema = type({ username: 'string' }).configure({
  ref: 'PasswordResetRequest',
})

export type PasswordResetRequest = typeof PasswordResetRequestSchema.infer

export const PasswordResetVerificationRequestSchema = type({
  password: 'string',
  token: 'string',
}).configure({ ref: 'PasswordResetVerificationRequest' })

export type PasswordResetVerificationRequest = typeof PasswordResetVerificationRequestSchema.infer

export const PublicImagePresentationSchema = type({
  'uri?': type('string').describe('The uri/url of the image'),
}).configure({ ref: 'PublicImagePresentation' })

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
}).configure({ ref: 'QueuePresentation' })

export type QueuePresentation = typeof QueuePresentationSchema.infer

export const QueueUpdateRequestSchema = type({
  'active?': type('boolean').describe('If this value is set to false the queue will be deleted.'),
  'id?': 'string',
  'purgeQueue?': type('boolean').describe('Set this value to true if you want to purge the queue.'),
}).configure({ ref: 'QueueUpdateRequest' })

export type QueueUpdateRequest = typeof QueueUpdateRequestSchema.infer

export const RegistrationVerificationTokenPresentationSchema = type({ token: 'string' }).configure({
  ref: 'RegistrationVerificationTokenPresentation',
})

export type RegistrationVerificationTokenPresentation =
  typeof RegistrationVerificationTokenPresentationSchema.infer

export const RemoveApiKeyPrivilegeRequestSchema = type({ privilege: 'string' }).configure({
  ref: 'RemoveApiKeyPrivilegeRequest',
})

export type RemoveApiKeyPrivilegeRequest = typeof RemoveApiKeyPrivilegeRequestSchema.infer

export const RemovePartnerRequestSchema = type({
  organizationId: type('string').describe('The namespace of the partner organization to remove'),
}).configure({ ref: 'RemovePartnerRequest' })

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
}).configure({ ref: 'Route' })

export type Route = typeof RouteSchema.infer

export const RoutingOptionsSchema = type({ 'deleteOutdatedRoutes?': 'boolean' }).configure({
  ref: 'RoutingOptions',
})

export type RoutingOptions = typeof RoutingOptionsSchema.infer

export const RoutingFileSchema = type({
  'options?': RoutingOptionsSchema,
  routes: type(RouteSchema).array(),
}).configure({ ref: 'RoutingFile' })

export type RoutingFile = typeof RoutingFileSchema.infer

export const RoutingFileRequestSchema = type({
  'organizationId?': 'string',
  routing: RoutingFileSchema,
}).configure({ ref: 'RoutingFileRequest' })

export type RoutingFileRequest = typeof RoutingFileRequestSchema.infer

export const SendCustomMessageSchema = type({
  data: type({ '[string]': 'string' }).describe('Custom data in a map. You may use JSON content'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the message (organisation specific)'),
}).configure({ ref: 'SendCustomMessage' })

export type SendCustomMessage = typeof SendCustomMessageSchema.infer

export const ServiceCostsSchema = type({ listing: type({ '[string]': 'number' }) }).configure({
  ref: 'ServiceCosts',
})

export type ServiceCosts = typeof ServiceCostsSchema.infer

export const SimpleMessageResponseSchema = type({ message: 'string' }).configure({
  ref: 'SimpleMessageResponse',
})

export type SimpleMessageResponse = typeof SimpleMessageResponseSchema.infer

export const TransferReceiveInfoSchema = type({
  organizationId: type('string').describe(
    'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
  ),
}).configure({ ref: 'TransferReceiveInfo' })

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
}).configure({ ref: 'TransferSendInfo' })

export type TransferSendInfo = typeof TransferSendInfoSchema.infer

export const UserRegistrationRequestSchema = type({
  email: 'string',
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
  username: type('string').and(/[a-zA-Z0-9_.-]{6,50}/),
}).configure({ ref: 'UserRegistrationRequest' })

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
}).configure({ ref: 'UserRegistrationResponse' })

export type UserRegistrationResponse = typeof UserRegistrationResponseSchema.infer

export const WhoIsResponseSchema = type({
  'aliases?': type({ '[string]': 'string' }),
  'organization?': OrganizationSchema,
  'organizationAddress?': OrganizationAddressSchema,
}).configure({ ref: 'WhoIsResponse' })

export type WhoIsResponse = typeof WhoIsResponseSchema.infer

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const ChangeRoleRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(ChangeRoleRequestSchema) },
    'application/xml': { schema: resolver(ChangeRoleRequestSchema) },
  },
  description: 'changeRoleRequest',
  required: true,
}
export const ListOfId4nsRequestBody = {
  content: {
    'application/json': { schema: resolver(ListOfId4nsSchema) },
    'application/xml': { schema: resolver(ListOfId4nsSchema) },
  },
  description: 'id4ns',
  required: true,
}
export const ListOfId4ns2RequestBody = {
  content: {
    'application/json': { schema: resolver(ListOfId4nsSchema) },
    'application/xml': { schema: resolver(ListOfId4nsSchema) },
  },
  description: 'listOfGuids',
  required: true,
}
export const OrganizationAddressRequestBody = {
  content: {
    'application/json': { schema: resolver(OrganizationAddressSchema) },
    'application/xml': { schema: resolver(OrganizationAddressSchema) },
  },
  description: 'addressResource',
  required: true,
}
export const CreateDocumentRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(type({ content: type('File').describe('content') })),
    },
  },
  required: true,
}
