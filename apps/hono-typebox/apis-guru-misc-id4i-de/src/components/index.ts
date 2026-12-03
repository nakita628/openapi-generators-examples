import { Type, type Static } from 'typebox'

export const AccountCredentialsSchema = Type.Object({
  login: Type.Optional(Type.String()),
  password: Type.Optional(Type.String()),
})

export type AccountCredentials = Static<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = Type.Object({ privilege: Type.String() })

export type AddApiKeyPrivilegeRequest = Static<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = Type.Object({
  organizationId: Type.String({
    description: 'The namespace of the partner organization to add',
    examples: ['org.acme'],
  }),
})

export type AddPartnerRequest = Static<typeof AddPartnerRequestSchema>

export const ApiErrorSchema = Type.Cyclic(
  {
    ApiErrorSchema: Type.Object({
      code: Type.Union([
        Type.Literal('ERR_REGISTRATION_VERIFICATION_NO_TOKEN'),
        Type.Literal('ERR_REGISTRATION_VERIFICATION_INVALID_TOKEN'),
        Type.Literal('ERR_REGISTRATION_VERIFICATION_EXPIRED_TOKEN'),
        Type.Literal('ERR_AUTHENTICATION_NO_TOKEN'),
        Type.Literal('ERR_AUTHENTICATION_INVALID_TOKEN'),
        Type.Literal('ERR_AUTHENTICATION_EXPIRED_TOKEN'),
        Type.Literal('ERR_AUTHENTICATION_FAILED'),
        Type.Literal('ERR_AUTHORIZATION_MISSING_PRIVILEGES'),
        Type.Literal('ERR_AUTHORIZATION_FORBIDDEN'),
        Type.Literal('ERR_AUTHORIZATION_REQUIRE_USER'),
        Type.Literal('ERR_INPUT_VALIDATION_FAILED'),
        Type.Literal('ERR_FIELD_INPUT_VALIDATION_FAILED'),
        Type.Literal('ERR_VALIDATION_CONSTRAINT_FAILED'),
        Type.Literal('ERR_INPUT_NOT_READABLE'),
        Type.Literal('ERR_INVALID_INPUT_PARAMETER'),
        Type.Literal('ERR_GUID_CREATION'),
        Type.Literal('ERR_INVALID_ID4N_OBJECT_TYPE'),
        Type.Literal('ERR_MISSING_BILLING_INFORMATION'),
        Type.Literal('ERR_COLLECTION_UPDATE_DENIED'),
        Type.Literal('ERR_ENTITY_NOT_FOUND'),
        Type.Literal('ERR_ENTITY_TOO_BIG'),
        Type.Literal('ERR_DUPLICATE'),
        Type.Literal('ERR_INTERNAL'),
        Type.Literal('ERR_UNKNOWN'),
        Type.Literal('ERR_INVALID_ORGANIZATION_USERROLE'),
        Type.Literal('ERR_ORGANIZATION_ROLE_INCONSISTENCY'),
        Type.Literal('ERR_ORGANIZATION_NOT_DELETABLE'),
        Type.Literal('ERR_USER_ALREADY_IN_ORGANIZATION'),
        Type.Literal('ERR_USER_INVITATION_NEEDS_MINIMUM_ONE_ROLE'),
        Type.Literal('ERR_USER_INVITATION_SPECIFY_EMAIL_OR_USERNAME'),
        Type.Literal('ERR_USER_DEACTIVATED'),
        Type.Literal('ERR_LANGUAGE_NOT_SUPPORTED'),
        Type.Literal('ERR_EMAIL_MISSING_TEMPLATE_PARAM'),
        Type.Literal('ERR_EMAIL_TEMPLATE_NOT_AVAILABLE'),
        Type.Literal('ERR_EMAIL_PREPARATION_FAILED'),
        Type.Literal('ERR_IMAGE_CONVERSION'),
        Type.Literal('ERR_UPLOAD_TOO_LARGE'),
        Type.Literal('ERR_INVALID_ALIAS_TYPE'),
        Type.Literal('ERR_INVALID_URI_TEMPLATE'),
        Type.Literal('ERR_INVALID_URI_TEMPLATE_VARIABLE'),
        Type.Literal('ERR_INVALID_NAMESPACE'),
        Type.Literal('ERR_INVALID_PROPERTY_KEY'),
        Type.Literal('ERR_INVALID_FILTER'),
        Type.Literal('ERR_NAMESPACE_ALREADY_EXISTS'),
        Type.Literal('ERR_INSECURE_PASSWORD'),
        Type.Literal('ERR_TRANSFER_DENIED'),
        Type.Literal('ERR_INVALID_PHYSICAL_STATE'),
        Type.Literal('ERR_INVALID_HISTORY_PROPERTY_NAMESPACE'),
        Type.Literal('ERR_INVALID_HISTORY_PROPERTY_VALUE'),
        Type.Literal('ERR_ORGA_CANNOT_BE_OWN_PARTNER'),
        Type.Literal('ERR_INVALID_GS1_CODE'),
        Type.Literal('ERR_INVALID_GS1_CHAR_IN_CODE'),
        Type.Literal('ERR_INVALID_GS1_CODE_NOT_UNIQUE'),
        Type.Literal('ERR_INVALID_GS1_GTIN'),
        Type.Literal('ERR_GS1_CODE_CURRENTLY_UNSUPPORTED'),
      ]),
      errorId: Type.String(),
      errorList: Type.Array(Type.Ref('ApiErrorSchema')),
      message: Type.String(),
    }),
  },
  'ApiErrorSchema',
)

