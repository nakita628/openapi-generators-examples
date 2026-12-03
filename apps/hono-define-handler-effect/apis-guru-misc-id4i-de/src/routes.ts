import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountCredentialsSchema = Schema.Struct({
  login: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
})

export type AccountCredentials = Schema.Schema.Type<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = Schema.Struct({ privilege: Schema.String })

export type AddApiKeyPrivilegeRequest = Schema.Schema.Type<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = Schema.Struct({
  organizationId: Schema.String.annotate({
    description: 'The namespace of the partner organization to add',
    jsonSchemaExamples: ['org.acme'],
  }),
})

export type AddPartnerRequest = Schema.Schema.Type<typeof AddPartnerRequestSchema>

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
  errorList: readonly ApiErrorType[]
  message: string
}

export const ApiErrorSchema: Schema.Codec<ApiErrorType, unknown> = Schema.Struct({
  code: Schema.Literals([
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
  errorId: Schema.String,
  errorList: Schema.Array(Schema.suspend(() => ApiErrorSchema)),
  message: Schema.String,
})

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  newLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 5, {
      expected: 'a string of at least 5 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type ApiKeyChangeRequest = Schema.Schema.Type<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = Schema.Struct({
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 5, {
      expected: 'a string of at least 5 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  organizationId: Schema.String.annotate({ jsonSchemaExamples: ['de.acme'] }),
  secret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 10, {
      expected: 'a string of at least 10 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
})

export type ApiKeyCreationRequest = Schema.Schema.Type<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'Whether this API key is active',
    jsonSchemaExamples: [true],
  }),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The UTC unix timestamp of when this api key has been created',
      jsonSchemaExamples: [1517232722],
    }),
  createdBy: Schema.String.annotate({ jsonSchemaExamples: ['user123'] }),
  key: Schema.String.annotate({
    description: 'The api key identifier',
    jsonSchemaExamples: ['39978f49-6ff1-4147-bf0f-9910185084b7'],
  }),
  label: Schema.String.annotate({
    description: 'The label / name of the api key',
    jsonSchemaExamples: ['My Api Key'],
  }),
  organizationId: Schema.String.annotate({
    description: 'The organization namespace this api key belongs to',
    jsonSchemaExamples: ['de.acme'],
  }),
})

export type ApiKeyPresentation = Schema.Schema.Type<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = Schema.Struct({
  id4nAssociated: Schema.Boolean,
  privilege: Schema.String,
})

export type ApiKeyPrivilege = Schema.Schema.Type<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = Schema.Struct({
  allowsBillableOperations: Schema.optionalKey(Schema.Boolean),
  helpText: Schema.optionalKey(Schema.String),
  id4nAssociated: Schema.Boolean,
  name: Schema.String,
})

export type ApiKeyPrivilegeInfo = Schema.Schema.Type<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = Schema.Struct({
  branch: Schema.optionalKey(Schema.String),
  commitTime: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  productionMode: Schema.optionalKey(Schema.Boolean),
  revision: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type AppInfoPresentation = Schema.Schema.Type<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  count: Schema.Number,
  description: Schema.String,
  service: Schema.String,
  singlePrice: Schema.Number,
  sum: Schema.Number,
  unit: Schema.String,
})

export type BillingPosition = Schema.Schema.Type<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id of the changelog entry',
      jsonSchemaExamples: ['e100123'],
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message as template or rendered as plain text',
      jsonSchemaExamples: ['User {{&user}} has changed the title of {{&object}}'],
      readOnly: true,
    }),
  ),
  messageProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description:
        'The values of the properties in the message. May be nested as object with a value field ',
      jsonSchemaExamples: [
        { object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } },
      ],
      readOnly: true,
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The UTC unix timestamp when this change occurred',
        jsonSchemaExamples: [1517232722],
        readOnly: true,
      }),
  ),
}).annotate({ description: 'A changelog entry' })

