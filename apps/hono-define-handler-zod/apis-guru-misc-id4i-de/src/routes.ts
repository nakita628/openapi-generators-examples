import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountCredentialsSchema = z.object({
  login: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type AccountCredentials = z.infer<typeof AccountCredentialsSchema>

export const AddApiKeyPrivilegeRequestSchema = z.object({ privilege: z.string() })

export type AddApiKeyPrivilegeRequest = z.infer<typeof AddApiKeyPrivilegeRequestSchema>

export const AddPartnerRequestSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description: 'The namespace of the partner organization to add',
      examples: ['org.acme'],
    }),
})

export type AddPartnerRequest = z.infer<typeof AddPartnerRequestSchema>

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

export const ApiErrorSchema: z.ZodType<ApiErrorType> = z.object({
  code: z.enum([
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
  errorId: z.string(),
  errorList: z.array(z.lazy(() => ApiErrorSchema)),
  message: z.string(),
})

export type ApiError = z.infer<typeof ApiErrorSchema>

export const ApiKeyChangeRequestSchema = z.object({
  active: z.boolean().exactOptional(),
  newLabel: z.string().min(5).max(50),
})

export type ApiKeyChangeRequest = z.infer<typeof ApiKeyChangeRequestSchema>

export const ApiKeyCreationRequestSchema = z.object({
  label: z.string().min(5).max(50),
  organizationId: z.string().meta({ examples: ['de.acme'] }),
  secret: z.string().min(10).max(500),
})

export type ApiKeyCreationRequest = z.infer<typeof ApiKeyCreationRequestSchema>

export const ApiKeyPresentationSchema = z.object({
  active: z.boolean().meta({ description: 'Whether this API key is active', examples: [true] }),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this api key has been created',
      examples: [1517232722],
    }),
  createdBy: z.string().meta({ examples: ['user123'] }),
  key: z
    .string()
    .meta({
      description: 'The api key identifier',
      examples: ['39978f49-6ff1-4147-bf0f-9910185084b7'],
    }),
  label: z
    .string()
    .meta({ description: 'The label / name of the api key', examples: ['My Api Key'] }),
  organizationId: z
    .string()
    .meta({
      description: 'The organization namespace this api key belongs to',
      examples: ['de.acme'],
    }),
})

export type ApiKeyPresentation = z.infer<typeof ApiKeyPresentationSchema>

export const ApiKeyPrivilegeSchema = z.object({
  id4nAssociated: z.boolean(),
  privilege: z.string(),
})

export type ApiKeyPrivilege = z.infer<typeof ApiKeyPrivilegeSchema>

export const ApiKeyPrivilegeInfoSchema = z.object({
  allowsBillableOperations: z.boolean().exactOptional(),
  helpText: z.string().exactOptional(),
  id4nAssociated: z.boolean(),
  name: z.string(),
})

export type ApiKeyPrivilegeInfo = z.infer<typeof ApiKeyPrivilegeInfoSchema>

export const AppInfoPresentationSchema = z.object({
  branch: z.string().exactOptional(),
  commitTime: z.string().exactOptional(),
  name: z.string().exactOptional(),
  productionMode: z.boolean().exactOptional(),
  revision: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type AppInfoPresentation = z.infer<typeof AppInfoPresentationSchema>

export const BillingPositionSchema = z.object({
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  count: z.number(),
  description: z.string(),
  service: z.string(),
  singlePrice: z.number(),
  sum: z.number(),
  unit: z.string(),
})

export type BillingPosition = z.infer<typeof BillingPositionSchema>

export const ChangeLogEntrySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique id of the changelog entry',
        examples: ['e100123'],
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'The message as template or rendered as plain text',
        examples: ['User {{&user}} has changed the title of {{&object}}'],
        readOnly: true,
      })
      .exactOptional(),
    messageProperties: z
      .record(z.string(), z.object({}))
      .meta({
        description:
          'The values of the properties in the message. May be nested as object with a value field ',
        examples: [{ object: 'nearly every object', user: { type: 'user', value: 'a.vratny' } }],
        readOnly: true,
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The UTC unix timestamp when this change occurred',
        examples: [1517232722],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A changelog entry' })

export type ChangeLogEntry = z.infer<typeof ChangeLogEntrySchema>

export const ChangeRoleRequestSchema = z.object({ roles: z.array(z.string()).exactOptional() })

export type ChangeRoleRequest = z.infer<typeof ChangeRoleRequestSchema>

export const CompleteUserRegistrationRequestSchema = z.object({
  password: z.string().min(8).max(99),
  username: z.string().regex(/[a-zA-Z0-9_.-]{6,50}/),
  verificationToken: z.string(),
})

export type CompleteUserRegistrationRequest = z.infer<typeof CompleteUserRegistrationRequestSchema>

export const CountrySchema = z.object({ code: z.string(), name: z.string() })

export type Country = z.infer<typeof CountrySchema>

export const CreateCollectionRequestSchema = z.object({
  label: z.string().min(5).max(128).exactOptional(),
  length: z.int32().min(6).max(255),
  organizationId: z.string().meta({ examples: ['de.acme'] }),
  type: z.enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
})

export type CreateCollectionRequest = z.infer<typeof CreateCollectionRequestSchema>

export const CreateGuidRequestSchema = z
  .object({
    count: z
      .int32()
      .min(1)
      .max(1000)
      .meta({ description: 'The total number of GUIDs to create', examples: [1] }),
    length: z
      .int32()
      .min(7)
      .max(255)
      .meta({ description: 'The charactersequence length of the GUID', examples: [40] }),
    organizationId: z
      .string()
      .meta({
        description:
          'The namespace of the organization where the generated GUIDs should be assigned.',
        examples: ['de.acme'],
      }),
  })
  .meta({ description: 'GUID creation information' })

export type CreateGuidRequest = z.infer<typeof CreateGuidRequestSchema>

export const VisibilitySchema = z.object({
  public: z
    .boolean()
    .meta({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    })
    .exactOptional(),
  sharedOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    })
    .exactOptional(),
})

