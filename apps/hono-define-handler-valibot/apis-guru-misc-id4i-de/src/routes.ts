import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountCredentialsSchema = v.partial(
  v.object({ login: v.string(), password: v.string() }),
)

export type AccountCredentials = v.InferOutput<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = v.object({ privilege: v.string() })

export type AddApiKeyPrivilegeRequest = v.InferOutput<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.description('The namespace of the partner organization to add'),
    v.metadata({ examples: ['org.acme'] }),
  ),
})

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

export const ApiErrorSchema: v.GenericSchema<ApiErrorType> = v.object({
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
})

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = v.object({
  active: v.optional(v.boolean()),
  newLabel: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
})

export type ApiKeyChangeRequest = v.InferOutput<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = v.object({
  label: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
  organizationId: v.pipe(v.string(), v.metadata({ examples: ['de.acme'] })),
  secret: v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(500)),
})

export type ApiKeyCreationRequest = v.InferOutput<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = v.object({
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
})

export type ApiKeyPresentation = v.InferOutput<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = v.object({
  id4nAssociated: v.boolean(),
  privilege: v.string(),
})

export type ApiKeyPrivilege = v.InferOutput<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = v.object({
  allowsBillableOperations: v.optional(v.boolean()),
  helpText: v.optional(v.string()),
  id4nAssociated: v.boolean(),
  name: v.string(),
})

export type ApiKeyPrivilegeInfo = v.InferOutput<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = v.partial(
  v.object({
    branch: v.string(),
    commitTime: v.string(),
    name: v.string(),
    productionMode: v.boolean(),
    revision: v.string(),
    version: v.string(),
  }),
)

export type AppInfoPresentation = v.InferOutput<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = v.object({
  amount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type BillingPosition = v.InferOutput<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = v.pipe(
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
          examples: [{ object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } }],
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
)

export type ChangeLogEntry = v.InferOutput<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = v.partial(v.object({ roles: v.array(v.string()) }))

export type ChangeRoleRequest = v.InferOutput<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = v.object({
  password: v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(99)),
  username: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{6,50}/)),
  verificationToken: v.string(),
})

export type CompleteUserRegistrationRequest = v.InferOutput<
  typeof CompleteUserRegistrationRequestSchema
>

export const CountrySchema = v.object({ code: v.string(), name: v.string() })

export type Country = v.InferOutput<typeof CountrySchema>

export const CreateCollectionRequestSchema = v.object({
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
})

export type CreateCollectionRequest = v.InferOutput<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = v.pipe(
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
)

export type CreateGuidRequest = v.InferOutput<typeof CreateGuidRequestSchema>

export const VisibilitySchema = v.partial(
  v.object({
    public: v.pipe(
      v.boolean(),
      v.description('Document is publicly readable (if ID4N is owned by the same organization)'),
      v.metadata({ examples: [true] }),
    ),
    sharedOrganizationIds: v.pipe(
      v.array(v.string()),
      v.description('Document is readable by these organizations (independend of ID4N ownership)'),
      v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
    ),
  }),
)

export type Visibility = v.InferOutput<typeof VisibilitySchema>

export const DocumentSchema = v.partial(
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
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const VisibilityUpdateSchema = v.partial(
  v.object({
    public: v.pipe(
      v.boolean(),
      v.description('Document is publicly readable (if ID4N is owned by the same organization)'),
      v.metadata({ examples: [true] }),
    ),
    sharedWithOrganizationIds: v.pipe(
      v.array(v.string()),
      v.description('Document is readable by these organizations (independend of ID4N ownership)'),
      v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
    ),
  }),
)

export type VisibilityUpdate = v.InferOutput<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = v.partial(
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
)

export type DocumentUpdate = v.InferOutput<typeof DocumentUpdateSchema>

export const GuidSchema = v.partial(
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
)

export type Guid = v.InferOutput<typeof GuidSchema>

export const GuidAliasSchema = v.object({
  alias: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('An alias'),
    v.metadata({ examples: ['alias'] }),
  ),
})

export type GuidAlias = v.InferOutput<typeof GuidAliasSchema>

export const GuidCollectionSchema = v.partial(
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
)

export type GuidCollection = v.InferOutput<typeof GuidCollectionSchema>

export const HistoryItemSchema = v.pipe(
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
)