export type ApiError = Static<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = Type.Object({
  active: Type.Optional(Type.Boolean()),
  newLabel: Type.String({ minLength: 5, maxLength: 50 }),
})

export type ApiKeyChangeRequest = Static<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = Type.Object({
  label: Type.String({ minLength: 5, maxLength: 50 }),
  organizationId: Type.String({ examples: ['de.acme'] }),
  secret: Type.String({ minLength: 10, maxLength: 500 }),
})

export type ApiKeyCreationRequest = Static<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = Type.Object({
  active: Type.Boolean({ description: 'Whether this API key is active', examples: [true] }),
  createdAt: Type.Integer({
    description: 'The UTC unix timestamp of when this api key has been created',
    examples: [1517232722],
  }),
  createdBy: Type.String({ examples: ['user123'] }),
  key: Type.String({
    description: 'The api key identifier',
    examples: ['39978f49-6ff1-4147-bf0f-9910185084b7'],
  }),
  label: Type.String({ description: 'The label / name of the api key', examples: ['My Api Key'] }),
  organizationId: Type.String({
    description: 'The organization namespace this api key belongs to',
    examples: ['de.acme'],
  }),
})

export type ApiKeyPresentation = Static<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = Type.Object({
  id4nAssociated: Type.Boolean(),
  privilege: Type.String(),
})

export type ApiKeyPrivilege = Static<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = Type.Object({
  allowsBillableOperations: Type.Optional(Type.Boolean()),
  helpText: Type.Optional(Type.String()),
  id4nAssociated: Type.Boolean(),
  name: Type.String(),
})

export type ApiKeyPrivilegeInfo = Static<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = Type.Object({
  branch: Type.Optional(Type.String()),
  commitTime: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  productionMode: Type.Optional(Type.Boolean()),
  revision: Type.Optional(Type.String()),
  version: Type.Optional(Type.String()),
})

export type AppInfoPresentation = Static<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = Type.Object({
  amount: Type.Integer(),
  count: Type.Number(),
  description: Type.String(),
  service: Type.String(),
  singlePrice: Type.Number(),
  sum: Type.Number(),
  unit: Type.String(),
})

export type BillingPosition = Static<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique id of the changelog entry',
        examples: ['e100123'],
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'The message as template or rendered as plain text',
        examples: ['User {{&user}} has changed the title of {{&object}}'],
        readOnly: true,
      }),
    ),
    messageProperties: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description:
          'The values of the properties in the message. May be nested as object with a value field ',
        examples: [{ object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } }],
        readOnly: true,
      }),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        description: 'The UTC unix timestamp when this change occurred',
        examples: [1517232722],
        readOnly: true,
      }),
    ),
  },
  { description: 'A changelog entry' },
)

export type ChangeLogEntry = Static<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = Type.Object({
  roles: Type.Optional(Type.Array(Type.String())),
})

export type ChangeRoleRequest = Static<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = Type.Object({
  password: Type.String({ minLength: 8, maxLength: 99 }),
  username: Type.String({ pattern: '[a-zA-Z0-9_.-]{6,50}' }),
  verificationToken: Type.String(),
})

