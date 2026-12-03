import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountCredentialsSchema = v.pipe(
  v.partial(v.object({ login: v.string(), password: v.string() })),
  v.metadata({ ref: 'AccountCredentials' }),
)

export type AccountCredentials = v.InferOutput<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = v.pipe(
  v.object({ privilege: v.string() }),
  v.metadata({ ref: 'AddApiKeyPrivilegeRequest' }),
)

export type AddApiKeyPrivilegeRequest = v.InferOutput<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.description('The namespace of the partner organization to add'),
      v.metadata({ examples: ['org.acme'] }),
    ),
  }),
  v.metadata({ ref: 'AddPartnerRequest' }),
)

export type AddPartnerRequest = v.InferOutput<typeof AddPartnerRequestSchema>

type ApiErrorType = {
  code:
    | 'ERR_REGISTRATION_VERIFICATION_NO_TOKEN'
    | 'ERR_REGISTRATION_VERIFICATION_INVALID_TOKEN'
    | 'ERR_REGISTRATION_VERIFICATION_EXPIRED_TOKEN'
    | 'ERR_AUTHENTICATION_NO_TOKEN'
    | 'ERR_AUTHENTICATION_INVALID_TOKEN'
    | 'ERR_AUTHENTICATION_EXPIRED_TOKEN'
    | 'ERR_AUTHENTICATION_FAILED'
    | 'ERR_AUTHORIZATION_MISSING_PRIVILEGES'
    | 'ERR_AUTHORIZATION_FORBIDDEN'
    | 'ERR_AUTHORIZATION_REQUIRE_USER'
    | 'ERR_INPUT_VALIDATION_FAILED'
    | 'ERR_FIELD_INPUT_VALIDATION_FAILED'
    | 'ERR_VALIDATION_CONSTRAINT_FAILED'
    | 'ERR_INPUT_NOT_READABLE'
    | 'ERR_INVALID_INPUT_PARAMETER'
    | 'ERR_GUID_CREATION'
    | 'ERR_INVALID_ID4N_OBJECT_TYPE'
    | 'ERR_MISSING_BILLING_INFORMATION'
    | 'ERR_COLLECTION_UPDATE_DENIED'
    | 'ERR_ENTITY_NOT_FOUND'
    | 'ERR_ENTITY_TOO_BIG'
    | 'ERR_DUPLICATE'
    | 'ERR_INTERNAL'
    | 'ERR_UNKNOWN'
    | 'ERR_INVALID_ORGANIZATION_USERROLE'
    | 'ERR_ORGANIZATION_ROLE_INCONSISTENCY'
    | 'ERR_ORGANIZATION_NOT_DELETABLE'
    | 'ERR_USER_ALREADY_IN_ORGANIZATION'
    | 'ERR_USER_INVITATION_NEEDS_MINIMUM_ONE_ROLE'
    | 'ERR_USER_INVITATION_SPECIFY_EMAIL_OR_USERNAME'
    | 'ERR_USER_DEACTIVATED'
    | 'ERR_LANGUAGE_NOT_SUPPORTED'
    | 'ERR_EMAIL_MISSING_TEMPLATE_PARAM'
    | 'ERR_EMAIL_TEMPLATE_NOT_AVAILABLE'
    | 'ERR_EMAIL_PREPARATION_FAILED'
    | 'ERR_IMAGE_CONVERSION'
    | 'ERR_UPLOAD_TOO_LARGE'
    | 'ERR_INVALID_ALIAS_TYPE'
    | 'ERR_INVALID_URI_TEMPLATE'
    | 'ERR_INVALID_URI_TEMPLATE_VARIABLE'
    | 'ERR_INVALID_NAMESPACE'
    | 'ERR_INVALID_PROPERTY_KEY'
    | 'ERR_INVALID_FILTER'
    | 'ERR_NAMESPACE_ALREADY_EXISTS'
    | 'ERR_INSECURE_PASSWORD'
    | 'ERR_TRANSFER_DENIED'
    | 'ERR_INVALID_PHYSICAL_STATE'
    | 'ERR_INVALID_HISTORY_PROPERTY_NAMESPACE'
    | 'ERR_INVALID_HISTORY_PROPERTY_VALUE'
    | 'ERR_ORGA_CANNOT_BE_OWN_PARTNER'
    | 'ERR_INVALID_GS1_CODE'
    | 'ERR_INVALID_GS1_CHAR_IN_CODE'
    | 'ERR_INVALID_GS1_CODE_NOT_UNIQUE'
    | 'ERR_INVALID_GS1_GTIN'
    | 'ERR_GS1_CODE_CURRENTLY_UNSUPPORTED'
  errorId: string
  errorList: ApiErrorType[]
  message: string
}