export type HistoryItem = v.InferOutput<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = v.pipe(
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
)

export type HistoryItemUpdate = v.InferOutput<typeof HistoryItemUpdateSchema>

export const Id4nSchema = v.partial(
  v.object({
    id4n: v.pipe(v.string(), v.description('The ID'), v.metadata({ examples: ['3THvgrWxqgTFC4'] })),
  }),
)

export type Id4n = v.InferOutput<typeof Id4nSchema>

export const Id4nPresentationSchema = v.partial(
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
)

export type Id4nPresentation = v.InferOutput<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = v.pipe(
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
)

export type Id4nProperties = v.InferOutput<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = v.pipe(
  v.partial(
    v.object({ codes: v.pipe(v.array(v.string()), v.description('A list of GS1/MAPP codes.')) }),
  ),
  v.description('A list of GS1/MAPP codes'),
)

export type ListOfGS1s = v.InferOutput<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = v.pipe(
  v.object({
    listOfGS1s: ListOfGS1sSchema,
    organizationId: v.pipe(
      v.string(),
      v.description('The organization where the GS1/Mapp code is imported.'),
      v.metadata({ examples: ['de.acme'] }),
    ),
  }),
  v.description('GS1/MAPP codes import information'),
)

export type ImportGS1CodesRequest = v.InferOutput<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      list: v.pipe(
        v.array(Id4nPropertiesSchema),
        v.description('A list containing the id4n with its properties.'),
      ),
    }),
  ),
  v.description('A list of id4n properties'),
)

export type ListOfId4nProperties = v.InferOutput<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = v.pipe(
  v.partial(v.object({ id4ns: v.pipe(v.array(v.string()), v.description('A list of id4ns.')) })),
  v.description('A list of id4ns'),
)

export type ListOfId4ns = v.InferOutput<typeof ListOfId4nsSchema>

export const OrganizationSchema = v.pipe(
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
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationAddressSchema = v.object({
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
})

export type OrganizationAddress = v.InferOutput<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = v.pipe(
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
)

export type OrganizationUpdate = v.InferOutput<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = v.object({
  email: v.optional(v.string()),
  roles: v.array(v.string()),
  userName: v.optional(v.string()),
})

export type OrganizationUserInvitation = v.InferOutput<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = v.object({
  invitations: v.array(OrganizationUserInvitationSchema),
})

export type OrganizationUserInvitationListRequest = v.InferOutput<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = v.object({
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
})

export type PaginatedResponseOfApiKeyPresentation = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = v.object({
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
})

export type PaginatedResponseOfApiKeyPrivilege = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = v.object({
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
})

export type PaginatedResponseOfApiKeyPrivilegeInfo = v.InferOutput<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = v.object({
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
})

export type PaginatedResponseOfChangeLogEntry = v.InferOutput<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = v.object({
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
})

export type PaginatedResponseOfCountry = v.InferOutput<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = v.object({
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
})

export type PaginatedResponseOfDocument = v.InferOutput<typeof PaginatedResponseOfDocumentSchema>

export const PaginatedResponseOfGuidSchema = v.object({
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
})

export type PaginatedResponseOfGuid = v.InferOutput<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = v.object({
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
})

export type PaginatedResponseOfGuidCollection = v.InferOutput<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = v.object({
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
})

export type PaginatedResponseOfHistoryItem = v.InferOutput<
  typeof PaginatedResponseOfHistoryItemSchema
>

export const PaginatedResponseOfId4nPresentationSchema = v.object({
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
})

export type PaginatedResponseOfId4nPresentation = v.InferOutput<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = v.object({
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
})

export type PaginatedResponseOfOrganization = v.InferOutput<
  typeof PaginatedResponseOfOrganizationSchema
>

export const PartnerOrganizationSchema = v.pipe(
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
)

export type PartnerOrganization = v.InferOutput<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = v.object({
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
})

export type PaginatedResponseOfPartnerOrganization = v.InferOutput<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = v.partial(v.object({ name: v.string(), privileges: v.array(v.string()) }))

export type Role = v.InferOutput<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = v.object({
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
})

export type PaginatedResponseOfRole = v.InferOutput<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type UserPresentation = v.InferOutput<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = v.object({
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
})

export type PaginatedResponseOfUserPresentation = v.InferOutput<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = v.partial(
  v.object({ roles: v.array(v.string()), user: UserPresentationSchema }),
)

export type UserRoles = v.InferOutput<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = v.object({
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
})

export type PaginatedResponseOfUserRoles = v.InferOutput<typeof PaginatedResponseOfUserRolesSchema>

export const PaginatedResponseOfstringSchema = v.object({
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
})

export type PaginatedResponseOfstring = v.InferOutput<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = v.object({ username: v.string() })

export type PasswordResetRequest = v.InferOutput<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = v.object({
  password: v.string(),
  token: v.string(),
})

export type PasswordResetVerificationRequest = v.InferOutput<
  typeof PasswordResetVerificationRequestSchema
>

export const PublicImagePresentationSchema = v.partial(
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
)

export type PublicImagePresentation = v.InferOutput<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = v.object({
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
})

export type QueuePresentation = v.InferOutput<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = v.partial(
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
)

export type QueueUpdateRequest = v.InferOutput<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = v.object({ token: v.string() })

export type RegistrationVerificationTokenPresentation = v.InferOutput<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = v.object({ privilege: v.string() })

export type RemoveApiKeyPrivilegeRequest = v.InferOutput<typeof RemoveApiKeyPrivilegeRequestSchema>

export const RemovePartnerRequestSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.description('The namespace of the partner organization to remove'),
    v.metadata({ examples: ['org.acme'] }),
  ),
})