export type ChangeLogEntry = Schema.Schema.Type<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ChangeRoleRequest = Schema.Schema.Type<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = Schema.Struct({
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 99, {
      expected: 'a string of at most 99 characters',
    }),
  ),
  username: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9_.-]{6,50}/)),
  verificationToken: Schema.String,
})

export type CompleteUserRegistrationRequest = Schema.Schema.Type<
  typeof CompleteUserRegistrationRequestSchema
>

export const CountrySchema = Schema.Struct({ code: Schema.String, name: Schema.String })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CreateCollectionRequestSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  length: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(6),
    Schema.isLessThanOrEqualTo(255),
  ),
  organizationId: Schema.String.annotate({ jsonSchemaExamples: ['de.acme'] }),
  type: Schema.Literals(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
})

export type CreateCollectionRequest = Schema.Schema.Type<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ).annotate({ description: 'The total number of GUIDs to create', jsonSchemaExamples: [1] }),
  length: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(7),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({ description: 'The charactersequence length of the GUID', jsonSchemaExamples: [40] }),
  organizationId: Schema.String.annotate({
    description: 'The namespace of the organization where the generated GUIDs should be assigned.',
    jsonSchemaExamples: ['de.acme'],
  }),
}).annotate({ description: 'GUID creation information' })

export type CreateGuidRequest = Schema.Schema.Type<typeof CreateGuidRequestSchema>

export const VisibilitySchema = Schema.Struct({
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      jsonSchemaExamples: [true],
    }),
  ),
  sharedOrganizationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      jsonSchemaExamples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
  ),
})

export type Visibility = Schema.Schema.Type<typeof VisibilitySchema>

export const DocumentSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'File Name', jsonSchemaExamples: ['publicInfo.pdf'] }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mime Type', jsonSchemaExamples: ['text/plain'] }),
  ),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The organization's namespace which owns the document",
      jsonSchemaExamples: ['de.bluerain'],
      readOnly: true,
    }),
  ),
  visibility: Schema.optionalKey(VisibilitySchema),
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const VisibilityUpdateSchema = Schema.Struct({
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      jsonSchemaExamples: [true],
    }),
  ),
  sharedWithOrganizationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      jsonSchemaExamples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
  ),
})

export type VisibilityUpdate = Schema.Schema.Type<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'File Name', jsonSchemaExamples: ['publicInfo.pdf'] }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mime Type', jsonSchemaExamples: ['text/plain'] }),
  ),
  visibility: Schema.optionalKey(VisibilityUpdateSchema),
})

export type DocumentUpdate = Schema.Schema.Type<typeof DocumentUpdateSchema>

export const GuidSchema = Schema.Struct({
  createdTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The UTC unix timestamp of when this GUID has been created',
        jsonSchemaExamples: [1517232722],
        readOnly: true,
      }),
  ),
  holderOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the GUID holder',
      readOnly: true,
    }),
  ),
  id4n: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID',
      jsonSchemaExamples: ['3THvgrWxqgTFC4'],
      readOnly: true,
    }),
  ),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the GUID owner',
      readOnly: true,
    }),
  ),
  physicalState: Schema.optionalKey(
    Schema.Literals(['UNATTACHED', 'ATTACHED', 'DETACHED']).annotate({
      description: 'Physical attachment state of the GUID',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The properties of the organization',
      jsonSchemaExamples: ['de.example'],
      readOnly: true,
    }),
  ),
})

export type Guid = Schema.Schema.Type<typeof GuidSchema>

export const GuidAliasSchema = Schema.Struct({
  alias: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'An alias', jsonSchemaExamples: ['alias'] }),
})

export type GuidAlias = Schema.Schema.Type<typeof GuidAliasSchema>

