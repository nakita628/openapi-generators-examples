import { t } from 'elysia'

export const AccountCredentialsSchema = t.Object(
  { login: t.Optional(t.String()), password: t.Optional(t.String()) },
  { title: 'AccountCredentials' },
)

export const AddApiKeyPrivilegeRequestSchema = t.Object(
  { privilege: t.String() },
  { title: 'AddApiKeyPrivilegeRequest' },
)

export const AddPartnerRequestSchema = t.Object(
  {
    organizationId: t.String({
      example: 'org.acme',
      description: 'The namespace of the partner organization to add',
    }),
  },
  { title: 'AddPartnerRequest' },
)

export const ApiErrorSchema = t.Recursive((Self) =>
  t.Object(
    {
      code: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      errorId: t.String(),
      errorList: t.Array(Self),
      message: t.String(),
    },
    { title: 'ApiError' },
  ),
)

export const ApiKeyChangeRequestSchema = t.Object(
  { active: t.Optional(t.Boolean()), newLabel: t.String({ minLength: 5, maxLength: 50 }) },
  { title: 'ApiKeyChangeRequest' },
)

export const ApiKeyCreationRequestSchema = t.Object(
  {
    label: t.String({ minLength: 5, maxLength: 50 }),
    organizationId: t.String({ example: 'de.acme' }),
    secret: t.String({ minLength: 10, maxLength: 500 }),
  },
  { title: 'ApiKeyCreationRequest' },
)

export const ApiKeyPresentationSchema = t.Object(
  {
    active: t.Boolean({ example: true, description: 'Whether this API key is active' }),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1517232722,
      description: 'The UTC unix timestamp of when this api key has been created',
    }),
    createdBy: t.String({ example: 'user123' }),
    key: t.String({
      example: '39978f49-6ff1-4147-bf0f-9910185084b7',
      description: 'The api key identifier',
    }),
    label: t.String({ example: 'My Api Key', description: 'The label / name of the api key' }),
    organizationId: t.String({
      example: 'de.acme',
      description: 'The organization namespace this api key belongs to',
    }),
  },
  { title: 'ApiKeyPresentation' },
)

export const ApiKeyPrivilegeSchema = t.Object(
  { id4nAssociated: t.Boolean(), privilege: t.String() },
  { title: 'ApiKeyPrivilege' },
)

export const ApiKeyPrivilegeInfoSchema = t.Object(
  {
    allowsBillableOperations: t.Optional(t.Boolean()),
    helpText: t.Optional(t.String()),
    id4nAssociated: t.Boolean(),
    name: t.String(),
  },
  { title: 'ApiKeyPrivilegeInfo' },
)

export const AppInfoPresentationSchema = t.Object(
  {
    branch: t.Optional(t.String()),
    commitTime: t.Optional(t.String()),
    name: t.Optional(t.String()),
    productionMode: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
    version: t.Optional(t.String()),
  },
  { title: 'AppInfoPresentation' },
)

export const BillingPositionSchema = t.Object(
  {
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    count: t.Number(),
    description: t.String(),
    service: t.String(),
    singlePrice: t.Number(),
    sum: t.Number(),
    unit: t.String(),
  },
  { title: 'BillingPosition' },
)

export const ChangeLogEntrySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'e100123',
        description: 'The unique id of the changelog entry',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        example: 'User {{&user}} has changed the title of {{&object}}',
        description: 'The message as template or rendered as plain text',
        readOnly: true,
      }),
    ),
    messageProperties: t.ReadonlyOptional(
      t.Record(t.String(), t.Object({}), {
        example: { object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } },
        description:
          'The values of the properties in the message. May be nested as object with a value field ',
        readOnly: true,
      }),
    ),
    timestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1517232722,
        description: 'The UTC unix timestamp when this change occurred',
        readOnly: true,
      }),
    ),
  },
  { title: 'ChangeLogEntry', description: 'A changelog entry' },
)