export type RemovePartnerRequest = v.InferOutput<typeof RemovePartnerRequestSchema>

export const RouteSchema = v.object({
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
})

export type Route = v.InferOutput<typeof RouteSchema>

export const RoutingOptionsSchema = v.partial(v.object({ deleteOutdatedRoutes: v.boolean() }))

export type RoutingOptions = v.InferOutput<typeof RoutingOptionsSchema>

export const RoutingFileSchema = v.object({
  options: v.optional(RoutingOptionsSchema),
  routes: v.array(RouteSchema),
})

export type RoutingFile = v.InferOutput<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = v.object({
  organizationId: v.optional(v.string()),
  routing: RoutingFileSchema,
})

export type RoutingFileRequest = v.InferOutput<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = v.object({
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
})

export type SendCustomMessage = v.InferOutput<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = v.object({ listing: v.record(v.string(), v.number()) })

export type ServiceCosts = v.InferOutput<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = v.object({ message: v.string() })

export type SimpleMessageResponse = v.InferOutput<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.description(
      'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
    ),
    v.metadata({ examples: ['de.id4i'] }),
  ),
})

export type TransferReceiveInfo = v.InferOutput<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = v.object({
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
})

export type TransferSendInfo = v.InferOutput<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = v.object({
  email: v.string(),
  password: v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(99)),
  username: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]{6,50}/)),
})

export type UserRegistrationRequest = v.InferOutput<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = v.object({
  email: v.optional(v.string()),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  message: v.optional(v.string()),
  username: v.optional(v.string()),
})

export type UserRegistrationResponse = v.InferOutput<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = v.partial(
  v.object({
    aliases: v.record(v.string(), v.string()),
    organization: OrganizationSchema,
    organizationAddress: OrganizationAddressSchema,
  }),
)

export type WhoIsResponse = v.InferOutput<typeof WhoIsResponseSchema>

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
      schema: v.object({ content: v.pipe(v.file(), v.description('content')) }),
    },
  },
  required: true,
}

export const putAccountPasswordHandler = defineHandler({
  json: PasswordResetVerificationRequestSchema,
  response: SimpleMessageResponseSchema,
})

export const postAccountPasswordHandler = defineHandler({
  json: PasswordResetRequestSchema,
  response: SimpleMessageResponseSchema,
})

export const putAccountRegistrationHandler = defineHandler({
  json: CompleteUserRegistrationRequestSchema,
})

export const postAccountRegistrationHandler = defineHandler({
  json: UserRegistrationRequestSchema,
  response: UserRegistrationResponseSchema,
})

export const postAccountVerificationHandler = defineHandler({
  json: RegistrationVerificationTokenPresentationSchema,
})