export type Visibility = z.infer<typeof VisibilitySchema>

export const DocumentSchema = z.object({
  filename: z
    .string()
    .meta({ description: 'File Name', examples: ['publicInfo.pdf'] })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'Mime Type', examples: ['text/plain'] })
    .exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({
      description: "The organization's namespace which owns the document",
      examples: ['de.bluerain'],
      readOnly: true,
    })
    .exactOptional(),
  visibility: VisibilitySchema.exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const VisibilityUpdateSchema = z.object({
  public: z
    .boolean()
    .meta({
      description: 'Document is publicly readable (if ID4N is owned by the same organization)',
      examples: [true],
    })
    .exactOptional(),
  sharedWithOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Document is readable by these organizations (independend of ID4N ownership)',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    })
    .exactOptional(),
})

export type VisibilityUpdate = z.infer<typeof VisibilityUpdateSchema>

export const DocumentUpdateSchema = z.object({
  filename: z
    .string()
    .meta({ description: 'File Name', examples: ['publicInfo.pdf'] })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'Mime Type', examples: ['text/plain'] })
    .exactOptional(),
  visibility: VisibilityUpdateSchema.exactOptional(),
})

export type DocumentUpdate = z.infer<typeof DocumentUpdateSchema>

export const GuidSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this GUID has been created',
      examples: [1517232722],
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the GUID holder', readOnly: true })
    .exactOptional(),
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true })
    .exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the GUID owner', readOnly: true })
    .exactOptional(),
  physicalState: z
    .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
    .meta({ description: 'Physical attachment state of the GUID' })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
})

export type Guid = z.infer<typeof GuidSchema>

export const GuidAliasSchema = z.object({
  alias: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'An alias', examples: ['alias'] }),
})

export type GuidAlias = z.infer<typeof GuidAliasSchema>

export const GuidCollectionSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this collection has been created',
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the holder of the collection' })
    .exactOptional(),
  id4n: z.string().meta({ description: 'The ID', readOnly: true }).exactOptional(),
  label: z.string().min(5).max(128).exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({ description: 'Organization namespace of the collection owner', readOnly: true })
    .exactOptional(),
  physicalState: z
    .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
    .meta({ description: 'Physical attachment state of the collection' })
    .exactOptional(),
  type: z
    .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GuidCollection = z.infer<typeof GuidCollectionSchema>

export const HistoryItemSchema = z
  .object({
    additionalProperties: z
      .record(z.string(), z.string())
      .meta({ description: 'History items custom additional properties' })
      .exactOptional(),
    organizationId: z
      .string()
      .meta({ description: 'Originator of the history item', examples: ['org.acme'] }),
    ownerOrganizationId: z
      .string()
      .meta({ description: 'Owner of the history item', examples: ['de.bluerain'], readOnly: true })
      .exactOptional(),
    sequenceId: z
      .int32()
      .meta({
        description:
          'Forms the primary key of the history item together with the GUID and the organizationId',
        examples: [9784],
        readOnly: true,
      })
      .exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'History item timestamp', examples: [1517232722], readOnly: true })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Type of the history item', examples: ['DISPATCHED'] }),
    visibility: VisibilitySchema.exactOptional(),
  })
  .meta({ description: 'GUID history item' })

export type HistoryItem = z.infer<typeof HistoryItemSchema>

export const HistoryItemUpdateSchema = z
  .object({
    organizationId: z
      .string()
      .meta({
        description:
          'New organization id displayed for this item. If given, must match the holder of GUID and the organization the history item is found under.',
        examples: ['de.acme'],
      })
      .exactOptional(),
    visibility: VisibilitySchema.exactOptional(),
  })
  .meta({ description: 'GUID history item update (diff patch)' })

export type HistoryItemUpdate = z.infer<typeof HistoryItemUpdateSchema>