export const GuidCollectionSchema = Schema.Struct({
  createdTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The UTC unix timestamp of when this collection has been created',
        readOnly: true,
      }),
  ),
  holderOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the holder of the collection',
    }),
  ),
  id4n: Schema.optionalKey(Schema.String.annotate({ description: 'The ID', readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the collection owner',
      readOnly: true,
    }),
  ),
  physicalState: Schema.optionalKey(
    Schema.Literals(['UNATTACHED', 'ATTACHED', 'DETACHED']).annotate({
      description: 'Physical attachment state of the collection',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']).annotate({
      readOnly: true,
    }),
  ),
})

export type GuidCollection = Schema.Schema.Type<typeof GuidCollectionSchema>

export const HistoryItemSchema = Schema.Struct({
  additionalProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'History items custom additional properties',
    }),
  ),
  organizationId: Schema.String.annotate({
    description: 'Originator of the history item',
    jsonSchemaExamples: ['org.acme'],
  }),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Owner of the history item',
      jsonSchemaExamples: ['de.bluerain'],
      readOnly: true,
    }),
  ),
  sequenceId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Forms the primary key of the history item together with the GUID and the organizationId',
      jsonSchemaExamples: [9784],
      readOnly: true,
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'History item timestamp',
        jsonSchemaExamples: [1517232722],
        readOnly: true,
      }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'Type of the history item', jsonSchemaExamples: ['DISPATCHED'] }),
  visibility: Schema.optionalKey(VisibilitySchema),
}).annotate({ description: 'GUID history item' })

export type HistoryItem = Schema.Schema.Type<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = Schema.Struct({
  organizationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
      jsonSchemaExamples: ['de.acme'],
    }),
  ),
  visibility: Schema.optionalKey(VisibilitySchema),
}).annotate({ description: 'GUID history item update (diff patch)' })

export type HistoryItemUpdate = Schema.Schema.Type<typeof HistoryItemUpdateSchema>

export const Id4nSchema = Schema.Struct({
  id4n: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID', jsonSchemaExamples: ['3THvgrWxqgTFC4'] }),
  ),
})

export type Id4n = Schema.Schema.Type<typeof Id4nSchema>

export const Id4nPresentationSchema = Schema.Struct({
  createdTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The UTC unix timestamp of when this ID has been created',
        jsonSchemaExamples: [1517232722],
        readOnly: true,
      }),
  ),
  holderOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the holder of the ID',
      jsonSchemaExamples: ['de.example'],
      readOnly: true,
    }),
  ),
  id4n: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID',
      jsonSchemaExamples: ['3THvgrWxqgTFC4'],
      readOnly: true,
    }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization namespace of the ID owner',
      jsonSchemaExamples: ['org.acme'],
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The properties of the organization',
      jsonSchemaExamples: ['de.example'],
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'GUID',
      'ROUTING_COLLECTION',
      'LOGISTIC_COLLECTION',
      'LABELLED_COLLECTION',
    ]).annotate({ description: 'The type of ID', readOnly: true }),
  ),
})

export type Id4nPresentation = Schema.Schema.Type<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = Schema.Struct({
  id4n: Schema.optionalKey(Schema.String.annotate({ description: 'The ID4n' })),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The properties of the ID4n',
    }),
  ),
}).annotate({ description: 'An id4n with its properties' })

export type Id4nProperties = Schema.Schema.Type<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of GS1/MAPP codes.' }),
  ),
}).annotate({ description: 'A list of GS1/MAPP codes' })

export type ListOfGS1s = Schema.Schema.Type<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = Schema.Struct({
  listOfGS1s: ListOfGS1sSchema,
  organizationId: Schema.String.annotate({
    description: 'The organization where the GS1/Mapp code is imported.',
    jsonSchemaExamples: ['de.acme'],
  }),
}).annotate({ description: 'GS1/MAPP codes import information' })

export type ImportGS1CodesRequest = Schema.Schema.Type<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = Schema.Struct({
  list: Schema.optionalKey(
    Schema.Array(Id4nPropertiesSchema).annotate({
      description: 'A list containing the id4n with its properties.',
    }),
  ),
}).annotate({ description: 'A list of id4n properties' })