export const ApiErrorSchema: v.GenericSchema<ApiErrorType> = v.pipe(
  v.object({
    code: v.picklist([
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
    ]),
    errorId: v.string(),
    errorList: v.array(v.lazy(() => ApiErrorSchema)),
    message: v.string(),
  }),
  v.metadata({ ref: 'ApiError' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = v.pipe(
  v.object({
    active: v.optional(v.boolean()),
    newLabel: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'ApiKeyChangeRequest' }),
)

export type ApiKeyChangeRequest = v.InferOutput<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = v.pipe(
  v.object({
    label: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
    organizationId: v.pipe(v.string(), v.metadata({ examples: ['de.acme'] })),
    secret: v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(500)),
  }),
  v.metadata({ ref: 'ApiKeyCreationRequest' }),
)

export type ApiKeyCreationRequest = v.InferOutput<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('Whether this API key is active'),
      v.metadata({ examples: [true] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The UTC unix timestamp of when this api key has been created'),
      v.metadata({ examples: [1517232722] }),
    ),
    createdBy: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
    key: v.pipe(
      v.string(),
      v.description('The api key identifier'),
      v.metadata({ examples: ['39978f49-6ff1-4147-bf0f-9910185084b7'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label / name of the api key'),
      v.metadata({ examples: ['My Api Key'] }),
    ),
    organizationId: v.pipe(
      v.string(),
      v.description('The organization namespace this api key belongs to'),
      v.metadata({ examples: ['de.acme'] }),
    ),
  }),
  v.metadata({ ref: 'ApiKeyPresentation' }),
)

export type ApiKeyPresentation = v.InferOutput<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = v.pipe(
  v.object({ id4nAssociated: v.boolean(), privilege: v.string() }),
  v.metadata({ ref: 'ApiKeyPrivilege' }),
)

export type ApiKeyPrivilege = v.InferOutput<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = v.pipe(
  v.object({
    allowsBillableOperations: v.optional(v.boolean()),
    helpText: v.optional(v.string()),
    id4nAssociated: v.boolean(),
    name: v.string(),
  }),
  v.metadata({ ref: 'ApiKeyPrivilegeInfo' }),
)

export type ApiKeyPrivilegeInfo = v.InferOutput<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = v.pipe(
  v.partial(
    v.object({
      branch: v.string(),
      commitTime: v.string(),
      name: v.string(),
      productionMode: v.boolean(),
      revision: v.string(),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'AppInfoPresentation' }),
)

export type AppInfoPresentation = v.InferOutput<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    count: v.number(),
    description: v.string(),
    service: v.string(),
    singlePrice: v.number(),
    sum: v.number(),
    unit: v.string(),
  }),
  v.metadata({ ref: 'BillingPosition' }),
)

export type BillingPosition = v.InferOutput<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique id of the changelog entry'),
          v.metadata({ examples: ['e100123'], readOnly: true }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The message as template or rendered as plain text'),
          v.metadata({
            examples: ['User {{&user}} has changed the title of {{&object}}'],
            readOnly: true,
          }),
        ),
        messageProperties: v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'The values of the properties in the message. May be nested as object with a value field ',
          ),
          v.metadata({
            examples: [
              { object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } },
            ],
            readOnly: true,
          }),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The UTC unix timestamp when this change occurred'),
          v.metadata({ examples: [1517232722], readOnly: true }),
        ),
      }),
    ),
    v.description('A changelog entry'),
  ),
  v.metadata({ ref: 'ChangeLogEntry' }),
)