export type CompleteUserRegistrationRequest = Static<typeof CompleteUserRegistrationRequestSchema>

export const CountrySchema = Type.Object({ code: Type.String(), name: Type.String() })

export type Country = Static<typeof CountrySchema>

export const CreateCollectionRequestSchema = Type.Object({
  label: Type.Optional(Type.String({ minLength: 5, maxLength: 128 })),
  length: Type.Integer({ minimum: 6, maximum: 255 }),
  organizationId: Type.String({ examples: ['de.acme'] }),
  type: Type.Union([
    Type.Literal('ROUTING_COLLECTION'),
    Type.Literal('LOGISTIC_COLLECTION'),
    Type.Literal('LABELLED_COLLECTION'),
  ]),
})

export type CreateCollectionRequest = Static<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'The total number of GUIDs to create',
      examples: [1],
    }),
    length: Type.Integer({
      minimum: 7,
      maximum: 255,
      description: 'The charactersequence length of the GUID',
      examples: [40],
    }),
    organizationId: Type.String({
      description:
        'The namespace of the organization where the generated GUIDs should be assigned.',
      examples: ['de.acme'],
    }),
  },
  { description: 'GUID creation information' },
)

export type CreateGuidRequest = Static<typeof CreateGuidRequestSchema>

export const VisibilitySchema = Type.Object({
  public: Type.Optional(
    Type.Boolean({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    }),
  ),
  sharedOrganizationIds: Type.Optional(
    Type.Array(Type.String(), {
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
  ),
})

export type Visibility = Static<typeof VisibilitySchema>

export const DocumentSchema = Type.Object({
  filename: Type.Optional(Type.String({ description: 'File Name', examples: ['publicInfo.pdf'] })),
  mimeType: Type.Optional(Type.String({ description: 'Mime Type', examples: ['text/plain'] })),
  ownerOrganizationId: Type.Optional(
    Type.String({
      description: "The organization's namespace which owns the document",
      examples: ['de.bluerain'],
      readOnly: true,
    }),
  ),
  visibility: Type.Optional(VisibilitySchema),
})

export type Document = Static<typeof DocumentSchema>

export const VisibilityUpdateSchema = Type.Object({
  public: Type.Optional(
    Type.Boolean({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    }),
  ),
  sharedWithOrganizationIds: Type.Optional(
    Type.Array(Type.String(), {
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
  ),
})

export type VisibilityUpdate = Static<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = Type.Object({
  filename: Type.Optional(Type.String({ description: 'File Name', examples: ['publicInfo.pdf'] })),
  mimeType: Type.Optional(Type.String({ description: 'Mime Type', examples: ['text/plain'] })),
  visibility: Type.Optional(VisibilityUpdateSchema),
})

export type DocumentUpdate = Static<typeof DocumentUpdateSchema>

export const GuidSchema = Type.Object({
  createdTimestamp: Type.Optional(
    Type.Integer({
      description: 'The UTC unix timestamp of when this GUID has been created',
      examples: [1517232722],
      readOnly: true,
    }),
  ),
  holderOrganizationId: Type.Optional(
    Type.String({ description: 'Organization namespace of the GUID holder', readOnly: true }),
  ),
  id4n: Type.Optional(
    Type.String({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true }),
  ),
  ownerOrganizationId: Type.Optional(
    Type.String({ description: 'Organization namespace of the GUID owner', readOnly: true }),
  ),
  physicalState: Type.Optional(
    Type.Union([Type.Literal('UNATTACHED'), Type.Literal('ATTACHED'), Type.Literal('DETACHED')], {
      description: 'Physical attachment state of the GUID',
    }),
  ),
  properties: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    }),
  ),
})

export type Guid = Static<typeof GuidSchema>

export const GuidAliasSchema = Type.Object({
  alias: Type.String({
    minLength: 1,
    maxLength: 255,
    description: 'An alias',
    examples: ['alias'],
  }),
})

export type GuidAlias = Static<typeof GuidAliasSchema>

export const GuidCollectionSchema = Type.Object({
  createdTimestamp: Type.Optional(
    Type.Integer({
      description: 'The UTC unix timestamp of when this collection has been created',
      readOnly: true,
    }),
  ),
  holderOrganizationId: Type.Optional(
    Type.String({ description: 'Organization namespace of the holder of the collection' }),
  ),
  id4n: Type.Optional(Type.String({ description: 'The ID', readOnly: true })),
  label: Type.Optional(Type.String({ minLength: 5, maxLength: 128 })),
  ownerOrganizationId: Type.Optional(
    Type.String({ description: 'Organization namespace of the collection owner', readOnly: true }),
  ),
  physicalState: Type.Optional(
    Type.Union([Type.Literal('UNATTACHED'), Type.Literal('ATTACHED'), Type.Literal('DETACHED')], {
      description: 'Physical attachment state of the collection',
    }),
  ),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('ROUTING_COLLECTION'),
        Type.Literal('LOGISTIC_COLLECTION'),
        Type.Literal('LABELLED_COLLECTION'),
      ],
      { readOnly: true },
    ),
  ),
})