export type ListOfId4nProperties = Schema.Schema.Type<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = Schema.Struct({
  id4ns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of id4ns.' }),
  ),
}).annotate({ description: 'A list of id4ns' })

export type ListOfId4ns = Schema.Schema.Type<typeof ListOfId4nsSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The id of the organization ( Deprecated: Use namespace instead. )',
        jsonSchemaExamples: [100],
        readOnly: true,
      }),
  ),
  logoURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to a logo of the organization',
      jsonSchemaExamples: ['/api/v1/public/images/abcdef'],
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 254, {
      expected: 'a string of at most 254 characters',
    }),
  ).annotate({ description: 'The name of the organization', jsonSchemaExamples: ['ACME Inc.'] }),
  namespace: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The namespace of the organization', jsonSchemaExamples: ['de.acme'] }),
}).annotate({ description: 'An organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationAddressSchema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 99, {
      expected: 'a string of at most 99 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['MyCity'] }),
  companyName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ACME Inc.'] }),
  ),
  countryCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ).annotate({ description: 'The ISO 3166 two-letter country code', jsonSchemaExamples: ['DE'] }),
  countryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country name',
      jsonSchemaExamples: ['Germany'],
      readOnly: true,
    }),
  ),
  firstname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Max'] }),
  lastname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Muster'] }),
  postCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ jsonSchemaExamples: [12345] }),
  street: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 254, {
      expected: 'a string of at most 254 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Examplestreet 1'] }),
  telephone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: 'The telephone number e.g.',
      jsonSchemaExamples: ['+49 8088 12345'],
    }),
  ),
})

export type OrganizationAddress = Schema.Schema.Type<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({ description: 'The name of the organization', jsonSchemaExamples: ['ACME Inc.'] }),
  ),
}).annotate({ description: 'An organization' })

export type OrganizationUpdate = Schema.Schema.Type<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  roles: Schema.Array(Schema.String),
  userName: Schema.optionalKey(Schema.String),
})

export type OrganizationUserInvitation = Schema.Schema.Type<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = Schema.Struct({
  invitations: Schema.Array(OrganizationUserInvitationSchema),
})