export const ChangeRoleRequestSchema = t.Object(
  { roles: t.Optional(t.Array(t.String())) },
  { title: 'ChangeRoleRequest' },
)

export const CompleteUserRegistrationRequestSchema = t.Object(
  {
    password: t.String({ minLength: 8, maxLength: 99 }),
    username: t.String({ pattern: '[a-zA-Z0-9_.-]{6,50}' }),
    verificationToken: t.String(),
  },
  { title: 'CompleteUserRegistrationRequest' },
)

export const CountrySchema = t.Object({ code: t.String(), name: t.String() }, { title: 'Country' })

export const CreateCollectionRequestSchema = t.Object(
  {
    label: t.Optional(t.String({ minLength: 5, maxLength: 128 })),
    length: t.Integer({ format: 'int32', minimum: 6, maximum: 255 }),
    organizationId: t.String({ example: 'de.acme' }),
    type: t.UnionEnum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'], {
      default: undefined,
    }),
  },
  { title: 'CreateCollectionRequest' },
)

export const CreateGuidRequestSchema = t.Object(
  {
    count: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 1000,
      example: 1,
      description: 'The total number of GUIDs to create',
    }),
    length: t.Integer({
      format: 'int32',
      minimum: 7,
      maximum: 255,
      example: 40,
      description: 'The charactersequence length of the GUID',
    }),
    organizationId: t.String({
      example: 'de.acme',
      description:
        'The namespace of the organization where the generated GUIDs should be assigned.',
    }),
  },
  { title: 'CreateGuidRequest', description: 'GUID creation information' },
)

export const VisibilitySchema = t.Object(
  {
    public: t.Optional(
      t.Boolean({
        example: true,
        description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      }),
    ),
    sharedOrganizationIds: t.Optional(
      t.Array(t.String(), {
        example: ['de.acme', 'com.porsche', 'de.bluerain'],
        description: 'Document is readable by these organizations (independend of ID4N ownership)',
      }),
    ),
  },
  { title: 'Visibility' },
)

export const DocumentSchema = t.Object(
  {
    filename: t.Optional(t.String({ example: 'publicInfo.pdf', description: 'File Name' })),
    mimeType: t.Optional(t.String({ example: 'text/plain', description: 'Mime Type' })),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'de.bluerain',
        description: "The organization's namespace which owns the document",
        readOnly: true,
      }),
    ),
    visibility: t.Optional(VisibilitySchema),
  },
  { title: 'Document' },
)

export const VisibilityUpdateSchema = t.Object(
  {
    public: t.Optional(
      t.Boolean({
        example: true,
        description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      }),
    ),
    sharedWithOrganizationIds: t.Optional(
      t.Array(t.String(), {
        example: ['de.acme', 'com.porsche', 'de.bluerain'],
        description: 'Document is readable by these organizations (independend of ID4N ownership)',
      }),
    ),
  },
  { title: 'VisibilityUpdate' },
)

export const DocumentUpdateSchema = t.Object(
  {
    filename: t.Optional(t.String({ example: 'publicInfo.pdf', description: 'File Name' })),
    mimeType: t.Optional(t.String({ example: 'text/plain', description: 'Mime Type' })),
    visibility: t.Optional(VisibilityUpdateSchema),
  },
  { title: 'DocumentUpdate' },
)

export const GuidSchema = t.Object(
  {
    createdTimestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1517232722,
        description: 'The UTC unix timestamp of when this GUID has been created',
        readOnly: true,
      }),
    ),
    holderOrganizationId: t.ReadonlyOptional(
      t.String({ description: 'Organization namespace of the GUID holder', readOnly: true }),
    ),
    id4n: t.ReadonlyOptional(
      t.String({ example: '3THvgrWxqgTFC4', description: 'The ID', readOnly: true }),
    ),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({ description: 'Organization namespace of the GUID owner', readOnly: true }),
    ),
    physicalState: t.Optional(
      t.UnionEnum(['UNATTACHED', 'ATTACHED', 'DETACHED'], {
        description: 'Physical attachment state of the GUID',
        default: undefined,
      }),
    ),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        example: 'de.example',
        description: 'The properties of the organization',
        readOnly: true,
      }),
    ),
  },
  { title: 'Guid' },
)