export type ChangeLogEntry = v.InferOutput<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = v.pipe(
  v.partial(v.object({ roles: v.array(v.string()) })),
  v.metadata({ ref: 'ChangeRoleRequest' }),
)

export type ChangeRoleRequest = v.InferOutput<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = v.pipe(
  v.object({
    password: v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(99)),
    username: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{6,50}/)),
    verificationToken: v.string(),
  }),
  v.metadata({ ref: 'CompleteUserRegistrationRequest' }),
)

export type CompleteUserRegistrationRequest = v.InferOutput<
  typeof CompleteUserRegistrationRequestSchema
>

export const CountrySchema = v.pipe(
  v.object({ code: v.string(), name: v.string() }),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CreateCollectionRequestSchema = v.pipe(
  v.object({
    label: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(128))),
    length: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(6),
      v.maxValue(255),
    ),
    organizationId: v.pipe(v.string(), v.metadata({ examples: ['de.acme'] })),
    type: v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
  }),
  v.metadata({ ref: 'CreateCollectionRequest' }),
)

export type CreateCollectionRequest = v.InferOutput<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        v.description('The total number of GUIDs to create'),
        v.metadata({ examples: [1] }),
      ),
      length: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(7),
          v.maxValue(255),
        ),
        v.description('The charactersequence length of the GUID'),
        v.metadata({ examples: [40] }),
      ),
      organizationId: v.pipe(
        v.string(),
        v.description(
          'The namespace of the organization where the generated GUIDs should be assigned.',
        ),
        v.metadata({ examples: ['de.acme'] }),
      ),
    }),
    v.description('GUID creation information'),
  ),
  v.metadata({ ref: 'CreateGuidRequest' }),
)

export type CreateGuidRequest = v.InferOutput<typeof CreateGuidRequestSchema>

export const VisibilitySchema = v.pipe(
  v.partial(
    v.object({
      public: v.pipe(
        v.boolean(),
        v.description('Document is publicly readable (if ID4N is owned by the same organization)'),
        v.metadata({ examples: [true] }),
      ),
      sharedOrganizationIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Document is readable by these organizations (independend of ID4N ownership)',
        ),
        v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Visibility' }),
)

export type Visibility = v.InferOutput<typeof VisibilitySchema>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      filename: v.pipe(
        v.string(),
        v.description('File Name'),
        v.metadata({ examples: ['publicInfo.pdf'] }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description('Mime Type'),
        v.metadata({ examples: ['text/plain'] }),
      ),
      ownerOrganizationId: v.pipe(
        v.string(),
        v.description("The organization's namespace which owns the document"),
        v.metadata({ examples: ['de.bluerain'], readOnly: true }),
      ),
      visibility: VisibilitySchema,
    }),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const VisibilityUpdateSchema = v.pipe(
  v.partial(
    v.object({
      public: v.pipe(
        v.boolean(),
        v.description('Document is publicly readable (if ID4N is owned by the same organization)'),
        v.metadata({ examples: [true] }),
      ),
      sharedWithOrganizationIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Document is readable by these organizations (independend of ID4N ownership)',
        ),
        v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'VisibilityUpdate' }),
)

export type VisibilityUpdate = v.InferOutput<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      filename: v.pipe(
        v.string(),
        v.description('File Name'),
        v.metadata({ examples: ['publicInfo.pdf'] }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description('Mime Type'),
        v.metadata({ examples: ['text/plain'] }),
      ),
      visibility: VisibilityUpdateSchema,
    }),
  ),
  v.metadata({ ref: 'DocumentUpdate' }),
)