export type OrganizationUserInvitationListRequest = Schema.Schema.Type<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = Schema.Struct({
  elements: Schema.Array(ApiKeyPresentationSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfApiKeyPresentation = Schema.Schema.Type<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = Schema.Struct({
  elements: Schema.Array(ApiKeyPrivilegeSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfApiKeyPrivilege = Schema.Schema.Type<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = Schema.Struct({
  elements: Schema.Array(ApiKeyPrivilegeInfoSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfApiKeyPrivilegeInfo = Schema.Schema.Type<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = Schema.Struct({
  elements: Schema.Array(ChangeLogEntrySchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfChangeLogEntry = Schema.Schema.Type<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = Schema.Struct({
  elements: Schema.Array(CountrySchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfCountry = Schema.Schema.Type<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = Schema.Struct({
  elements: Schema.Array(DocumentSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfDocument = Schema.Schema.Type<
  typeof PaginatedResponseOfDocumentSchema
>

export const PaginatedResponseOfGuidSchema = Schema.Struct({
  elements: Schema.Array(GuidSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfGuid = Schema.Schema.Type<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = Schema.Struct({
  elements: Schema.Array(GuidCollectionSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfGuidCollection = Schema.Schema.Type<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = Schema.Struct({
  elements: Schema.Array(HistoryItemSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfHistoryItem = Schema.Schema.Type<
  typeof PaginatedResponseOfHistoryItemSchema
>

export const PaginatedResponseOfId4nPresentationSchema = Schema.Struct({
  elements: Schema.Array(Id4nPresentationSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfId4nPresentation = Schema.Schema.Type<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = Schema.Struct({
  elements: Schema.Array(OrganizationSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfOrganization = Schema.Schema.Type<
  typeof PaginatedResponseOfOrganizationSchema
>

export const PartnerOrganizationSchema = Schema.Struct({
  logoURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to a logo of the organization',
      jsonSchemaExamples: ['/api/v1/public/images/abcdef'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({
      description: 'The name of the organization',
      jsonSchemaExamples: ['ACME Inc.'],
      readOnly: true,
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The namespace of the organization',
      jsonSchemaExamples: ['de.acme'],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A partner organization' })

export type PartnerOrganization = Schema.Schema.Type<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = Schema.Struct({
  elements: Schema.Array(PartnerOrganizationSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfPartnerOrganization = Schema.Schema.Type<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  privileges: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = Schema.Struct({
  elements: Schema.Array(RoleSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfRole = Schema.Schema.Type<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type UserPresentation = Schema.Schema.Type<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = Schema.Struct({
  elements: Schema.Array(UserPresentationSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfUserPresentation = Schema.Schema.Type<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(Schema.String)),
  user: Schema.optionalKey(UserPresentationSchema),
})

export type UserRoles = Schema.Schema.Type<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = Schema.Struct({
  elements: Schema.Array(UserRolesSchema),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfUserRoles = Schema.Schema.Type<
  typeof PaginatedResponseOfUserRolesSchema
>

export const PaginatedResponseOfstringSchema = Schema.Struct({
  elements: Schema.Array(Schema.String),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of returned elements',
    jsonSchemaExamples: [100],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Starting with the n-th element',
    jsonSchemaExamples: [0],
  }),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of elements',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type PaginatedResponseOfstring = Schema.Schema.Type<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = Schema.Struct({ username: Schema.String })

export type PasswordResetRequest = Schema.Schema.Type<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = Schema.Struct({
  password: Schema.String,
  token: Schema.String,
})

export type PasswordResetVerificationRequest = Schema.Schema.Type<
  typeof PasswordResetVerificationRequestSchema
>

export const PublicImagePresentationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The uri/url of the image',
      jsonSchemaExamples: ['/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc'],
      readOnly: true,
    }),
  ),
})

export type PublicImagePresentation = Schema.Schema.Type<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = Schema.Struct({
  active: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['<default>'] }),
  waitingMessages: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of queued messages', jsonSchemaExamples: [true] }),
  ),
})

export type QueuePresentation = Schema.Schema.Type<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this value is set to false the queue will be deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<default>'] })),
  purgeQueue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set this value to true if you want to purge the queue.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type QueueUpdateRequest = Schema.Schema.Type<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = Schema.Struct({
  token: Schema.String,
})

export type RegistrationVerificationTokenPresentation = Schema.Schema.Type<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = Schema.Struct({ privilege: Schema.String })

export type RemoveApiKeyPrivilegeRequest = Schema.Schema.Type<
  typeof RemoveApiKeyPrivilegeRequestSchema
>

export const RemovePartnerRequestSchema = Schema.Struct({
  organizationId: Schema.String.annotate({
    description: 'The namespace of the partner organization to remove',
    jsonSchemaExamples: ['org.acme'],
  }),
})

export type RemovePartnerRequest = Schema.Schema.Type<typeof RemovePartnerRequestSchema>

export const RouteSchema = Schema.Struct({
  params: Schema.Record(Schema.String, Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  public: Schema.Boolean,
  type: Schema.String,
  validUntil: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const RoutingOptionsSchema = Schema.Struct({
  deleteOutdatedRoutes: Schema.optionalKey(Schema.Boolean),
})

export type RoutingOptions = Schema.Schema.Type<typeof RoutingOptionsSchema>

export const RoutingFileSchema = Schema.Struct({
  options: Schema.optionalKey(RoutingOptionsSchema),
  routes: Schema.Array(RouteSchema),
})

export type RoutingFile = Schema.Schema.Type<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = Schema.Struct({
  organizationId: Schema.optionalKey(Schema.String),
  routing: RoutingFileSchema,
})

export type RoutingFileRequest = Schema.Schema.Type<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = Schema.Struct({
  data: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Custom data in a map. You may use JSON content',
    jsonSchemaExamples: ['x = y'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The name of the message (organisation specific)',
    jsonSchemaExamples: ['<event name>'],
  }),
})

export type SendCustomMessage = Schema.Schema.Type<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = Schema.Struct({
  listing: Schema.Record(Schema.String, Schema.Number),
})

export type ServiceCosts = Schema.Schema.Type<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = Schema.Struct({ message: Schema.String })

export type SimpleMessageResponse = Schema.Schema.Type<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = Schema.Struct({
  organizationId: Schema.String.annotate({
    description:
      'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
    jsonSchemaExamples: ['de.id4i'],
  }),
})

export type TransferReceiveInfo = Schema.Schema.Type<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = Schema.Struct({
  holderOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current holder of the object',
      jsonSchemaExamples: ['de.id4i'],
      readOnly: true,
    }),
  ),
  keepOwnership: Schema.Boolean.annotate({
    description: 'Keep the public ownership while transferring the object',
    jsonSchemaExamples: [true],
  }),
  openForClaims: Schema.Boolean.annotate({
    description: 'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
    jsonSchemaExamples: [false],
  }),
  ownerOrganizationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current publicly visible owner of the object',
      jsonSchemaExamples: ['de.bluerain'],
      readOnly: true,
    }),
  ),
  recipientOrganizationIds: Schema.Array(Schema.String).annotate({
    description: 'Allow only these organizations to obtain this object',
    jsonSchemaExamples: [['de.acme', 'com.porsche', 'de.bluerain']],
  }),
})

export type TransferSendInfo = Schema.Schema.Type<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = Schema.Struct({
  email: Schema.String,
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 99, {
      expected: 'a string of at most 99 characters',
    }),
  ),
  username: Schema.String.check(Schema.isPattern(/[a-zA-Z0-9_.-]{6,50}/)),
})

export type UserRegistrationRequest = Schema.Schema.Type<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  message: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type UserRegistrationResponse = Schema.Schema.Type<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  organization: Schema.optionalKey(OrganizationSchema),
  organizationAddress: Schema.optionalKey(OrganizationAddressSchema),
})

export type WhoIsResponse = Schema.Schema.Type<typeof WhoIsResponseSchema>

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
      schema: Schema.Struct({
        content: Schema.instanceOf(File).annotate({ description: 'content' }),
      }),
    },
  },
  required: true,
}

export const putAccountPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordResetVerificationRequestSchema),
  response: Schema.toStandardSchemaV1(SimpleMessageResponseSchema),
})

export const postAccountPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordResetRequestSchema),
  response: Schema.toStandardSchemaV1(SimpleMessageResponseSchema),
})

export const putAccountRegistrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompleteUserRegistrationRequestSchema),
})

export const postAccountRegistrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(UserRegistrationResponseSchema),
})

export const postAccountVerificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegistrationVerificationTokenPresentationSchema),
})

export const getApiV1ApikeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPresentationSchema),
})

export const postApiV1ApikeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiKeyCreationRequestSchema),
  response: Schema.toStandardSchemaV1(ApiKeyPresentationSchema),
})

export const getApiV1ApikeysPrivilegesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4nConcerning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeInfoSchema),
})

export const getApiV1ApikeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiKeyPresentationSchema),
})

export const putApiV1ApikeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(ApiKeyChangeRequestSchema),
})