export const GuidAliasSchema = t.Object(
  { alias: t.String({ minLength: 1, maxLength: 255, example: 'alias', description: 'An alias' }) },
  { title: 'GuidAlias' },
)

export const GuidCollectionSchema = t.Object(
  {
    createdTimestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The UTC unix timestamp of when this collection has been created',
        readOnly: true,
      }),
    ),
    holderOrganizationId: t.Optional(
      t.String({ description: 'Organization namespace of the holder of the collection' }),
    ),
    id4n: t.ReadonlyOptional(t.String({ description: 'The ID', readOnly: true })),
    label: t.Optional(t.String({ minLength: 5, maxLength: 128 })),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({ description: 'Organization namespace of the collection owner', readOnly: true }),
    ),
    physicalState: t.Optional(
      t.UnionEnum(['UNATTACHED', 'ATTACHED', 'DETACHED'], {
        description: 'Physical attachment state of the collection',
        default: undefined,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'], {
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'GuidCollection' },
)

export const HistoryItemSchema = t.Object(
  {
    additionalProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'History items custom additional properties',
      }),
    ),
    organizationId: t.String({
      example: 'org.acme',
      description: 'Originator of the history item',
    }),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'de.bluerain',
        description: 'Owner of the history item',
        readOnly: true,
      }),
    ),
    sequenceId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 9784,
        description:
          'Forms the primary key of the history item together with the GUID and the organizationId',
        readOnly: true,
      }),
    ),
    timestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1517232722,
        description: 'History item timestamp',
        readOnly: true,
      }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      { example: 'DISPATCHED', description: 'Type of the history item', default: undefined },
    ),
    visibility: t.Optional(VisibilitySchema),
  },
  { title: 'HistoryItem', description: 'GUID history item' },
)

export const HistoryItemUpdateSchema = t.Object(
  {
    organizationId: t.Optional(
      t.String({
        example: 'de.acme',
        description:
          'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
      }),
    ),
    visibility: t.Optional(VisibilitySchema),
  },
  { title: 'HistoryItemUpdate', description: 'GUID history item update (diff patch)' },
)

export const Id4nSchema = t.Object(
  { id4n: t.Optional(t.String({ example: '3THvgrWxqgTFC4', description: 'The ID' })) },
  { title: 'Id4n' },
)

export const Id4nPresentationSchema = t.Object(
  {
    createdTimestamp: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1517232722,
        description: 'The UTC unix timestamp of when this ID has been created',
        readOnly: true,
      }),
    ),
    holderOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'de.example',
        description: 'Organization namespace of the holder of the ID',
        readOnly: true,
      }),
    ),
    id4n: t.ReadonlyOptional(
      t.String({ example: '3THvgrWxqgTFC4', description: 'The ID', readOnly: true }),
    ),
    label: t.ReadonlyOptional(t.String({ readOnly: true })),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'org.acme',
        description: 'Organization namespace of the ID owner',
        readOnly: true,
      }),
    ),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        example: 'de.example',
        description: 'The properties of the organization',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['GUID', 'ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'], {
        description: 'The type of ID',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'Id4nPresentation' },
)

export const Id4nPropertiesSchema = t.Object(
  {
    id4n: t.Optional(t.String({ description: 'The ID4n' })),
    properties: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The properties of the ID4n' }),
    ),
  },
  { title: 'Id4nProperties', description: 'An id4n with its properties' },
)

export const ListOfGS1sSchema = t.Object(
  { codes: t.Optional(t.Array(t.String(), { description: 'A list of GS1/MAPP codes.' })) },
  { title: 'ListOfGS1s', description: 'A list of GS1/MAPP codes' },
)

