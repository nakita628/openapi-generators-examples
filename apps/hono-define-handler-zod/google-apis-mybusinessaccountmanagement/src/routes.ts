import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptInvitationRequestSchema = z
  .object({})
  .meta({ description: 'Request message for AccessControl.AcceptInvitation.' })

export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequestSchema>

export const PostalAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'Optional. The name of the organization at the address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      })
      .exactOptional(),
    sortingCode: z
      .string()
      .meta({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })

export type PostalAddress = z.infer<typeof PostalAddressSchema>

export const OrganizationInfoSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description: 'Output only. The postal address for the account.',
      readOnly: true,
    }).exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description: 'Output only. The contact number for the organization.',
        readOnly: true,
      })
      .exactOptional(),
    registeredDomain: z
      .string()
      .meta({ description: 'Output only. The registered domain for the account.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Additional information stored for an organization.' })

export type OrganizationInfo = z.infer<typeof OrganizationInfoSchema>

export const AccountSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description:
          'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
      })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description: 'Output only. Account reference number if provisioned.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Immutable. The resource name, in the format `accounts/{account_id}`.' })
      .exactOptional(),
    organizationInfo: OrganizationInfoSchema.meta({
      description:
        'Output only. Additional info for an organization. This is populated only for an organization account.',
      readOnly: true,
    }).exactOptional(),
    permissionLevel: z
      .enum(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL'])
      .meta({
        description: 'Output only. Specifies the permission level the user has for this account.',
        readOnly: true,
      })
      .exactOptional(),
    primaryOwner: z
      .string()
      .meta({
        description:
          'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
      })
      .exactOptional(),
    role: z
      .enum(['ACCOUNT_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
      .meta({
        description: 'Output only. Specifies the AccountRole of this account.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
        'ACCOUNT_TYPE_UNSPECIFIED',
        'PERSONAL',
        'LOCATION_GROUP',
        'USER_GROUP',
        'ORGANIZATION',
      ])
      .meta({
        description:
          'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
      })
      .exactOptional(),
    verificationState: z
      .enum(['VERIFICATION_STATE_UNSPECIFIED', 'VERIFIED', 'UNVERIFIED', 'VERIFICATION_REQUESTED'])
      .meta({
        description:
          'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
        readOnly: true,
      })
      .exactOptional(),
    vettedState: z
      .enum(['VETTED_STATE_UNSPECIFIED', 'NOT_VETTED', 'VETTED', 'INVALID'])
      .meta({
        description:
          'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An account is a container for your location. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).',
  })

export type Account = z.infer<typeof AccountSchema>

export const AdminSchema = z
  .object({
    account: z
      .string()
      .meta({
        description:
          'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
      })
      .exactOptional(),
    admin: z
      .string()
      .meta({
        description:
          "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
      })
      .exactOptional(),
    pendingInvitation: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
        readOnly: true,
      })
      .exactOptional(),
    role: z
      .enum(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
      .meta({
        description:
          'Required. Specifies the role that this admin uses with the specified Account or Location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An administrator of an Account or a location.' })

export type Admin = z.infer<typeof AdminSchema>

export const DeclineInvitationRequestSchema = z
  .object({})
  .meta({ description: 'Request message for AccessControl.DeclineInvitation.' })

export type DeclineInvitationRequest = z.infer<typeof DeclineInvitationRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const TargetLocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'The address of the location to which the user is invited.' })
      .exactOptional(),
    locationName: z
      .string()
      .meta({ description: 'The name of the location to which the user is invited.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a target location for a pending invitation.' })

export type TargetLocation = z.infer<typeof TargetLocationSchema>

export const InvitationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name for the invitation. `accounts/{account_id}/invitations/{invitation_id}`.',
      })
      .exactOptional(),
    role: z
      .enum(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
      .meta({ description: 'Output only. The invited role on the account.', readOnly: true })
      .exactOptional(),
    targetAccount: AccountSchema.meta({
      description: 'The sparsely populated account this invitation is for.',
    }).exactOptional(),
    targetLocation: TargetLocationSchema.meta({
      description: 'The target location this invitation is for.',
    }).exactOptional(),
    targetType: z
      .enum(['TARGET_TYPE_UNSPECIFIED', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY'])
      .meta({
        description: 'Output only. Specifies which target types should appear in the response.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a pending invitation.' })

export type Invitation = z.infer<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = z
  .object({
    accountAdmins: z
      .array(AdminSchema)
      .meta({ description: 'A collection of Admin instances.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccessControl.ListAccountAdmins.' })

export type ListAccountAdminsResponse = z.infer<typeof ListAccountAdminsResponseSchema>

export const ListAccountsResponseSchema = z
  .object({
    accounts: z
      .array(AccountSchema)
      .meta({
        description:
          'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Accounts.ListAccounts.' })

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const ListInvitationsResponseSchema = z
  .object({
    invitations: z
      .array(InvitationSchema)
      .meta({
        description:
          'A collection of invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccessControl.ListInvitations.' })

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const ListLocationAdminsResponseSchema = z
  .object({
    admins: z.array(AdminSchema).meta({ description: 'A collection of Admins.' }).exactOptional(),
  })
  .meta({ description: 'Response message for AccessControl.ListLocationAdmins.' })

export type ListLocationAdminsResponse = z.infer<typeof ListLocationAdminsResponseSchema>

export const TransferLocationRequestSchema = z
  .object({
    destinationAccount: z
      .string()
      .meta({
        description:
          'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AccessControl.TransferLocation.' })

export type TransferLocationRequest = z.infer<typeof TransferLocationRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1AccountsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    parentAccount: z.string().exactOptional(),
  }),
  response: ListAccountsResponseSchema,
})

export const postV1AccountsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: AdminSchema,
  response: AdminSchema,
})

export const postV1NameAcceptHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AcceptInvitationRequestSchema,
  response: EmptySchema,
})

export const postV1NameDeclineHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeclineInvitationRequestSchema,
  response: EmptySchema,
})

export const postV1NameTransferHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TransferLocationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentAdminsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListLocationAdminsResponseSchema,
})

export const postV1ParentAdminsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdminSchema,
  response: AdminSchema,
})

export const getV1ParentInvitationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: ListInvitationsResponseSchema,
})