export const deleteApiV1ApikeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const getApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeSchema),
})

export const postApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(AddApiKeyPrivilegeRequestSchema),
})

export const deleteApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(RemoveApiKeyPrivilegeRequestSchema),
})

export const getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfId4nPresentationSchema),
})

export const postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfId4nsSchema),
})

export const deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfId4nsSchema),
})

export const getApiV1BillingOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceCostsSchema),
})

export const getApiV1BillingOrganizationIdPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BillingPositionSchema)),
})

export const getApiV1ChangelogOrganizationOrganizationIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageMimeType: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('text/mustache')),
      ),
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfChangeLogEntrySchema),
})

export const postApiV1CollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCollectionRequestSchema),
  response: Schema.toStandardSchemaV1(Id4nSchema),
})

export const getApiV1CollectionsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  response: Schema.toStandardSchemaV1(GuidCollectionSchema),
})

export const deleteApiV1CollectionsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
})

export const patchApiV1CollectionsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(GuidCollectionSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1CollectionsId4nElementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      organizationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema),
})

export const postApiV1CollectionsId4nElementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfId4nsSchema),
})

export const deleteApiV1CollectionsId4nElementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(ListOfId4nsSchema),
})

export const getApiV1CountriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfCountrySchema),
})

export const getApiV1DocumentsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema),
})