export const ImportGS1CodesRequestSchema = t.Object(
  {
    listOfGS1s: ListOfGS1sSchema,
    organizationId: t.String({
      example: 'de.acme',
      description: 'The organization where the GS1/Mapp code is imported.',
    }),
  },
  { title: 'ImportGS1CodesRequest', description: 'GS1/MAPP codes import information' },
)

export const ListOfId4nPropertiesSchema = t.Object(
  {
    list: t.Optional(
      t.Array(Id4nPropertiesSchema, {
        description: 'A list containing the id4n with its properties.',
      }),
    ),
  },
  { title: 'ListOfId4nProperties', description: 'A list of id4n properties' },
)

export const ListOfId4nsSchema = t.Object(
  { id4ns: t.Optional(t.Array(t.String(), { description: 'A list of id4ns.' })) },
  { title: 'ListOfId4ns', description: 'A list of id4ns' },
)

export const OrganizationSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'The id of the organization ( Deprecated: Use namespace instead. )',
        readOnly: true,
      }),
    ),
    logoURL: t.ReadonlyOptional(
      t.String({
        example: '/api/v1/public/images/abcdef',
        description: 'URL to a logo of the organization',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 3,
      maxLength: 254,
      example: 'ACME Inc.',
      description: 'The name of the organization',
    }),
    namespace: t.String({
      minLength: 3,
      maxLength: 255,
      example: 'de.acme',
      description: 'The namespace of the organization',
    }),
  },
  { title: 'Organization', description: 'An organization' },
)

export const OrganizationAddressSchema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 99, example: 'MyCity' }),
    companyName: t.Optional(t.String({ minLength: 0, maxLength: 254, example: 'ACME Inc.' })),
    countryCode: t.String({
      minLength: 0,
      maxLength: 2,
      example: 'DE',
      description: 'The ISO 3166 two-letter country code',
    }),
    countryName: t.ReadonlyOptional(
      t.String({ example: 'Germany', description: 'The country name', readOnly: true }),
    ),
    firstname: t.String({ minLength: 0, maxLength: 255, example: 'Max' }),
    lastname: t.String({ minLength: 0, maxLength: 255, example: 'Muster' }),
    postCode: t.String({ minLength: 2, maxLength: 40, example: 12345 }),
    street: t.String({ minLength: 3, maxLength: 254, example: 'Examplestreet 1' }),
    telephone: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 99,
        example: '+49 8088 12345',
        description: 'The telephone number e.g.',
      }),
    ),
  },
  { title: 'OrganizationAddress' },
)

export const OrganizationUpdateSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 254,
        example: 'ACME Inc.',
        description: 'The name of the organization',
      }),
    ),
  },
  { title: 'OrganizationUpdate', description: 'An organization' },
)

export const OrganizationUserInvitationSchema = t.Object(
  { email: t.Optional(t.String()), roles: t.Array(t.String()), userName: t.Optional(t.String()) },
  { title: 'OrganizationUserInvitation' },
)

export const OrganizationUserInvitationListRequestSchema = t.Object(
  { invitations: t.Array(OrganizationUserInvitationSchema) },
  { title: 'OrganizationUserInvitationListRequest' },
)