export const getApiV1ApikeysHandler = defineHandler({
  query: v.partial(
    v.object({
      organizationId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfApiKeyPresentationSchema,
})

export const postApiV1ApikeysHandler = defineHandler({
  json: ApiKeyCreationRequestSchema,
  response: ApiKeyPresentationSchema,
})

export const getApiV1ApikeysPrivilegesHandler = defineHandler({
  query: v.partial(
    v.object({
      id4nConcerning: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfApiKeyPrivilegeInfoSchema,
})

export const getApiV1ApikeysKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: ApiKeyPresentationSchema,
})

export const putApiV1ApikeysKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: ApiKeyChangeRequestSchema,
})

export const deleteApiV1ApikeysKeyHandler = defineHandler({ param: v.object({ key: v.string() }) })

export const getApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfApiKeyPrivilegeSchema,
})

export const postApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: AddApiKeyPrivilegeRequestSchema,
})

export const deleteApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: RemoveApiKeyPrivilegeRequestSchema,
})

export const getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: v.object({ key: v.string(), privilege: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfId4nPresentationSchema,
})

export const postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: v.object({ key: v.string(), privilege: v.string() }),
  json: ListOfId4nsSchema,
})

export const deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: v.object({ key: v.string(), privilege: v.string() }),
  json: ListOfId4nsSchema,
})

export const getApiV1BillingOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      fromDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      toDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ServiceCostsSchema,
})

export const getApiV1BillingOrganizationIdPositionsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      fromDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      toDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(BillingPositionSchema),
})

export const getApiV1ChangelogOrganizationOrganizationIdIndexHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.object({
    messageMimeType: v.optional(v.string(), 'text/mustache'),
    fromDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaginatedResponseOfChangeLogEntrySchema,
})

export const postApiV1CollectionsHandler = defineHandler({
  json: CreateCollectionRequestSchema,
  response: Id4nSchema,
})

export const getApiV1CollectionsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  response: GuidCollectionSchema,
})

export const deleteApiV1CollectionsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
})

export const patchApiV1CollectionsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: GuidCollectionSchema,
  response: v.object({}),
})

export const getApiV1CollectionsId4nElementsHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      organizationId: v.string(),
    }),
  ),
  response: PaginatedResponseOfGuidSchema,
})

export const postApiV1CollectionsId4nElementsHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: ListOfId4nsSchema,
})

export const deleteApiV1CollectionsId4nElementsHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: ListOfId4nsSchema,
})

export const getApiV1CountriesHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfCountrySchema,
})

export const getApiV1DocumentsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(
    v.object({
      owner: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfDocumentSchema,
})

export const getApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string() }),
  query: v.partial(
    v.object({
      owner: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfDocumentSchema,
})

export const putApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string() }),
  form: v.object({ content: v.pipe(v.file(), v.description('content')) }),
  response: DocumentSchema,
})

export const postApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string() }),
  form: v.object({ content: v.pipe(v.file(), v.description('content')) }),
  response: DocumentSchema,
})

export const getApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
  response: v.string(),
})

export const deleteApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
})

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
  response: DocumentSchema,
})

export const patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
  json: DocumentUpdateSchema,
  response: DocumentSchema,
})

export const postApiV1GuidsHandler = defineHandler({
  json: CreateGuidRequestSchema,
  response: ListOfId4nsSchema,
})

export const getApiV1GuidsWithoutCollectionHandler = defineHandler({
  query: v.object({
    organizationId: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaginatedResponseOfGuidSchema,
})

export const getApiV1GuidsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(v.object({ organizationId: v.string() })),
  response: GuidSchema,
})

export const patchApiV1GuidsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: GuidSchema,
  response: v.object({}),
})