export const Id4nSchema = z.object({
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'] })
    .exactOptional(),
})

export type Id4n = z.infer<typeof Id4nSchema>

export const Id4nPresentationSchema = z.object({
  createdTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The UTC unix timestamp of when this ID has been created',
      examples: [1517232722],
      readOnly: true,
    })
    .exactOptional(),
  holderOrganizationId: z
    .string()
    .meta({
      description: 'Organization namespace of the holder of the ID',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
  id4n: z
    .string()
    .meta({ description: 'The ID', examples: ['3THvgrWxqgTFC4'], readOnly: true })
    .exactOptional(),
  label: z.string().meta({ readOnly: true }).exactOptional(),
  ownerOrganizationId: z
    .string()
    .meta({
      description: 'Organization namespace of the ID owner',
      examples: ['org.acme'],
      readOnly: true,
    })
    .exactOptional(),
  properties: z
    .record(z.string(), z.string())
    .meta({
      description: 'The properties of the organization',
      examples: ['de.example'],
      readOnly: true,
    })
    .exactOptional(),
  type: z
    .enum(['GUID', 'ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
    .meta({ description: 'The type of ID', readOnly: true })
    .exactOptional(),
})

export type Id4nPresentation = z.infer<typeof Id4nPresentationSchema>

export const Id4nPropertiesSchema = z
  .object({
    id4n: z.string().meta({ description: 'The ID4n' }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'The properties of the ID4n' })
      .exactOptional(),
  })
  .meta({ description: 'An id4n with its properties' })

export type Id4nProperties = z.infer<typeof Id4nPropertiesSchema>

export const ListOfGS1sSchema = z
  .object({
    codes: z.array(z.string()).meta({ description: 'A list of GS1/MAPP codes.' }).exactOptional(),
  })
  .meta({ description: 'A list of GS1/MAPP codes' })

export type ListOfGS1s = z.infer<typeof ListOfGS1sSchema>

export const ImportGS1CodesRequestSchema = z
  .object({
    listOfGS1s: ListOfGS1sSchema,
    organizationId: z
      .string()
      .meta({
        description: 'The organization where the GS1/Mapp code is imported.',
        examples: ['de.acme'],
      }),
  })
  .meta({ description: 'GS1/MAPP codes import information' })

export type ImportGS1CodesRequest = z.infer<typeof ImportGS1CodesRequestSchema>

export const ListOfId4nPropertiesSchema = z
  .object({
    list: z
      .array(Id4nPropertiesSchema)
      .meta({ description: 'A list containing the id4n with its properties.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of id4n properties' })

export type ListOfId4nProperties = z.infer<typeof ListOfId4nPropertiesSchema>

export const ListOfId4nsSchema = z
  .object({ id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional() })
  .meta({ description: 'A list of id4ns' })

export type ListOfId4ns = z.infer<typeof ListOfId4nsSchema>

export const OrganizationSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The id of the organization ( Deprecated: Use namespace instead. )',
        examples: [100],
        readOnly: true,
      })
      .exactOptional(),
    logoURL: z
      .string()
      .meta({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({ description: 'The name of the organization', examples: ['ACME Inc.'] }),
    namespace: z
      .string()
      .min(3)
      .max(255)
      .meta({ description: 'The namespace of the organization', examples: ['de.acme'] }),
  })
  .meta({ description: 'An organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationAddressSchema = z.object({
  city: z
    .string()
    .min(2)
    .max(99)
    .meta({ examples: ['MyCity'] }),
  companyName: z
    .string()
    .min(0)
    .max(254)
    .meta({ examples: ['ACME Inc.'] })
    .exactOptional(),
  countryCode: z
    .string()
    .min(0)
    .max(2)
    .meta({ description: 'The ISO 3166 two-letter country code', examples: ['DE'] }),
  countryName: z
    .string()
    .meta({ description: 'The country name', examples: ['Germany'], readOnly: true })
    .exactOptional(),
  firstname: z
    .string()
    .min(0)
    .max(255)
    .meta({ examples: ['Max'] }),
  lastname: z
    .string()
    .min(0)
    .max(255)
    .meta({ examples: ['Muster'] }),
  postCode: z
    .string()
    .min(2)
    .max(40)
    .meta({ examples: [12345] }),
  street: z
    .string()
    .min(3)
    .max(254)
    .meta({ examples: ['Examplestreet 1'] }),
  telephone: z
    .string()
    .min(0)
    .max(99)
    .meta({ description: 'The telephone number e.g.', examples: ['+49 8088 12345'] })
    .exactOptional(),
})

export type OrganizationAddress = z.infer<typeof OrganizationAddressSchema>

export const OrganizationUpdateSchema = z
  .object({
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({ description: 'The name of the organization', examples: ['ACME Inc.'] })
      .exactOptional(),
  })
  .meta({ description: 'An organization' })

export type OrganizationUpdate = z.infer<typeof OrganizationUpdateSchema>

export const OrganizationUserInvitationSchema = z.object({
  email: z.string().exactOptional(),
  roles: z.array(z.string()),
  userName: z.string().exactOptional(),
})

export type OrganizationUserInvitation = z.infer<typeof OrganizationUserInvitationSchema>

export const OrganizationUserInvitationListRequestSchema = z.object({
  invitations: z.array(OrganizationUserInvitationSchema),
})

export type OrganizationUserInvitationListRequest = z.infer<
  typeof OrganizationUserInvitationListRequestSchema
>

export const PaginatedResponseOfApiKeyPresentationSchema = z.object({
  elements: z.array(ApiKeyPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPresentation = z.infer<
  typeof PaginatedResponseOfApiKeyPresentationSchema
>

export const PaginatedResponseOfApiKeyPrivilegeSchema = z.object({
  elements: z.array(ApiKeyPrivilegeSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPrivilege = z.infer<
  typeof PaginatedResponseOfApiKeyPrivilegeSchema
>

export const PaginatedResponseOfApiKeyPrivilegeInfoSchema = z.object({
  elements: z.array(ApiKeyPrivilegeInfoSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfApiKeyPrivilegeInfo = z.infer<
  typeof PaginatedResponseOfApiKeyPrivilegeInfoSchema
>

export const PaginatedResponseOfChangeLogEntrySchema = z.object({
  elements: z.array(ChangeLogEntrySchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfChangeLogEntry = z.infer<
  typeof PaginatedResponseOfChangeLogEntrySchema
>

export const PaginatedResponseOfCountrySchema = z.object({
  elements: z.array(CountrySchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfCountry = z.infer<typeof PaginatedResponseOfCountrySchema>

export const PaginatedResponseOfDocumentSchema = z.object({
  elements: z.array(DocumentSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfDocument = z.infer<typeof PaginatedResponseOfDocumentSchema>

export const PaginatedResponseOfGuidSchema = z.object({
  elements: z.array(GuidSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfGuid = z.infer<typeof PaginatedResponseOfGuidSchema>

export const PaginatedResponseOfGuidCollectionSchema = z.object({
  elements: z.array(GuidCollectionSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfGuidCollection = z.infer<
  typeof PaginatedResponseOfGuidCollectionSchema
>

export const PaginatedResponseOfHistoryItemSchema = z.object({
  elements: z.array(HistoryItemSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfHistoryItem = z.infer<typeof PaginatedResponseOfHistoryItemSchema>

export const PaginatedResponseOfId4nPresentationSchema = z.object({
  elements: z.array(Id4nPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfId4nPresentation = z.infer<
  typeof PaginatedResponseOfId4nPresentationSchema
>

export const PaginatedResponseOfOrganizationSchema = z.object({
  elements: z.array(OrganizationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfOrganization = z.infer<typeof PaginatedResponseOfOrganizationSchema>

export const PartnerOrganizationSchema = z
  .object({
    logoURL: z
      .string()
      .meta({
        description: 'URL to a logo of the organization',
        examples: ['/api/v1/public/images/abcdef'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(3)
      .max(254)
      .meta({
        description: 'The name of the organization',
        examples: ['ACME Inc.'],
        readOnly: true,
      })
      .exactOptional(),
    namespace: z
      .string()
      .min(3)
      .max(255)
      .meta({
        description: 'The namespace of the organization',
        examples: ['de.acme'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A partner organization' })

export type PartnerOrganization = z.infer<typeof PartnerOrganizationSchema>

export const PaginatedResponseOfPartnerOrganizationSchema = z.object({
  elements: z.array(PartnerOrganizationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfPartnerOrganization = z.infer<
  typeof PaginatedResponseOfPartnerOrganizationSchema
>

export const RoleSchema = z.object({
  name: z.string().exactOptional(),
  privileges: z.array(z.string()).exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const PaginatedResponseOfRoleSchema = z.object({
  elements: z.array(RoleSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfRole = z.infer<typeof PaginatedResponseOfRoleSchema>

export const UserPresentationSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserPresentation = z.infer<typeof UserPresentationSchema>

export const PaginatedResponseOfUserPresentationSchema = z.object({
  elements: z.array(UserPresentationSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfUserPresentation = z.infer<
  typeof PaginatedResponseOfUserPresentationSchema
>

export const UserRolesSchema = z.object({
  roles: z.array(z.string()).exactOptional(),
  user: UserPresentationSchema.exactOptional(),
})

export type UserRoles = z.infer<typeof UserRolesSchema>

export const PaginatedResponseOfUserRolesSchema = z.object({
  elements: z.array(UserRolesSchema),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfUserRoles = z.infer<typeof PaginatedResponseOfUserRolesSchema>

export const PaginatedResponseOfstringSchema = z.object({
  elements: z.array(z.string()),
  limit: z.int32().meta({ description: 'The number of returned elements', examples: [100] }),
  offset: z.int32().meta({ description: 'Starting with the n-th element', examples: [0] }),
  total: z
    .int32()
    .meta({ description: 'The total number of elements', examples: [200] })
    .exactOptional(),
})

export type PaginatedResponseOfstring = z.infer<typeof PaginatedResponseOfstringSchema>

export const PasswordResetRequestSchema = z.object({ username: z.string() })

export type PasswordResetRequest = z.infer<typeof PasswordResetRequestSchema>

export const PasswordResetVerificationRequestSchema = z.object({
  password: z.string(),
  token: z.string(),
})

export type PasswordResetVerificationRequest = z.infer<
  typeof PasswordResetVerificationRequestSchema
>

export const PublicImagePresentationSchema = z.object({
  uri: z
    .string()
    .meta({
      description: 'The uri/url of the image',
      examples: ['/api/v1/public/image/bc671c63-4a9b-46e7-8c59-9bbe1917e6cc'],
      readOnly: true,
    })
    .exactOptional(),
})

export type PublicImagePresentation = z.infer<typeof PublicImagePresentationSchema>

export const QueuePresentationSchema = z.object({
  active: z.boolean().meta({ examples: [true] }),
  id: z.string().meta({ examples: ['<default>'] }),
  waitingMessages: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of queued messages', examples: [true] })
    .exactOptional(),
})

export type QueuePresentation = z.infer<typeof QueuePresentationSchema>

export const QueueUpdateRequestSchema = z.object({
  active: z
    .boolean()
    .meta({
      description: 'If this value is set to false the queue will be deleted.',
      examples: [true],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['<default>'] })
    .exactOptional(),
  purgeQueue: z
    .boolean()
    .meta({
      description: 'Set this value to true if you want to purge the queue.',
      examples: [false],
    })
    .exactOptional(),
})

export type QueueUpdateRequest = z.infer<typeof QueueUpdateRequestSchema>

export const RegistrationVerificationTokenPresentationSchema = z.object({ token: z.string() })

export type RegistrationVerificationTokenPresentation = z.infer<
  typeof RegistrationVerificationTokenPresentationSchema
>

export const RemoveApiKeyPrivilegeRequestSchema = z.object({ privilege: z.string() })

export type RemoveApiKeyPrivilegeRequest = z.infer<typeof RemoveApiKeyPrivilegeRequestSchema>

export const RemovePartnerRequestSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description: 'The namespace of the partner organization to remove',
      examples: ['org.acme'],
    }),
})

export type RemovePartnerRequest = z.infer<typeof RemovePartnerRequestSchema>

export const RouteSchema = z.object({
  params: z.record(z.string(), z.string()),
  priority: z.int32().exactOptional(),
  public: z.boolean(),
  type: z.string(),
  validUntil: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Route = z.infer<typeof RouteSchema>

export const RoutingOptionsSchema = z.object({ deleteOutdatedRoutes: z.boolean().exactOptional() })

export type RoutingOptions = z.infer<typeof RoutingOptionsSchema>

export const RoutingFileSchema = z.object({
  options: RoutingOptionsSchema.exactOptional(),
  routes: z.array(RouteSchema),
})

export type RoutingFile = z.infer<typeof RoutingFileSchema>

export const RoutingFileRequestSchema = z.object({
  organizationId: z.string().exactOptional(),
  routing: RoutingFileSchema,
})

export type RoutingFileRequest = z.infer<typeof RoutingFileRequestSchema>

export const SendCustomMessageSchema = z.object({
  data: z
    .record(z.string(), z.string())
    .meta({ description: 'Custom data in a map. You may use JSON content', examples: ['x = y'] }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description: 'The name of the message (organisation specific)',
      examples: ['<event name>'],
    }),
})

export type SendCustomMessage = z.infer<typeof SendCustomMessageSchema>

export const ServiceCostsSchema = z.object({ listing: z.record(z.string(), z.number()) })

export type ServiceCosts = z.infer<typeof ServiceCostsSchema>

export const SimpleMessageResponseSchema = z.object({ message: z.string() })

export type SimpleMessageResponse = z.infer<typeof SimpleMessageResponseSchema>

export const TransferReceiveInfoSchema = z.object({
  organizationId: z
    .string()
    .meta({
      description:
        'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
      examples: ['de.id4i'],
    }),
})

export type TransferReceiveInfo = z.infer<typeof TransferReceiveInfoSchema>

export const TransferSendInfoSchema = z.object({
  holderOrganizationId: z
    .string()
    .meta({
      description: 'The current holder of the object',
      examples: ['de.id4i'],
      readOnly: true,
    })
    .exactOptional(),
  keepOwnership: z
    .boolean()
    .meta({
      description: 'Keep the public ownership while transferring the object',
      examples: [true],
    }),
  openForClaims: z
    .boolean()
    .meta({
      description:
        'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
      examples: [false],
    }),
  ownerOrganizationId: z
    .string()
    .meta({
      description: 'The current publicly visible owner of the object',
      examples: ['de.bluerain'],
      readOnly: true,
    })
    .exactOptional(),
  recipientOrganizationIds: z
    .array(z.string())
    .meta({
      description: 'Allow only these organizations to obtain this object',
      examples: [['de.acme', 'com.porsche', 'de.bluerain']],
    }),
})

export type TransferSendInfo = z.infer<typeof TransferSendInfoSchema>

export const UserRegistrationRequestSchema = z.object({
  email: z.string(),
  password: z.string().min(8).max(99),
  username: z.string().regex(/[a-zA-Z0-9_.-]{6,50}/),
})

export type UserRegistrationRequest = z.infer<typeof UserRegistrationRequestSchema>

export const UserRegistrationResponseSchema = z.object({
  email: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  message: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type UserRegistrationResponse = z.infer<typeof UserRegistrationResponseSchema>

export const WhoIsResponseSchema = z.object({
  aliases: z.record(z.string(), z.string()).exactOptional(),
  organization: OrganizationSchema.exactOptional(),
  organizationAddress: OrganizationAddressSchema.exactOptional(),
})

export type WhoIsResponse = z.infer<typeof WhoIsResponseSchema>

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
      schema: z.object({ content: z.file().meta({ description: 'content' }) }),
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
  query: z.object({
    organizationId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfApiKeyPresentationSchema,
})

export const postApiV1ApikeysHandler = defineHandler({
  json: ApiKeyCreationRequestSchema,
  response: ApiKeyPresentationSchema,
})

export const getApiV1ApikeysPrivilegesHandler = defineHandler({
  query: z.object({
    id4nConcerning: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfApiKeyPrivilegeInfoSchema,
})

export const getApiV1ApikeysKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: ApiKeyPresentationSchema,
})

export const putApiV1ApikeysKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: ApiKeyChangeRequestSchema,
})

export const deleteApiV1ApikeysKeyHandler = defineHandler({ param: z.object({ key: z.string() }) })

export const getApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfApiKeyPrivilegeSchema,
})

export const postApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: AddApiKeyPrivilegeRequestSchema,
})

export const deleteApiV1ApikeysKeyPrivilegesHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: RemoveApiKeyPrivilegeRequestSchema,
})

export const getApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: z.object({ key: z.string(), privilege: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfId4nPresentationSchema,
})

export const postApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: z.object({ key: z.string(), privilege: z.string() }),
  json: ListOfId4nsSchema,
})

export const deleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsHandler = defineHandler({
  param: z.object({ key: z.string(), privilege: z.string() }),
  json: ListOfId4nsSchema,
})

export const getApiV1BillingOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    fromDate: z.iso.datetime({ offset: true }).exactOptional(),
    toDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ServiceCostsSchema,
})

export const getApiV1BillingOrganizationIdPositionsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    fromDate: z.iso.datetime({ offset: true }).exactOptional(),
    toDate: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(BillingPositionSchema),
})

export const getApiV1ChangelogOrganizationOrganizationIdIndexHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    messageMimeType: z.string().default('text/mustache').exactOptional(),
    fromDate: z.iso.datetime({ offset: true }).exactOptional(),
    toDate: z.iso.datetime({ offset: true }).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfChangeLogEntrySchema,
})

export const postApiV1CollectionsHandler = defineHandler({
  json: CreateCollectionRequestSchema,
  response: Id4nSchema,
})

export const getApiV1CollectionsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  response: GuidCollectionSchema,
})

export const deleteApiV1CollectionsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
})

export const patchApiV1CollectionsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: GuidCollectionSchema,
  response: z.object({}),
})

export const getApiV1CollectionsId4nElementsHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    organizationId: z.string().exactOptional(),
  }),
  response: PaginatedResponseOfGuidSchema,
})

export const postApiV1CollectionsId4nElementsHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: ListOfId4nsSchema,
})

export const deleteApiV1CollectionsId4nElementsHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: ListOfId4nsSchema,
})

export const getApiV1CountriesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfCountrySchema,
})

export const getApiV1DocumentsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    owner: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfDocumentSchema,
})

export const getApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string() }),
  query: z.object({
    owner: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfDocumentSchema,
})

export const putApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string() }),
  form: z.object({ content: z.file().meta({ description: 'content' }) }),
  response: DocumentSchema,
})

export const postApiV1DocumentsId4nOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string() }),
  form: z.object({ content: z.file().meta({ description: 'content' }) }),
  response: DocumentSchema,
})

export const getApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
  response: z.string(),
})

export const deleteApiV1DocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
})

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
  response: DocumentSchema,
})

export const patchApiV1DocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
  json: DocumentUpdateSchema,
  response: DocumentSchema,
})

export const postApiV1GuidsHandler = defineHandler({
  json: CreateGuidRequestSchema,
  response: ListOfId4nsSchema,
})

export const getApiV1GuidsWithoutCollectionHandler = defineHandler({
  query: z.object({
    organizationId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfGuidSchema,
})

export const getApiV1GuidsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string().exactOptional() }),
  response: GuidSchema,
})