export type GuidCollection = Static<typeof GuidCollectionSchema>

export const HistoryItemSchema = Type.Object(
  {
    additionalProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'History items custom additional properties',
      }),
    ),
    organizationId: Type.String({
      description: 'Originator of the history item',
      examples: ['org.acme'],
    }),
    ownerOrganizationId: Type.Optional(
      Type.String({
        description: 'Owner of the history item',
        examples: ['de.bluerain'],
        readOnly: true,
      }),
    ),
    sequenceId: Type.Optional(
      Type.Integer({
        description:
          'Forms the primary key of the history item together with the GUID and the organizationId',
        examples: [9784],
        readOnly: true,
      }),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        description: 'History item timestamp',
        examples: [1517232722],
        readOnly: true,
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('CREATED'),
        Type.Literal('DESTROYED'),
        Type.Literal('RECYCLED'),
        Type.Literal('SHIPMENT_PREPARED'),
        Type.Literal('STORED'),
        Type.Literal('RETRIEVED_FROM_STORAGE'),
        Type.Literal('PACKAGED'),
        Type.Literal('DISPATCHED'),
        Type.Literal('RECEIVED'),
        Type.Literal('DELIVERY_REFUSED'),
        Type.Literal('REPROCESSING_STARTED'),
        Type.Literal('REPROCESSING_STEP_STARTED'),
        Type.Literal('REPROCESSING_STEP_CANCELLED'),
        Type.Literal('REPROCESSING_STEP_FINISHED'),
        Type.Literal('REPROCESSING_CANCELLED'),
        Type.Literal('REPROCESSING_FINISHED'),
        Type.Literal('DISASSEMBLED'),
        Type.Literal('MAINTENANCE_STARTED'),
        Type.Literal('MAINTENANCE_STEP_STARTED'),
        Type.Literal('MAINTENANCE_STEP_CANCELLED'),
        Type.Literal('MAINTENANCE_STEP_FINISHED'),
        Type.Literal('MAINTENANCE_CANCELLED'),
        Type.Literal('MAINTENANCE_FINISHED'),
        Type.Literal('PRODUCTION_STARTED'),
        Type.Literal('PRODUCTION_CANCELLED'),
        Type.Literal('PRODUCTION_FINISHED'),
        Type.Literal('PRODUCTION_STEP_STARTED'),
        Type.Literal('PRODUCTION_STEP_CANCELLED'),
        Type.Literal('PRODUCTION_STEP_FINISHED'),
        Type.Literal('QUALITY_CHECK_PERFORMED'),
      ],
      { description: 'Type of the history item', examples: ['DISPATCHED'] },
    ),
    visibility: Type.Optional(VisibilitySchema),
  },
  { description: 'GUID history item' },
)

export type HistoryItem = Static<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = Type.Object(
  {
    organizationId: Type.Optional(
      Type.String({
        description:
          'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
        examples: ['de.acme'],
      }),
    ),
    visibility: Type.Optional(VisibilitySchema),
  },
  { description: 'GUID history item update (diff patch)' },
)

export type HistoryItemUpdate = Static<typeof HistoryItemUpdateSchema>

export const Id4nSchema = Type.Object({
  id4n: Type.Optional(Type.String({ description: 'The ID', examples: ['3THvgrWxqgTFC4'] })),
})

export type Id4n = Static<typeof Id4nSchema>