export type DocumentUpdate = v.InferOutput<typeof DocumentUpdateSchema>

export const GuidSchema = v.pipe(
  v.partial(
    v.object({
      createdTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The UTC unix timestamp of when this GUID has been created'),
        v.metadata({ examples: [1517232722], readOnly: true }),
      ),
      holderOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the GUID holder'),
        v.metadata({ readOnly: true }),
      ),
      id4n: v.pipe(
        v.string(),
        v.description('The ID'),
        v.metadata({ examples: ['3THvgrWxqgTFC4'], readOnly: true }),
      ),
      ownerOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the GUID owner'),
        v.metadata({ readOnly: true }),
      ),
      physicalState: v.pipe(
        v.picklist(['UNATTACHED', 'ATTACHED', 'DETACHED']),
        v.description('Physical attachment state of the GUID'),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The properties of the organization'),
        v.metadata({ examples: ['de.example'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Guid' }),
)

export type Guid = v.InferOutput<typeof GuidSchema>

export const GuidAliasSchema = v.pipe(
  v.object({
    alias: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('An alias'),
      v.metadata({ examples: ['alias'] }),
    ),
  }),
  v.metadata({ ref: 'GuidAlias' }),
)

export type GuidAlias = v.InferOutput<typeof GuidAliasSchema>

export const GuidCollectionSchema = v.pipe(
  v.partial(
    v.object({
      createdTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The UTC unix timestamp of when this collection has been created'),
        v.metadata({ readOnly: true }),
      ),
      holderOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the holder of the collection'),
      ),
      id4n: v.pipe(v.string(), v.description('The ID'), v.metadata({ readOnly: true })),
      label: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(128)),
      ownerOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the collection owner'),
        v.metadata({ readOnly: true }),
      ),
      physicalState: v.pipe(
        v.picklist(['UNATTACHED', 'ATTACHED', 'DETACHED']),
        v.description('Physical attachment state of the collection'),
      ),
      type: v.pipe(
        v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'GuidCollection' }),
)

export type GuidCollection = v.InferOutput<typeof GuidCollectionSchema>

export const HistoryItemSchema = v.pipe(
  v.pipe(
    v.object({
      additionalProperties: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('History items custom additional properties'),
        ),
      ),
      organizationId: v.pipe(
        v.string(),
        v.description('Originator of the history item'),
        v.metadata({ examples: ['org.acme'] }),
      ),
      ownerOrganizationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Owner of the history item'),
          v.metadata({ examples: ['de.bluerain'], readOnly: true }),
        ),
      ),
      sequenceId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Forms the primary key of the history item together with the GUID and the organizationId',
          ),
          v.metadata({ examples: [9784], readOnly: true }),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('History item timestamp'),
          v.metadata({ examples: [1517232722], readOnly: true }),
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of the history item'),
        v.metadata({ examples: ['DISPATCHED'] }),
      ),
      visibility: v.optional(VisibilitySchema),
    }),
    v.description('GUID history item'),
  ),
  v.metadata({ ref: 'HistoryItem' }),
)

export type HistoryItem = v.InferOutput<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.description(
            'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
          ),
          v.metadata({ examples: ['de.acme'] }),
        ),
        visibility: VisibilitySchema,
      }),
    ),
    v.description('GUID history item update (diff patch)'),
  ),
  v.metadata({ ref: 'HistoryItemUpdate' }),
)

export type HistoryItemUpdate = v.InferOutput<typeof HistoryItemUpdateSchema>