export const patchApiV1GuidsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: GuidSchema,
  response: z.object({}),
})

export const getApiV1HistoryId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    includePrivate: z.stringbool().default(true).exactOptional(),
    organization: z.string().exactOptional(),
    type: z
      .union([
        z.literal('CREATED'),
        z.literal('DESTROYED'),
        z.literal('RECYCLED'),
        z.literal('SHIPMENT_PREPARED'),
        z.literal('STORED'),
        z.literal('RETRIEVED_FROM_STORAGE'),
        z.literal('PACKAGED'),
        z.literal('DISPATCHED'),
        z.literal('RECEIVED'),
        z.literal('DELIVERY_REFUSED'),
        z.literal('REPROCESSING_STARTED'),
        z.literal('REPROCESSING_STEP_STARTED'),
        z.literal('REPROCESSING_STEP_CANCELLED'),
        z.literal('REPROCESSING_STEP_FINISHED'),
        z.literal('REPROCESSING_CANCELLED'),
        z.literal('REPROCESSING_FINISHED'),
        z.literal('DISASSEMBLED'),
        z.literal('MAINTENANCE_STARTED'),
        z.literal('MAINTENANCE_STEP_STARTED'),
        z.literal('MAINTENANCE_STEP_CANCELLED'),
        z.literal('MAINTENANCE_STEP_FINISHED'),
        z.literal('MAINTENANCE_CANCELLED'),
        z.literal('MAINTENANCE_FINISHED'),
        z.literal('PRODUCTION_STARTED'),
        z.literal('PRODUCTION_CANCELLED'),
        z.literal('PRODUCTION_FINISHED'),
        z.literal('PRODUCTION_STEP_STARTED'),
        z.literal('PRODUCTION_STEP_CANCELLED'),
        z.literal('PRODUCTION_STEP_FINISHED'),
        z.literal('QUALITY_CHECK_PERFORMED'),
      ])
      .exactOptional(),
    qualifier: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    fromDate: z.iso.datetime({ offset: true }).exactOptional(),
    toDate: z.iso.datetime({ offset: true }).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const postApiV1HistoryId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: HistoryItemSchema,
})