export const Id4nPresentationSchema = Type.Object({
  createdTimestamp: Type.Optional(
    Type.Integer({
      description: 'The UTC unix timestamp of when this ID has been created',
      examples: [1517232722],
      readOnly: true,
    }),
  ),
  holderOrganizationId: Type.Optional(
    Type.String({
      description: 'Organization namespace of the holder of the ID',
      examples: ['de.example'],
      readOnly: true,
    }),
  ),
  id4n: Type.Optional(
    Type.String({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true }),
  ),
  label: Type.Optional(Type.String({ readOnly: true })),
  ownerOrganizationId: Type.Optional(
    Type.String({
      description: 'Organization namespace of the ID owner',
      examples: ['org.acme'],
      readOnly: true,
    }),
  ),
  properties: Type.Optional(
    Type.Record(Type.String(), Type.String(), {
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    }),
  ),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('GUID'),
        Type.Literal('ROUTING_COLLECTION'),
        Type.Literal('LOGISTIC_COLLECTION'),
        Type.Literal('LABELLED_COLLECTION'),
      ],
      { description: 'The type of ID', readOnly: true },
    ),
  ),
})

export type Id4nPresentation = Static<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = Type.Object(
  {
    id4n: Type.Optional(Type.String({ description: 'The ID4n' })),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The properties of the ID4n' }),
    ),
  },
  { description: 'An id4n with its properties' },
)

export type Id4nProperties = Static<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = Type.Object(
  { codes: Type.Optional(Type.Array(Type.String(), { description: 'A list of GS1/MAPP codes.' })) },
  { description: 'A list of GS1/MAPP codes' },
)

export type ListOfGS1s = Static<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = Type.Object(
  {
    listOfGS1s: ListOfGS1sSchema,
    organizationId: Type.String({
      description: 'The organization where the GS1/Mapp code is imported.',
      examples: ['de.acme'],
    }),
  },
  { description: 'GS1/MAPP codes import information' },
)

export type ImportGS1CodesRequest = Static<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = Type.Object(
  {
    list: Type.Optional(
      Type.Array(Id4nPropertiesSchema, {
        description: 'A list containing the id4n with its properties.',
      }),
    ),
  },
  { description: 'A list of id4n properties' },
)

export type ListOfId4nProperties = Static<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = Type.Object(
  { id4ns: Type.Optional(Type.Array(Type.String(), { description: 'A list of id4ns.' })) },
  { description: 'A list of id4ns' },
)

export type ListOfId4ns = Static<typeof ListOfId4nsSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the organization ( Deprecated: Use namespace instead. )',
        examples: [100],
        readOnly: true,
      }),
    ),
    logoURL: Type.Optional(
      Type.String({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      }),
    ),
    name: Type.String({
      minLength: 3,
      maxLength: 254,
      description: 'The name of the organization',
      examples: ['ACME Inc.'],
    }),
    namespace: Type.String({
      minLength: 3,
      maxLength: 255,
      description: 'The namespace of the organization',
      examples: ['de.acme'],
    }),
  },
  { description: 'An organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationAddressSchema = Type.Object({
  city: Type.String({ minLength: 2, maxLength: 99, examples: ['MyCity'] }),
  companyName: Type.Optional(
    Type.String({ minLength: 0, maxLength: 254, examples: ['ACME Inc.'] }),
  ),
  countryCode: Type.String({
    minLength: 0,
    maxLength: 2,
    description: 'The ISO 3166 two-letter country code',
    examples: ['DE'],
  }),
  countryName: Type.Optional(
    Type.String({ description: 'The country name', examples: ['Germany'], readOnly: true }),
  ),
  firstname: Type.String({ minLength: 0, maxLength: 255, examples: ['Max'] }),
  lastname: Type.String({ minLength: 0, maxLength: 255, examples: ['Muster'] }),
  postCode: Type.String({ minLength: 2, maxLength: 40, examples: [12345] }),
  street: Type.String({ minLength: 3, maxLength: 254, examples: ['Examplestreet 1'] }),
  telephone: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 99,
      description: 'The telephone number e.g.',
      examples: ['+49 8088 12345'],
    }),
  ),
})

export type OrganizationAddress = Static<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 254,
        description: 'The name of the organization',
        examples: ['ACME Inc.'],
      }),
    ),
  },
  { description: 'An organization' },
)