export const Id4nSchema = v.pipe(
  v.partial(
    v.object({
      id4n: v.pipe(
        v.string(),
        v.description('The ID'),
        v.metadata({ examples: ['3THvgrWxqgTFC4'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Id4n' }),
)

export type Id4n = v.InferOutput<typeof Id4nSchema>

export const Id4nPresentationSchema = v.pipe(
  v.partial(
    v.object({
      createdTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The UTC unix timestamp of when this ID has been created'),
        v.metadata({ examples: [1517232722], readOnly: true }),
      ),
      holderOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the holder of the ID'),
        v.metadata({ examples: ['de.example'], readOnly: true }),
      ),
      id4n: v.pipe(
        v.string(),
        v.description('The ID'),
        v.metadata({ examples: ['3THvgrWxqgTFC4'], readOnly: true }),
      ),
      label: v.pipe(v.string(), v.metadata({ readOnly: true })),
      ownerOrganizationId: v.pipe(
        v.string(),
        v.description('Organization namespace of the ID owner'),
        v.metadata({ examples: ['org.acme'], readOnly: true }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The properties of the organization'),
        v.metadata({ examples: ['de.example'], readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['GUID', 'ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
        v.description('The type of ID'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Id4nPresentation' }),
)

export type Id4nPresentation = v.InferOutput<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id4n: v.pipe(v.string(), v.description('The ID4n')),
        properties: v.pipe(
          v.record(v.string(), v.string()),
          v.description('The properties of the ID4n'),
        ),
      }),
    ),
    v.description('An id4n with its properties'),
  ),
  v.metadata({ ref: 'Id4nProperties' }),
)

export type Id4nProperties = v.InferOutput<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ codes: v.pipe(v.array(v.string()), v.description('A list of GS1/MAPP codes.')) }),
    ),
    v.description('A list of GS1/MAPP codes'),
  ),
  v.metadata({ ref: 'ListOfGS1s' }),
)

export type ListOfGS1s = v.InferOutput<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      listOfGS1s: ListOfGS1sSchema,
      organizationId: v.pipe(
        v.string(),
        v.description('The organization where the GS1/Mapp code is imported.'),
        v.metadata({ examples: ['de.acme'] }),
      ),
    }),
    v.description('GS1/MAPP codes import information'),
  ),
  v.metadata({ ref: 'ImportGS1CodesRequest' }),
)

export type ImportGS1CodesRequest = v.InferOutput<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        list: v.pipe(
          v.array(Id4nPropertiesSchema),
          v.description('A list containing the id4n with its properties.'),
        ),
      }),
    ),
    v.description('A list of id4n properties'),
  ),
  v.metadata({ ref: 'ListOfId4nProperties' }),
)

export type ListOfId4nProperties = v.InferOutput<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id4ns: v.pipe(v.array(v.string()), v.description('A list of id4ns.')) })),
    v.description('A list of id4ns'),
  ),
  v.metadata({ ref: 'ListOfId4ns' }),
)

export type ListOfId4ns = v.InferOutput<typeof ListOfId4nsSchema>

export const OrganizationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The id of the organization ( Deprecated: Use namespace instead. )'),
          v.metadata({ examples: [100], readOnly: true }),
        ),
      ),
      logoURL: v.optional(
        v.pipe(
          v.string(),
          v.description('URL to a logo of the organization'),
          v.metadata({ examples: ['/api/v1/public/images/abcdef'], readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
        v.description('The name of the organization'),
        v.metadata({ examples: ['ACME Inc.'] }),
      ),
      namespace: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
        v.description('The namespace of the organization'),
        v.metadata({ examples: ['de.acme'] }),
      ),
    }),
    v.description('An organization'),
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationAddressSchema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(99)),
      v.metadata({ examples: ['MyCity'] }),
    ),
    companyName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(254)),
        v.metadata({ examples: ['ACME Inc.'] }),
      ),
    ),
    countryCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2)),
      v.description('The ISO 3166 two-letter country code'),
      v.metadata({ examples: ['DE'] }),
    ),
    countryName: v.optional(
      v.pipe(
        v.string(),
        v.description('The country name'),
        v.metadata({ examples: ['Germany'], readOnly: true }),
      ),
    ),
    firstname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.metadata({ examples: ['Max'] }),
    ),
    lastname: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.metadata({ examples: ['Muster'] }),
    ),
    postCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(40)),
      v.metadata({ examples: [12345] }),
    ),
    street: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
      v.metadata({ examples: ['Examplestreet 1'] }),
    ),
    telephone: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('The telephone number e.g.'),
        v.metadata({ examples: ['+49 8088 12345'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationAddress' }),
)

export type OrganizationAddress = v.InferOutput<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
          v.description('The name of the organization'),
          v.metadata({ examples: ['ACME Inc.'] }),
        ),
      }),
    ),
    v.description('An organization'),
  ),
  v.metadata({ ref: 'OrganizationUpdate' }),
)