export const getApiV1HistoryId4nOrganizationIdHandler = defineHandler({
  param: z.object({ id4n: z.string(), organizationId: z.string() }),
  query: z.object({
    includePrivate: z.stringbool().default(true).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const getApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: z.object({
    id4n: z.string(),
    organizationId: z.string(),
    sequenceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: HistoryItemSchema,
})

export const patchApiV1HistoryId4nOrganizationIdSequenceIdHandler = defineHandler({
  param: z.object({
    id4n: z.string(),
    organizationId: z.string(),
    sequenceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: HistoryItemUpdateSchema,
  response: HistoryItemSchema,
})

export const putApiV1HistoryId4nOrganizationIdSequenceIdVisibilityHandler = defineHandler({
  param: z.object({
    id4n: z.string(),
    organizationId: z.string(),
    sequenceId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: VisibilitySchema,
  response: HistoryItemSchema,
})

export const getApiV1Id4nsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string().exactOptional() }),
  response: Id4nPresentationSchema,
})

export const getApiV1Id4nsId4nAliasHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  response: z.record(z.string(), z.string()),
})

export const postApiV1Id4nsId4nAliasAliasTypeHandler = defineHandler({
  param: z.object({
    id4n: z.string(),
    aliasType: z.enum([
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
  param: z.object({
    id4n: z.string(),
    aliasType: z.enum([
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
  param: z.object({ id4n: z.string() }),
  query: z.object({
    organizationId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfGuidCollectionSchema,
})

export const getApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string().exactOptional() }),
  response: z.record(z.string(), z.string()),
})

export const deleteApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string() }),
  json: z.array(z.string()),
})

export const patchApiV1Id4nsId4nPropertiesHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string() }),
  json: z.record(z.string(), z.string()),
})

