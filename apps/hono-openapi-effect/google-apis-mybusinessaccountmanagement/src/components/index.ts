import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AcceptInvitationRequestSchema = Schema.Struct({})
  .annotate({ description: 'Request message for AccessControl.AcceptInvitation.' })
  .annotate({ identifier: 'AcceptInvitationRequest' })

export type AcceptInvitationRequest = Schema.Schema.Type<typeof AcceptInvitationRequestSchema>

export const PostalAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of the organization at the address.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
    }),
  ),
  sortingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })
  .annotate({ identifier: 'PostalAddress' })

export type PostalAddress = Schema.Schema.Type<typeof PostalAddressSchema>

export const OrganizationInfoSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description: 'Output only. The postal address for the account.',
      readOnly: true,
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The contact number for the organization.',
      readOnly: true,
    }),
  ),
  registeredDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The registered domain for the account.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Additional information stored for an organization.' })
  .annotate({ identifier: 'OrganizationInfo' })

export type OrganizationInfo = Schema.Schema.Type<typeof OrganizationInfoSchema>

export const AccountSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Account reference number if provisioned.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The resource name, in the format `accounts/{account_id}`.',
    }),
  ),
  organizationInfo: Schema.optionalKey(
    OrganizationInfoSchema.annotate({
      description:
        'Output only. Additional info for an organization. This is populated only for an organization account.',
      readOnly: true,
    }),
  ),
  permissionLevel: Schema.optionalKey(
    Schema.Literals(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']).annotate({
      description: 'Output only. Specifies the permission level the user has for this account.',
      readOnly: true,
    }),
  ),
  primaryOwner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_ROLE_UNSPECIFIED',
      'PRIMARY_OWNER',
      'OWNER',
      'MANAGER',
      'SITE_MANAGER',
    ]).annotate({
      description: 'Output only. Specifies the AccountRole of this account.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_TYPE_UNSPECIFIED',
      'PERSONAL',
      'LOCATION_GROUP',
      'USER_GROUP',
      'ORGANIZATION',
    ]).annotate({
      description:
        'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
    }),
  ),
  verificationState: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_STATE_UNSPECIFIED',
      'VERIFIED',
      'UNVERIFIED',
      'VERIFICATION_REQUESTED',
    ]).annotate({
      description:
        'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
      readOnly: true,
    }),
  ),
  vettedState: Schema.optionalKey(
    Schema.Literals(['VETTED_STATE_UNSPECIFIED', 'NOT_VETTED', 'VETTED', 'INVALID']).annotate({
      description:
        'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'An account is a container for your location. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).',
  })
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AdminSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
    }),
  ),
  pendingInvitation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
      readOnly: true,
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ADMIN_ROLE_UNSPECIFIED',
      'PRIMARY_OWNER',
      'OWNER',
      'MANAGER',
      'SITE_MANAGER',
    ]).annotate({
      description:
        'Required. Specifies the role that this admin uses with the specified Account or Location.',
    }),
  ),
})
  .annotate({ description: 'An administrator of an Account or a location.' })
  .annotate({ identifier: 'Admin' })

export type Admin = Schema.Schema.Type<typeof AdminSchema>

export const DeclineInvitationRequestSchema = Schema.Struct({})
  .annotate({ description: 'Request message for AccessControl.DeclineInvitation.' })
  .annotate({ identifier: 'DeclineInvitationRequest' })

export type DeclineInvitationRequest = Schema.Schema.Type<typeof DeclineInvitationRequestSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const TargetLocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address of the location to which the user is invited.',
    }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the location to which the user is invited.',
    }),
  ),
})
  .annotate({ description: 'Represents a target location for a pending invitation.' })
  .annotate({ identifier: 'TargetLocation' })

export type TargetLocation = Schema.Schema.Type<typeof TargetLocationSchema>

export const InvitationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name for the invitation. `accounts/{account_id}/invitations/{invitation_id}`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ADMIN_ROLE_UNSPECIFIED',
      'PRIMARY_OWNER',
      'OWNER',
      'MANAGER',
      'SITE_MANAGER',
    ]).annotate({ description: 'Output only. The invited role on the account.', readOnly: true }),
  ),
  targetAccount: Schema.optionalKey(
    AccountSchema.annotate({
      description: 'The sparsely populated account this invitation is for.',
    }),
  ),
  targetLocation: Schema.optionalKey(
    TargetLocationSchema.annotate({ description: 'The target location this invitation is for.' }),
  ),
  targetType: Schema.optionalKey(
    Schema.Literals(['TARGET_TYPE_UNSPECIFIED', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']).annotate({
      description: 'Output only. Specifies which target types should appear in the response.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents a pending invitation.' })
  .annotate({ identifier: 'Invitation' })

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = Schema.Struct({
  accountAdmins: Schema.optionalKey(
    Schema.Array(AdminSchema).annotate({ description: 'A collection of Admin instances.' }),
  ),
})
  .annotate({ description: 'Response message for AccessControl.ListAccountAdmins.' })
  .annotate({ identifier: 'ListAccountAdminsResponse' })

export type ListAccountAdminsResponse = Schema.Schema.Type<typeof ListAccountAdminsResponseSchema>

export const ListAccountsResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description:
        'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
    }),
  ),
})
  .annotate({ description: 'Response message for Accounts.ListAccounts.' })
  .annotate({ identifier: 'ListAccountsResponse' })

export type ListAccountsResponse = Schema.Schema.Type<typeof ListAccountsResponseSchema>

export const ListInvitationsResponseSchema = Schema.Struct({
  invitations: Schema.optionalKey(
    Schema.Array(InvitationSchema).annotate({
      description:
        'A collection of invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
    }),
  ),
})
  .annotate({ description: 'Response message for AccessControl.ListInvitations.' })
  .annotate({ identifier: 'ListInvitationsResponse' })

export type ListInvitationsResponse = Schema.Schema.Type<typeof ListInvitationsResponseSchema>

export const ListLocationAdminsResponseSchema = Schema.Struct({
  admins: Schema.optionalKey(
    Schema.Array(AdminSchema).annotate({ description: 'A collection of Admins.' }),
  ),
})
  .annotate({ description: 'Response message for AccessControl.ListLocationAdmins.' })
  .annotate({ identifier: 'ListLocationAdminsResponse' })

export type ListLocationAdminsResponse = Schema.Schema.Type<typeof ListLocationAdminsResponseSchema>

export const TransferLocationRequestSchema = Schema.Struct({
  destinationAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
    }),
  ),
})
  .annotate({ description: 'Request message for AccessControl.TransferLocation.' })
  .annotate({ identifier: 'TransferLocationRequest' })

export type TransferLocationRequest = Schema.Schema.Type<typeof TransferLocationRequestSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