export const getApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema),
})

export const putApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ content: Schema.instanceOf(File).annotate({ description: 'content' }) }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ content: Schema.instanceOf(File).annotate({ description: 'content' }) }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
})

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DocumentUpdateSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postApiV1GuidsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateGuidRequestSchema),
  response: Schema.toStandardSchemaV1(ListOfId4nsSchema),
})

export const getApiV1GuidsWithoutCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema),
})

export const getApiV1GuidsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GuidSchema),
})

export const patchApiV1GuidsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(GuidSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1HistoryId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includePrivate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      organization: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal('CREATED'),
          Schema.Literal('DESTROYED'),
          Schema.Literal('RECYCLED'),
          Schema.Literal('SHIPMENT_PREPARED'),
          Schema.Literal('STORED'),
          Schema.Literal('RETRIEVED_FROM_STORAGE'),
          Schema.Literal('PACKAGED'),
          Schema.Literal('DISPATCHED'),
          Schema.Literal('RECEIVED'),
          Schema.Literal('DELIVERY_REFUSED'),
          Schema.Literal('REPROCESSING_STARTED'),
          Schema.Literal('REPROCESSING_STEP_STARTED'),
          Schema.Literal('REPROCESSING_STEP_CANCELLED'),
          Schema.Literal('REPROCESSING_STEP_FINISHED'),
          Schema.Literal('REPROCESSING_CANCELLED'),
          Schema.Literal('REPROCESSING_FINISHED'),
          Schema.Literal('DISASSEMBLED'),
          Schema.Literal('MAINTENANCE_STARTED'),
          Schema.Literal('MAINTENANCE_STEP_STARTED'),
          Schema.Literal('MAINTENANCE_STEP_CANCELLED'),
          Schema.Literal('MAINTENANCE_STEP_FINISHED'),
          Schema.Literal('MAINTENANCE_CANCELLED'),
          Schema.Literal('MAINTENANCE_FINISHED'),
          Schema.Literal('PRODUCTION_STARTED'),
          Schema.Literal('PRODUCTION_CANCELLED'),
          Schema.Literal('PRODUCTION_FINISHED'),
          Schema.Literal('PRODUCTION_STEP_STARTED'),
          Schema.Literal('PRODUCTION_STEP_CANCELLED'),
          Schema.Literal('PRODUCTION_STEP_FINISHED'),
          Schema.Literal('QUALITY_CHECK_PERFORMED'),
        ]),
      ),
      qualifier: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema),
})

export const postApiV1HistoryId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(HistoryItemSchema),
})

export const getApiV1HistoryId4nOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id4n: Schema.String, organizationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includePrivate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema),
})

export const getApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4n: Schema.String,
      organizationId: Schema.String,
      sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(HistoryItemSchema),
})

export const patchApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4n: Schema.String,
      organizationId: Schema.String,
      sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryItemUpdateSchema),
  response: Schema.toStandardSchemaV1(HistoryItemSchema),
})

export const putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4n: Schema.String,
      organizationId: Schema.String,
      sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(VisibilitySchema),
  response: Schema.toStandardSchemaV1(HistoryItemSchema),
})