export const postApiV1ImportGs1Handler = defineHandler({ json: ImportGS1CodesRequestSchema })

export const getApiV1InfoHandler = defineHandler({ response: AppInfoPresentationSchema })

export const getApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: z.object({ organization: z.string(), id4n: z.string() }),
  response: z.string(),
})

export const putApiV1MicrostorageId4nOrganizationHandler = defineHandler({
  param: z.object({ organization: z.string(), id4n: z.string() }),
  header: z.object({
    'content-type': z.string().exactOptional(),
    'content-length': z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiV1MultipleId4nsPropertiesHandler = defineHandler({
  query: z.object({
    id4ns: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    organizationId: z.string().exactOptional(),
  }),
  response: ListOfId4nPropertiesSchema,
})

export const postApiV1OrganizationsHandler = defineHandler({
  json: OrganizationSchema,
  response: OrganizationSchema,
})

export const getApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationSchema,
})

export const putApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OrganizationUpdateSchema,
  response: OrganizationSchema,
})

export const deleteApiV1OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const getApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationAddressSchema,
})

export const putApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OrganizationAddressSchema,
  response: OrganizationAddressSchema,
})

export const deleteApiV1OrganizationsOrganizationIdAddressesBillingHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const getApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationAddressSchema,
})