export const PaginatedResponseOfApiKeyPresentationSchema = t.Object(
  {
    elements: t.Array(ApiKeyPresentationSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfApiKeyPresentation' },
)

export const PaginatedResponseOfApiKeyPrivilegeSchema = t.Object(
  {
    elements: t.Array(ApiKeyPrivilegeSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfApiKeyPrivilege' },
)

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = t.Object(
  {
    elements: t.Array(ApiKeyPrivilegeInfoSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfApiKeyPrivilegeInfo' },
)

export const PaginatedResponseOfChangeLogEntrySchema = t.Object(
  {
    elements: t.Array(ChangeLogEntrySchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfChangeLogEntry' },
)

export const PaginatedResponseOfCountrySchema = t.Object(
  {
    elements: t.Array(CountrySchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfCountry' },
)

export const PaginatedResponseOfDocumentSchema = t.Object(
  {
    elements: t.Array(DocumentSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfDocument' },
)

export const PaginatedResponseOfGuidSchema = t.Object(
  {
    elements: t.Array(GuidSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfGuid' },
)

export const PaginatedResponseOfGuidCollectionSchema = t.Object(
  {
    elements: t.Array(GuidCollectionSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfGuidCollection' },
)

export const PaginatedResponseOfHistoryItemSchema = t.Object(
  {
    elements: t.Array(HistoryItemSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfHistoryItem' },
)

export const PaginatedResponseOfId4nPresentationSchema = t.Object(
  {
    elements: t.Array(Id4nPresentationSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfId4nPresentation' },
)

export const PaginatedResponseOfOrganizationSchema = t.Object(
  {
    elements: t.Array(OrganizationSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfOrganization' },
)

export const PartnerOrganizationSchema = t.Object(
  {
    logoURL: t.ReadonlyOptional(
      t.String({
        example: '/api/v1/public/images/abcdef',
        description: 'URL to a logo of the organization',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        minLength: 3,
        maxLength: 254,
        example: 'ACME Inc.',
        description: 'The name of the organization',
        readOnly: true,
      }),
    ),
    namespace: t.ReadonlyOptional(
      t.String({
        minLength: 3,
        maxLength: 255,
        example: 'de.acme',
        description: 'The namespace of the organization',
        readOnly: true,
      }),
    ),
  },
  { title: 'PartnerOrganization', description: 'A partner organization' },
)

export const PaginatedResponseOfPartnerOrganizationSchema = t.Object(
  {
    elements: t.Array(PartnerOrganizationSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfPartnerOrganization' },
)

export const RoleSchema = t.Object(
  { name: t.Optional(t.String()), privileges: t.Optional(t.Array(t.String())) },
  { title: 'Role' },
)

export const PaginatedResponseOfRoleSchema = t.Object(
  {
    elements: t.Array(RoleSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfRole' },
)

export const UserPresentationSchema = t.Object(
  { id: t.Optional(t.String()), name: t.Optional(t.String()) },
  { title: 'UserPresentation' },
)

export const PaginatedResponseOfUserPresentationSchema = t.Object(
  {
    elements: t.Array(UserPresentationSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfUserPresentation' },
)

export const UserRolesSchema = t.Object(
  { roles: t.Optional(t.Array(t.String())), user: t.Optional(UserPresentationSchema) },
  { title: 'UserRoles' },
)

export const PaginatedResponseOfUserRolesSchema = t.Object(
  {
    elements: t.Array(UserRolesSchema),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfUserRoles' },
)

export const PaginatedResponseOfstringSchema = t.Object(
  {
    elements: t.Array(t.String()),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 100,
      description: 'The number of returned elements',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Starting with the n-th element',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'The total number of elements',
      }),
    ),
  },
  { title: 'PaginatedResponseOfstring' },
)

export const PasswordResetRequestSchema = t.Object(
  { username: t.String() },
  { title: 'PasswordResetRequest' },
)

export const PasswordResetVerificationRequestSchema = t.Object(
  { password: t.String(), token: t.String() },
  { title: 'PasswordResetVerificationRequest' },
)

export const PublicImagePresentationSchema = t.Object(
  {
    uri: t.ReadonlyOptional(
      t.String({
        example: '/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc',
        description: 'The uri/url of the image',
        readOnly: true,
      }),
    ),
  },
  { title: 'PublicImagePresentation' },
)

export const QueuePresentationSchema = t.Object(
  {
    active: t.Boolean({ example: true }),
    id: t.String({ example: '<default>' }),
    waitingMessages: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: true,
        description: 'The count of queued messages',
      }),
    ),
  },
  { title: 'QueuePresentation' },
)

export const QueueUpdateRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        example: true,
        description: 'If this value is set to false the queue will be deleted.',
      }),
    ),
    id: t.Optional(t.String({ example: '<default>' })),
    purgeQueue: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set this value to true if you want to purge the queue.',
      }),
    ),
  },
  { title: 'QueueUpdateRequest' },
)

export const RegistrationVerificationTokenPresentationSchema = t.Object(
  { token: t.String() },
  { title: 'RegistrationVerificationTokenPresentation' },
)

export const RemoveApiKeyPrivilegeRequestSchema = t.Object(
  { privilege: t.String() },
  { title: 'RemoveApiKeyPrivilegeRequest' },
)

export const RemovePartnerRequestSchema = t.Object(
  {
    organizationId: t.String({
      example: 'org.acme',
      description: 'The namespace of the partner organization to remove',
    }),
  },
  { title: 'RemovePartnerRequest' },
)

export const RouteSchema = t.Object(
  {
    params: t.Record(t.String(), t.String()),
    priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    public: t.Boolean(),
    type: t.String(),
    validUntil: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { title: 'Route' },
)

export const RoutingOptionsSchema = t.Object(
  { deleteOutdatedRoutes: t.Optional(t.Boolean()) },
  { title: 'RoutingOptions' },
)

export const RoutingFileSchema = t.Object(
  { options: t.Optional(RoutingOptionsSchema), routes: t.Array(RouteSchema) },
  { title: 'RoutingFile' },
)

export const RoutingFileRequestSchema = t.Object(
  { organizationId: t.Optional(t.String()), routing: RoutingFileSchema },
  { title: 'RoutingFileRequest' },
)

export const SendCustomMessageSchema = t.Object(
  {
    data: t.Record(t.String(), t.String(), {
      example: 'x = y',
      description: 'Custom data in a map. You may use JSON content',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: '<event name>',
      description: 'The name of the message (organisation specific)',
    }),
  },
  { title: 'SendCustomMessage' },
)

export const ServiceCostsSchema = t.Object(
  { listing: t.Record(t.String(), t.Number()) },
  { title: 'ServiceCosts' },
)

export const SimpleMessageResponseSchema = t.Object(
  { message: t.String() },
  { title: 'SimpleMessageResponse' },
)

export const TransferReceiveInfoSchema = t.Object(
  {
    organizationId: t.String({
      example: 'de.id4i',
      description:
        'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
    }),
  },
  { title: 'TransferReceiveInfo' },
)

export const TransferSendInfoSchema = t.Object(
  {
    holderOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'de.id4i',
        description: 'The current holder of the object',
        readOnly: true,
      }),
    ),
    keepOwnership: t.Boolean({
      example: true,
      description: 'Keep the public ownership while transferring the object',
    }),
    openForClaims: t.Boolean({
      example: false,
      description:
        'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
    }),
    ownerOrganizationId: t.ReadonlyOptional(
      t.String({
        example: 'de.bluerain',
        description: 'The current publicly visible owner of the object',
        readOnly: true,
      }),
    ),
    recipientOrganizationIds: t.Array(t.String(), {
      example: ['de.acme', 'com.porsche', 'de.bluerain'],
      description: 'Allow only these organizations to obtain this object',
    }),
  },
  { title: 'TransferSendInfo' },
)

export const UserRegistrationRequestSchema = t.Object(
  {
    email: t.String(),
    password: t.String({ minLength: 8, maxLength: 99 }),
    username: t.String({ pattern: '[a-zA-Z0-9_.-]{6,50}' }),
  },
  { title: 'UserRegistrationRequest' },
)

export const UserRegistrationResponseSchema = t.Object(
  {
    email: t.Optional(t.String()),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    message: t.Optional(t.String()),
    username: t.Optional(t.String()),
  },
  { title: 'UserRegistrationResponse' },
)

export const WhoIsResponseSchema = t.Object(
  {
    aliases: t.Optional(t.Record(t.String(), t.String())),
    organization: t.Optional(OrganizationSchema),
    organizationAddress: t.Optional(OrganizationAddressSchema),
  },
  { title: 'WhoIsResponse' },
)