export const getApiV1Id4nsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Id4nPresentationSchema),
})

export const getApiV1Id4nsId4nAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const postApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4n: Schema.String,
      aliasType: Schema.Literals([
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
  ),
  json: Schema.toStandardSchemaV1(GuidAliasSchema),
})

export const deleteApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4n: Schema.String,
      aliasType: Schema.Literals([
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
  ),
})

export const getApiV1Id4nsId4nCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema),
})

export const getApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const deleteApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const patchApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const postApiV1ImportGs1Handler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportGS1CodesRequestSchema),
})

export const getApiV1InfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AppInfoPresentationSchema),
})

export const getApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.optionalKey(Schema.String),
      'content-length': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1MultipleId4nsPropertiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id4ns: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      organizationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOfId4nPropertiesSchema),
})

export const postApiV1OrganizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrganizationSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationUpdateSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const getApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationAddressSchema),
})

export const putApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationAddressSchema),
  response: Schema.toStandardSchemaV1(OrganizationAddressSchema),
})

export const deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const getApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationAddressSchema),
})

export const putApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationAddressSchema),
  response: Schema.toStandardSchemaV1(OrganizationAddressSchema),
})

export const getApiV1OrganizationsOrganizationIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
      ),
      label: Schema.optionalKey(Schema.String),
      labelPrefix: Schema.optionalKey(Schema.String),
      property: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema),
})

export const postApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'An image containing the new logo.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicImagePresentationSchema),
})

export const deleteApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const getApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(QueuePresentationSchema),
})

export const patchApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(QueueUpdateRequestSchema),
})

export const postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    json: Schema.toStandardSchemaV1(SendCustomMessageSchema),
  })

export const getApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfPartnerOrganizationSchema),
})

export const putApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(AddPartnerRequestSchema),
})

export const deleteApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(RemovePartnerRequestSchema),
})

export const getApiV1OrganizationsOrganizationIdPrivilegesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfUserRolesSchema),
})

export const getApiV1OrganizationsOrganizationIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema),
})

export const postApiV1OrganizationsOrganizationIdUsersInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationUserInvitationListRequestSchema),
})

export const getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfstringSchema),
})

export const postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ChangeRoleRequestSchema),
})

export const deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ChangeRoleRequestSchema),
})

export const getApiV1PublicDocumentsId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.optionalKey(Schema.String),
      owner: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema),
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, id4n: Schema.String, fileName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiV1PublicHistoryId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema),
})

export const getApiV1PublicImageImageIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ imageID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV1PublicOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getApiV1PublicRoutesId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web'))),
      interpolate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RouteSchema)),
})

export const getApiV1RolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      privilege: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfRoleSchema),
})

export const getApiV1RoutingfilesId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RoutingFileSchema),
})

export const putApiV1RoutingfilesId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(RoutingFileRequestSchema),
})

export const getApiV1RoutingfilesId4nRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      privateRoutes: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      publicRoutes: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      interpolate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RouteSchema),
})

export const getApiV1RoutingfilesId4nRoutesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.optionalKey(Schema.String),
      interpolate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RouteSchema)),
})

export const getApiV1SearchGuidsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alias: Schema.String,
      aliasType: Schema.Literals([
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
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema),
})

export const getApiV1SearchGuidsAliasesTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Literals([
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
  ),
})

export const putApiV1TransfersId4nReceiveInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferReceiveInfoSchema),
})

export const getApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  response: Schema.toStandardSchemaV1(TransferSendInfoSchema),
})

export const putApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferSendInfoSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1UserOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfOrganizationSchema),
})

export const getApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      usernamePrefix: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema),
})

export const getApiV1UsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserPresentationSchema),
})

export const getGoGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })),
})

export const postLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountCredentialsSchema),
})

export const getWhoisId4nHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })),
  response: Schema.toStandardSchemaV1(WhoIsResponseSchema),
})