export const putApiV1OrganizationsOrganizationIdAddressesDefaultHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OrganizationAddressSchema,
  response: OrganizationAddressSchema,
})

export const getApiV1OrganizationsOrganizationIdCollectionsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z
      .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
      .exactOptional(),
    label: z.string().exactOptional(),
    labelPrefix: z.string().exactOptional(),
    property: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfGuidCollectionSchema,
})

export const postApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  form: z.object({ file: z.file().meta({ description: 'An image containing the new logo.' }) }),
  response: PublicImagePresentationSchema,
})

export const deleteApiV1OrganizationsOrganizationIdLogoHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const getApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: QueuePresentationSchema,
})

export const patchApiV1OrganizationsOrganizationIdMessagingHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: QueueUpdateRequestSchema,
})

export const postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageHandler =
  defineHandler({ param: z.object({ organizationId: z.string() }), json: SendCustomMessageSchema })

export const getApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfPartnerOrganizationSchema,
})

export const putApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: AddPartnerRequestSchema,
})

export const deleteApiV1OrganizationsOrganizationIdPartnerHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: RemovePartnerRequestSchema,
})

export const getApiV1OrganizationsOrganizationIdPrivilegesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(z.string()),
})

export const getApiV1OrganizationsOrganizationIdRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfUserRolesSchema,
})

export const getApiV1OrganizationsOrganizationIdUsersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfUserPresentationSchema,
})

export const postApiV1OrganizationsOrganizationIdUsersInviteHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OrganizationUserInvitationListRequestSchema,
})

export const getApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string(), username: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfstringSchema,
})

export const postApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string(), username: z.string() }),
  json: ChangeRoleRequestSchema,
})

export const deleteApiV1OrganizationsOrganizationIdUsersUsernameRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string(), username: z.string() }),
  json: ChangeRoleRequestSchema,
})

export const getApiV1PublicDocumentsId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    organizationId: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfDocumentSchema,
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
  response: z.string(),
})

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataHandler = defineHandler({
  param: z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }),
  response: DocumentSchema,
})

export const getApiV1PublicHistoryId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfHistoryItemSchema,
})

export const getApiV1PublicImageImageIDHandler = defineHandler({
  param: z.object({ imageID: z.string() }),
  response: z.string(),
})

export const getApiV1PublicOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationSchema,
})

export const getApiV1PublicRoutesId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({
    type: z.string().default('web'),
    interpolate: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(RouteSchema),
})

export const getApiV1RolesHandler = defineHandler({
  query: z.object({
    privilege: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfRoleSchema,
})

export const getApiV1RoutingfilesId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  query: z.object({ organizationId: z.string().exactOptional() }),
  response: RoutingFileSchema,
})

export const putApiV1RoutingfilesId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: RoutingFileRequestSchema,
})

export const getApiV1RoutingfilesId4nRouteTypeHandler = defineHandler({
  param: z.object({ id4n: z.string(), type: z.string() }),
  query: z.object({
    privateRoutes: z.stringbool().default(true).exactOptional(),
    publicRoutes: z.stringbool().default(true).exactOptional(),
    interpolate: z.stringbool().default(true).exactOptional(),
  }),
  response: RouteSchema,
})

export const getApiV1RoutingfilesId4nRoutesTypeHandler = defineHandler({
  param: z.object({ id4n: z.string(), type: z.string() }),
  query: z.object({
    organizationId: z.string().exactOptional(),
    interpolate: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(RouteSchema),
})

export const getApiV1SearchGuidsHandler = defineHandler({
  query: z.object({
    alias: z.string(),
    aliasType: z.enum([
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
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfGuidSchema,
})

export const getApiV1SearchGuidsAliasesTypesHandler = defineHandler({
  response: z.array(
    z.enum([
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
  param: z.object({ id4n: z.string() }),
  json: TransferReceiveInfoSchema,
})

export const getApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  response: TransferSendInfoSchema,
})

export const putApiV1TransfersId4nSendInfoHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  json: TransferSendInfoSchema,
  response: z.object({}),
})

export const getApiV1UserOrganizationsHandler = defineHandler({
  query: z.object({
    role: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfOrganizationSchema,
})

export const getApiV1UsersHandler = defineHandler({
  query: z.object({
    usernamePrefix: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PaginatedResponseOfUserPresentationSchema,
})

export const getApiV1UsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: UserPresentationSchema,
})

export const getGoGuidHandler = defineHandler({ param: z.object({ guid: z.string() }) })

export const postLoginHandler = defineHandler({ json: AccountCredentialsSchema })

export const getWhoisId4nHandler = defineHandler({
  param: z.object({ id4n: z.string() }),
  response: WhoIsResponseSchema,
})