export type OrganizationUpdate = v.InferOutput<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = v.pipe(
  v.object({
    email: v.optional(v.string()),
    roles: v.array(v.string()),
    userName: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OrganizationUserInvitation' }),
)

export type OrganizationUserInvitation = v.InferOutput<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = v.pipe(
  v.object({ invitations: v.array(OrganizationUserInvitationSchema) }),
  v.metadata({ ref: 'OrganizationUserInvitationListRequest' }),
)

export type OrganizationUserInvitationListRequest = v.InferOutput<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = v.pipe(
  v.object({
    elements: v.array(ApiKeyPresentationSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfApiKeyPresentation' }),
)

export type PaginatedResponseOfApiKeyPresentation = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = v.pipe(
  v.object({
    elements: v.array(ApiKeyPrivilegeSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfApiKeyPrivilege' }),
)

export type PaginatedResponseOfApiKeyPrivilege = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = v.pipe(
  v.object({
    elements: v.array(ApiKeyPrivilegeInfoSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfApiKeyPrivilegeInfo' }),
)

export type PaginatedResponseOfApiKeyPrivilegeInfo = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = v.pipe(
  v.object({
    elements: v.array(ChangeLogEntrySchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfChangeLogEntry' }),
)

export type PaginatedResponseOfChangeLogEntry = v.InferOutput<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = v.pipe(
  v.object({
    elements: v.array(CountrySchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfCountry' }),
)

export type PaginatedResponseOfCountry = v.InferOutput<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = v.pipe(
  v.object({
    elements: v.array(DocumentSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfDocument' }),
)

export type PaginatedResponseOfDocument = v.InferOutput<typeof PaginatedResponseOfDocumentSchema>

export const PaginatedResponseOfGuidSchema = v.pipe(
  v.object({
    elements: v.array(GuidSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfGuid' }),
)

export type PaginatedResponseOfGuid = v.InferOutput<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = v.pipe(
  v.object({
    elements: v.array(GuidCollectionSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfGuidCollection' }),
)

export type PaginatedResponseOfGuidCollection = v.InferOutput<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = v.pipe(
  v.object({
    elements: v.array(HistoryItemSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfHistoryItem' }),
)

export type PaginatedResponseOfHistoryItem = v.InferOutput<
  typeof PaginatedResponseOfHistoryItemSchema
>

export const PaginatedResponseOfId4nPresentationSchema = v.pipe(
  v.object({
    elements: v.array(Id4nPresentationSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfId4nPresentation' }),
)

export type PaginatedResponseOfId4nPresentation = v.InferOutput<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = v.pipe(
  v.object({
    elements: v.array(OrganizationSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfOrganization' }),
)

export type PaginatedResponseOfOrganization = v.InferOutput<
  typeof PaginatedResponseOfOrganizationSchema
>

export const PartnerOrganizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logoURL: v.pipe(
          v.string(),
          v.description('URL to a logo of the organization'),
          v.metadata({ examples: ['/api/v1/public/images/abcdef'], readOnly: true }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
          v.description('The name of the organization'),
          v.metadata({ examples: ['ACME Inc.'], readOnly: true }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
          v.description('The namespace of the organization'),
          v.metadata({ examples: ['de.acme'], readOnly: true }),
        ),
      }),
    ),
    v.description('A partner organization'),
  ),
  v.metadata({ ref: 'PartnerOrganization' }),
)

export type PartnerOrganization = v.InferOutput<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = v.pipe(
  v.object({
    elements: v.array(PartnerOrganizationSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfPartnerOrganization' }),
)

export type PaginatedResponseOfPartnerOrganization = v.InferOutput<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = v.pipe(
  v.partial(v.object({ name: v.string(), privileges: v.array(v.string()) })),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = v.pipe(
  v.object({
    elements: v.array(RoleSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfRole' }),
)

export type PaginatedResponseOfRole = v.InferOutput<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.metadata({ ref: 'UserPresentation' }),
)

export type UserPresentation = v.InferOutput<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = v.pipe(
  v.object({
    elements: v.array(UserPresentationSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfUserPresentation' }),
)

export type PaginatedResponseOfUserPresentation = v.InferOutput<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = v.pipe(
  v.partial(v.object({ roles: v.array(v.string()), user: UserPresentationSchema })),
  v.metadata({ ref: 'UserRoles' }),
)

export type UserRoles = v.InferOutput<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = v.pipe(
  v.object({
    elements: v.array(UserRolesSchema),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfUserRoles' }),
)

export type PaginatedResponseOfUserRoles = v.InferOutput<typeof PaginatedResponseOfUserRolesSchema>

export const PaginatedResponseOfstringSchema = v.pipe(
  v.object({
    elements: v.array(v.string()),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of returned elements'),
      v.metadata({ examples: [100] }),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting with the n-th element'),
      v.metadata({ examples: [0] }),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of elements'),
        v.metadata({ examples: [200] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaginatedResponseOfstring' }),
)

export type PaginatedResponseOfstring = v.InferOutput<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = v.pipe(
  v.object({ username: v.string() }),
  v.metadata({ ref: 'PasswordResetRequest' }),
)

export type PasswordResetRequest = v.InferOutput<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = v.pipe(
  v.object({ password: v.string(), token: v.string() }),
  v.metadata({ ref: 'PasswordResetVerificationRequest' }),
)

export type PasswordResetVerificationRequest = v.InferOutput<
  typeof PasswordResetVerificationRequestSchema
>

export const PublicImagePresentationSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description('The uri/url of the image'),
        v.metadata({
          examples: ['/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc'],
          readOnly: true,
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PublicImagePresentation' }),
)

export type PublicImagePresentation = v.InferOutput<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = v.pipe(
  v.object({
    active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['<default>'] })),
    waitingMessages: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The count of queued messages'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.metadata({ ref: 'QueuePresentation' }),
)

export type QueuePresentation = v.InferOutput<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('If this value is set to false the queue will be deleted.'),
        v.metadata({ examples: [true] }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['<default>'] })),
      purgeQueue: v.pipe(
        v.boolean(),
        v.description('Set this value to true if you want to purge the queue.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.metadata({ ref: 'QueueUpdateRequest' }),
)

export type QueueUpdateRequest = v.InferOutput<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = v.pipe(
  v.object({ token: v.string() }),
  v.metadata({ ref: 'RegistrationVerificationTokenPresentation' }),
)

export type RegistrationVerificationTokenPresentation = v.InferOutput<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = v.pipe(
  v.object({ privilege: v.string() }),
  v.metadata({ ref: 'RemoveApiKeyPrivilegeRequest' }),
)

export type RemoveApiKeyPrivilegeRequest = v.InferOutput<typeof RemoveApiKeyPrivilegeRequestSchema>

export const RemovePartnerRequestSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.description('The namespace of the partner organization to remove'),
      v.metadata({ examples: ['org.acme'] }),
    ),
  }),
  v.metadata({ ref: 'RemovePartnerRequest' }),
)

export type RemovePartnerRequest = v.InferOutput<typeof RemovePartnerRequestSchema>

export const RouteSchema = v.pipe(
  v.object({
    params: v.record(v.string(), v.string()),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    public: v.boolean(),
    type: v.string(),
    validUntil: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'Route' }),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const RoutingOptionsSchema = v.pipe(
  v.partial(v.object({ deleteOutdatedRoutes: v.boolean() })),
  v.metadata({ ref: 'RoutingOptions' }),
)

export type RoutingOptions = v.InferOutput<typeof RoutingOptionsSchema>

export const RoutingFileSchema = v.pipe(
  v.object({ options: v.optional(RoutingOptionsSchema), routes: v.array(RouteSchema) }),
  v.metadata({ ref: 'RoutingFile' }),
)

export type RoutingFile = v.InferOutput<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = v.pipe(
  v.object({ organizationId: v.optional(v.string()), routing: RoutingFileSchema }),
  v.metadata({ ref: 'RoutingFileRequest' }),
)

export type RoutingFileRequest = v.InferOutput<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Custom data in a map. You may use JSON content'),
      v.metadata({ examples: ['x = y'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the message (organisation specific)'),
      v.metadata({ examples: ['<event name>'] }),
    ),
  }),
  v.metadata({ ref: 'SendCustomMessage' }),
)

export type SendCustomMessage = v.InferOutput<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = v.pipe(
  v.object({ listing: v.record(v.string(), v.number()) }),
  v.metadata({ ref: 'ServiceCosts' }),
)

export type ServiceCosts = v.InferOutput<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = v.pipe(
  v.object({ message: v.string() }),
  v.metadata({ ref: 'SimpleMessageResponse' }),
)

export type SimpleMessageResponse = v.InferOutput<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.description(
        'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
      ),
      v.metadata({ examples: ['de.id4i'] }),
    ),
  }),
  v.metadata({ ref: 'TransferReceiveInfo' }),
)

export type TransferReceiveInfo = v.InferOutput<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = v.pipe(
  v.object({
    holderOrganizationId: v.optional(
      v.pipe(
        v.string(),
        v.description('The current holder of the object'),
        v.metadata({ examples: ['de.id4i'], readOnly: true }),
      ),
    ),
    keepOwnership: v.pipe(
      v.boolean(),
      v.description('Keep the public ownership while transferring the object'),
      v.metadata({ examples: [true] }),
    ),
    openForClaims: v.pipe(
      v.boolean(),
      v.description(
        'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
      ),
      v.metadata({ examples: [false] }),
    ),
    ownerOrganizationId: v.optional(
      v.pipe(
        v.string(),
        v.description('The current publicly visible owner of the object'),
        v.metadata({ examples: ['de.bluerain'], readOnly: true }),
      ),
    ),
    recipientOrganizationIds: v.pipe(
      v.array(v.string()),
      v.description('Allow only these organizations to obtain this object'),
      v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
    ),
  }),
  v.metadata({ ref: 'TransferSendInfo' }),
)

export type TransferSendInfo = v.InferOutput<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = v.pipe(
  v.object({
    email: v.string(),
    password: v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(99)),
    username: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{6,50}/)),
  }),
  v.metadata({ ref: 'UserRegistrationRequest' }),
)

export type UserRegistrationRequest = v.InferOutput<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = v.pipe(
  v.object({
    email: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    message: v.optional(v.string()),
    username: v.optional(v.string()),
  }),
  v.metadata({ ref: 'UserRegistrationResponse' }),
)

export type UserRegistrationResponse = v.InferOutput<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.record(v.string(), v.string()),
      organization: OrganizationSchema,
      organizationAddress: OrganizationAddressSchema,
    }),
  ),
  v.metadata({ ref: 'WhoIsResponse' }),
)

export type WhoIsResponse = v.InferOutput<typeof WhoIsResponseSchema>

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
      schema: resolver(v.object({ content: v.pipe(v.file(), v.description('content')) })),
    },
  },
  required: true,
}