export type OrganizationUpdate = Static<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = Type.Object({
  email: Type.Optional(Type.String()),
  roles: Type.Array(Type.String()),
  userName: Type.Optional(Type.String()),
})

export type OrganizationUserInvitation = Static<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = Type.Object({
  invitations: Type.Array(OrganizationUserInvitationSchema),
})

export type OrganizationUserInvitationListRequest = Static<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = Type.Object({
  elements: Type.Array(ApiKeyPresentationSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfApiKeyPresentation = Static<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = Type.Object({
  elements: Type.Array(ApiKeyPrivilegeSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfApiKeyPrivilege = Static<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = Type.Object({
  elements: Type.Array(ApiKeyPrivilegeInfoSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfApiKeyPrivilegeInfo = Static<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = Type.Object({
  elements: Type.Array(ChangeLogEntrySchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfChangeLogEntry = Static<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = Type.Object({
  elements: Type.Array(CountrySchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfCountry = Static<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = Type.Object({
  elements: Type.Array(DocumentSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfDocument = Static<typeof PaginatedResponseOfDocumentSchema>

export const PaginatedResponseOfGuidSchema = Type.Object({
  elements: Type.Array(GuidSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfGuid = Static<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = Type.Object({
  elements: Type.Array(GuidCollectionSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfGuidCollection = Static<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = Type.Object({
  elements: Type.Array(HistoryItemSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfHistoryItem = Static<typeof PaginatedResponseOfHistoryItemSchema>

export const PaginatedResponseOfId4nPresentationSchema = Type.Object({
  elements: Type.Array(Id4nPresentationSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfId4nPresentation = Static<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = Type.Object({
  elements: Type.Array(OrganizationSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfOrganization = Static<typeof PaginatedResponseOfOrganizationSchema>

export const PartnerOrganizationSchema = Type.Object(
  {
    logoURL: Type.Optional(
      Type.String({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 254,
        description: 'The name of the organization',
        examples: ['ACME Inc.'],
        readOnly: true,
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 255,
        description: 'The namespace of the organization',
        examples: ['de.acme'],
        readOnly: true,
      }),
    ),
  },
  { description: 'A partner organization' },
)

export type PartnerOrganization = Static<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = Type.Object({
  elements: Type.Array(PartnerOrganizationSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfPartnerOrganization = Static<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = Type.Object({
  name: Type.Optional(Type.String()),
  privileges: Type.Optional(Type.Array(Type.String())),
})

export type Role = Static<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = Type.Object({
  elements: Type.Array(RoleSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfRole = Static<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = Type.Object({
  id: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
})

export type UserPresentation = Static<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = Type.Object({
  elements: Type.Array(UserPresentationSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfUserPresentation = Static<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = Type.Object({
  roles: Type.Optional(Type.Array(Type.String())),
  user: Type.Optional(UserPresentationSchema),
})

export type UserRoles = Static<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = Type.Object({
  elements: Type.Array(UserRolesSchema),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfUserRoles = Static<typeof PaginatedResponseOfUserRolesSchema>

export const PaginatedResponseOfstringSchema = Type.Object({
  elements: Type.Array(Type.String()),
  limit: Type.Integer({ description: 'The number of returned elements', examples: [100] }),
  offset: Type.Integer({ description: 'Starting with the n-th element', examples: [0] }),
  total: Type.Optional(
    Type.Integer({ description: 'The total number of elements', examples: [200] }),
  ),
})

export type PaginatedResponseOfstring = Static<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = Type.Object({ username: Type.String() })

export type PasswordResetRequest = Static<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = Type.Object({
  password: Type.String(),
  token: Type.String(),
})

export type PasswordResetVerificationRequest = Static<typeof PasswordResetVerificationRequestSchema>

export const PublicImagePresentationSchema = Type.Object({
  uri: Type.Optional(
    Type.String({
      description: 'The uri/url of the image',
      examples: ['/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc'],
      readOnly: true,
    }),
  ),
})

export type PublicImagePresentation = Static<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = Type.Object({
  active: Type.Boolean({ examples: [true] }),
  id: Type.String({ examples: ['<default>'] }),
  waitingMessages: Type.Optional(
    Type.Integer({ description: 'The count of queued messages', examples: [true] }),
  ),
})

export type QueuePresentation = Static<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = Type.Object({
  active: Type.Optional(
    Type.Boolean({
      description: 'If this value is set to false the queue will be deleted.',
      examples: [true],
    }),
  ),
  id: Type.Optional(Type.String({ examples: ['<default>'] })),
  purgeQueue: Type.Optional(
    Type.Boolean({
      description: 'Set this value to true if you want to purge the queue.',
      examples: [false],
    }),
  ),
})

export type QueueUpdateRequest = Static<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = Type.Object({ token: Type.String() })

export type RegistrationVerificationTokenPresentation = Static<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = Type.Object({ privilege: Type.String() })

export type RemoveApiKeyPrivilegeRequest = Static<typeof RemoveApiKeyPrivilegeRequestSchema>

export const RemovePartnerRequestSchema = Type.Object({
  organizationId: Type.String({
    description: 'The namespace of the partner organization to remove',
    examples: ['org.acme'],
  }),
})

export type RemovePartnerRequest = Static<typeof RemovePartnerRequestSchema>

export const RouteSchema = Type.Object({
  params: Type.Record(Type.String(), Type.String()),
  priority: Type.Optional(Type.Integer()),
  public: Type.Boolean(),
  type: Type.String(),
  validUntil: Type.Optional(Type.Integer()),
})

export type Route = Static<typeof RouteSchema>

export const RoutingOptionsSchema = Type.Object({
  deleteOutdatedRoutes: Type.Optional(Type.Boolean()),
})

export type RoutingOptions = Static<typeof RoutingOptionsSchema>

export const RoutingFileSchema = Type.Object({
  options: Type.Optional(RoutingOptionsSchema),
  routes: Type.Array(RouteSchema),
})

export type RoutingFile = Static<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = Type.Object({
  organizationId: Type.Optional(Type.String()),
  routing: RoutingFileSchema,
})

export type RoutingFileRequest = Static<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = Type.Object({
  data: Type.Record(Type.String(), Type.String(), {
    description: 'Custom data in a map. You may use JSON content',
    examples: ['x = y'],
  }),
  name: Type.String({
    minLength: 1,
    maxLength: 255,
    description: 'The name of the message (organisation specific)',
    examples: ['<event name>'],
  }),
})

export type SendCustomMessage = Static<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = Type.Object({
  listing: Type.Record(Type.String(), Type.Number()),
})

export type ServiceCosts = Static<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = Type.Object({ message: Type.String() })

export type SimpleMessageResponse = Static<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = Type.Object({
  organizationId: Type.String({
    description:
      'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
    examples: ['de.id4i'],
  }),
})

export type TransferReceiveInfo = Static<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = Type.Object({
  holderOrganizationId: Type.Optional(
    Type.String({
      description: 'The current holder of the object',
      examples: ['de.id4i'],
      readOnly: true,
    }),
  ),
  keepOwnership: Type.Boolean({
    description: 'Keep the public ownership while transferring the object',
    examples: [true],
  }),
  openForClaims: Type.Boolean({
    description: 'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
    examples: [false],
  }),
  ownerOrganizationId: Type.Optional(
    Type.String({
      description: 'The current publicly visible owner of the object',
      examples: ['de.bluerain'],
      readOnly: true,
    }),
  ),
  recipientOrganizationIds: Type.Array(Type.String(), {
    description: 'Allow only these organizations to obtain this object',
    examples: [['de.acme', 'com.porsche', 'de.bluerain']],
  }),
})

export type TransferSendInfo = Static<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = Type.Object({
  email: Type.String(),
  password: Type.String({ minLength: 8, maxLength: 99 }),
  username: Type.String({ pattern: '[a-zA-Z0-9_.-]{6,50}' }),
})

export type UserRegistrationRequest = Static<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = Type.Object({
  email: Type.Optional(Type.String()),
  id: Type.Integer(),
  message: Type.Optional(Type.String()),
  username: Type.Optional(Type.String()),
})

export type UserRegistrationResponse = Static<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = Type.Object({
  aliases: Type.Optional(Type.Record(Type.String(), Type.String())),
  organization: Type.Optional(OrganizationSchema),
  organizationAddress: Type.Optional(OrganizationAddressSchema),
})

export type WhoIsResponse = Static<typeof WhoIsResponseSchema>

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
    'multipart/form-data': {
      schema: Type.Object({ content: Type.String({ description: 'content' }) }),
    },
  },
  required: true,
}