export const getApiV1HistoryId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.object({
    includePrivate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    organization: v.optional(v.string()),
    type: v.optional(
      v.union([
        v.literal('CREATED'),
        v.literal('DESTROYED'),
        v.literal('RECYCLED'),
        v.literal('SHIPMENT_PREPARED'),
        v.literal('STORED'),
        v.literal('RETRIEVED_FROM_STORAGE'),
        v.literal('PACKAGED'),
        v.literal('DISPATCHED'),
        v.literal('RECEIVED'),
        v.literal('DELIVERY_REFUSED'),
        v.literal('REPROCESSING_STARTED'),
        v.literal('REPROCESSING_STEP_STARTED'),
        v.literal('REPROCESSING_STEP_CANCELLED'),
        v.literal('REPROCESSING_STEP_FINISHED'),
        v.literal('REPROCESSING_CANCELLED'),
        v.literal('REPROCESSING_FINISHED'),
        v.literal('DISASSEMBLED'),
        v.literal('MAINTENANCE_STARTED'),
        v.literal('MAINTENANCE_STEP_STARTED'),
        v.literal('MAINTENANCE_STEP_CANCELLED'),
        v.literal('MAINTENANCE_STEP_FINISHED'),
        v.literal('MAINTENANCE_CANCELLED'),
        v.literal('MAINTENANCE_FINISHED'),
        v.literal('PRODUCTION_STARTED'),
        v.literal('PRODUCTION_CANCELLED'),
        v.literal('PRODUCTION_FINISHED'),
        v.literal('PRODUCTION_STEP_STARTED'),
        v.literal('PRODUCTION_STEP_CANCELLED'),
        v.literal('PRODUCTION_STEP_FINISHED'),
        v.literal('QUALITY_CHECK_PERFORMED'),
      ]),
    ),
    qualifier: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    fromDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const postApiV1HistoryId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: HistoryItemSchema,
})

export const getApiV1HistoryId4nOrganizationIdHandler = defineHandler({
  param: v.object({ id4n: v.string(), organizationId: v.string() }),
  query: v.object({
    includePrivate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const getApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: v.object({
    id4n: v.string(),
    organizationId: v.string(),
    sequenceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: HistoryItemSchema,
})

export const patchApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: v.object({
    id4n: v.string(),
    organizationId: v.string(),
    sequenceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: HistoryItemUpdateSchema,
  response: HistoryItemSchema,
})

export const putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler = defineHandler({
  param: v.object({
    id4n: v.string(),
    organizationId: v.string(),
    sequenceId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: VisibilitySchema,
  response: HistoryItemSchema,
})

export const getApiV1Id4nsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(v.object({ organizationId: v.string() })),
  response: Id4nPresentationSchema,
})

export const getApiV1Id4nsId4nAliasHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  response: v.record(v.string(), v.string()),
})

export const postApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: v.object({
    id4n: v.string(),
    aliasType: v.picklist([
      'gtin',
      'article',
      'mapp',
      'item',
      'rfid',
      'tracking',
      'eclass',
      'unspsc',
      'product',
      'material',
      'reference',
    ]),
  }),
  json: GuidAliasSchema,
})

export const deleteApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: v.object({
    id4n: v.string(),
    aliasType: v.picklist([
      'gtin',
      'article',
      'mapp',
      'item',
      'rfid',
      'tracking',
      'eclass',
      'unspsc',
      'product',
      'material',
      'reference',
    ]),
  }),
})

export const getApiV1Id4nsId4nCollectionsHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(
    v.object({
      organizationId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfGuidCollectionSchema,
})

export const getApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(v.object({ organizationId: v.string() })),
  response: v.record(v.string(), v.string()),
})

export const deleteApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.object({ organizationId: v.string() }),
  json: v.array(v.string()),
})

export const patchApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.object({ organizationId: v.string() }),
  json: v.record(v.string(), v.string()),
})

export const postApiV1ImportGs1Handler = defineHandler({ json: ImportGS1CodesRequestSchema })

export const getApiV1InfoHandler = defineHandler({ response: AppInfoPresentationSchema })

export const getApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: v.object({ organization: v.string(), id4n: v.string() }),
  response: v.string(),
})

export const putApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: v.object({ organization: v.string(), id4n: v.string() }),
  header: v.partial(
    v.object({
      'content-type': v.string(),
      'content-length': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: v.object({}),
})

export const getApiV1MultipleId4nsPropertiesHandler = defineHandler({
  query: v.object({
    id4ns: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    organizationId: v.optional(v.string()),
  }),
  response: ListOfId4nPropertiesSchema,
})

export const postApiV1OrganizationsHandler = defineHandler({
  json: OrganizationSchema,
  response: OrganizationSchema,
})

export const getApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationSchema,
})

export const putApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OrganizationUpdateSchema,
  response: OrganizationSchema,
})

export const deleteApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const getApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationAddressSchema,
})

export const putApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OrganizationAddressSchema,
  response: OrganizationAddressSchema,
})

export const deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const getApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationAddressSchema,
})

export const putApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OrganizationAddressSchema,
  response: OrganizationAddressSchema,
})

export const getApiV1OrganizationsOrganizationIdCollectionsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
      label: v.string(),
      labelPrefix: v.string(),
      property: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PaginatedResponseOfGuidCollectionSchema,
})

export const postApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  form: v.object({ file: v.pipe(v.file(), v.description('An image containing the new logo.')) }),
  response: PublicImagePresentationSchema,
})

export const deleteApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const getApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: QueuePresentationSchema,
})

export const patchApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: QueueUpdateRequestSchema,
})

export const postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler =
  defineHandler({ param: v.object({ organizationId: v.string() }), json: SendCustomMessageSchema })

export const getApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfPartnerOrganizationSchema,
})

export const putApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: AddPartnerRequestSchema,
})

export const deleteApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: RemovePartnerRequestSchema,
})

export const getApiV1OrganizationsOrganizationIdPrivilegesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(v.string()),
})

export const getApiV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfUserRolesSchema,
})

export const getApiV1OrganizationsOrganizationIdUsersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfUserPresentationSchema,
})

export const postApiV1OrganizationsOrganizationIdUsersInviteHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OrganizationUserInvitationListRequestSchema,
})

export const getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string(), username: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfstringSchema,
})

export const postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string(), username: v.string() }),
  json: ChangeRoleRequestSchema,
})

export const deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string(), username: v.string() }),
  json: ChangeRoleRequestSchema,
})

export const getApiV1PublicDocumentsId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(
    v.object({
      organizationId: v.string(),
      owner: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfDocumentSchema,
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
  response: v.string(),
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
  response: DocumentSchema,
})

export const getApiV1PublicHistoryId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const getApiV1PublicImageImageIDHandler = defineHandler({
  param: v.object({ imageID: v.string() }),
  response: v.string(),
})

export const getApiV1PublicOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationSchema,
})

export const getApiV1PublicRoutesId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.object({
    type: v.optional(v.string(), 'web'),
    interpolate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(RouteSchema),
})

export const getApiV1RolesHandler = defineHandler({
  query: v.partial(
    v.object({
      privilege: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfRoleSchema,
})

export const getApiV1RoutingfilesId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  query: v.partial(v.object({ organizationId: v.string() })),
  response: RoutingFileSchema,
})

export const putApiV1RoutingfilesId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: RoutingFileRequestSchema,
})

export const getApiV1RoutingfilesId4nRouteTypeHandler = defineHandler({
  param: v.object({ id4n: v.string(), type: v.string() }),
  query: v.object({
    privateRoutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    publicRoutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    interpolate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: RouteSchema,
})

export const getApiV1RoutingfilesId4nRoutesTypeHandler = defineHandler({
  param: v.object({ id4n: v.string(), type: v.string() }),
  query: v.object({
    organizationId: v.optional(v.string()),
    interpolate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(RouteSchema),
})

export const getApiV1SearchGuidsHandler = defineHandler({
  query: v.object({
    alias: v.string(),
    aliasType: v.picklist([
      'gtin',
      'article',
      'mapp',
      'item',
      'rfid',
      'tracking',
      'eclass',
      'unspsc',
      'product',
      'material',
      'reference',
    ]),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaginatedResponseOfGuidSchema,
})

export const getApiV1SearchGuidsAliasesTypesHandler = defineHandler({
  response: v.array(
    v.picklist([
      'gtin',
      'article',
      'mapp',
      'item',
      'rfid',
      'tracking',
      'eclass',
      'unspsc',
      'product',
      'material',
      'reference',
    ]),
  ),
})

export const putApiV1TransfersId4nReceiveInfoHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: TransferReceiveInfoSchema,
})

export const getApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  response: TransferSendInfoSchema,
})

export const putApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  json: TransferSendInfoSchema,
  response: v.object({}),
})

export const getApiV1UserOrganizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      role: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfOrganizationSchema,
})

export const getApiV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      usernamePrefix: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PaginatedResponseOfUserPresentationSchema,
})

export const getApiV1UsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserPresentationSchema,
})

export const getGoGuidHandler = defineHandler({ param: v.object({ guid: v.string() }) })

export const postLoginHandler = defineHandler({ json: AccountCredentialsSchema })

export const getWhoisId4nHandler = defineHandler({
  param: v.object({ id4n: v.string() }),
  response: WhoIsResponseSchema,
})
