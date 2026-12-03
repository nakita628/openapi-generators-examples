import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for AccessControl.AcceptInvitation.'),
)

export type AcceptInvitationRequest = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const PostalAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description(
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
        ),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('Optional. The name of the organization at the address.'),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
        ),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
        ),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
        ),
      ),
      sortingCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
        ),
      ),
      sublocality: v.pipe(
        v.string(),
        v.description(
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const OrganizationInfoSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description('Output only. The postal address for the account.'),
        v.metadata({ readOnly: true }),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description('Output only. The contact number for the organization.'),
        v.metadata({ readOnly: true }),
      ),
      registeredDomain: v.pipe(
        v.string(),
        v.description('Output only. The registered domain for the account.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Additional information stored for an organization.'),
)

export type OrganizationInfo = v.InferOutput<typeof OrganizationInfoSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
        ),
      ),
      accountNumber: v.pipe(
        v.string(),
        v.description('Output only. Account reference number if provisioned.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Immutable. The resource name, in the format `accounts/{account_id}`.'),
      ),
      organizationInfo: v.pipe(
        OrganizationInfoSchema,
        v.description(
          'Output only. Additional info for an organization. This is populated only for an organization account.',
        ),
        v.metadata({ readOnly: true }),
      ),
      permissionLevel: v.pipe(
        v.picklist(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']),
        v.description('Output only. Specifies the permission level the user has for this account.'),
        v.metadata({ readOnly: true }),
      ),
      primaryOwner: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
        ),
      ),
      role: v.pipe(
        v.picklist([
          'ACCOUNT_ROLE_UNSPECIFIED',
          'PRIMARY_OWNER',
          'OWNER',
          'MANAGER',
          'SITE_MANAGER',
        ]),
        v.description('Output only. Specifies the AccountRole of this account.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'ACCOUNT_TYPE_UNSPECIFIED',
          'PERSONAL',
          'LOCATION_GROUP',
          'USER_GROUP',
          'ORGANIZATION',
        ]),
        v.description(
          'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
        ),
      ),
      verificationState: v.pipe(
        v.picklist([
          'VERIFICATION_STATE_UNSPECIFIED',
          'VERIFIED',
          'UNVERIFIED',
          'VERIFICATION_REQUESTED',
        ]),
        v.description(
          'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      vettedState: v.pipe(
        v.picklist(['VETTED_STATE_UNSPECIFIED', 'NOT_VETTED', 'VETTED', 'INVALID']),
        v.description(
          'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An account is a container for your location. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).',
  ),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AdminSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
        ),
      ),
      admin: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
        ),
      ),
      pendingInvitation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
        ),
        v.metadata({ readOnly: true }),
      ),
      role: v.pipe(
        v.picklist(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER']),
        v.description(
          'Required. Specifies the role that this admin uses with the specified Account or Location.',
        ),
      ),
    }),
  ),
  v.description('An administrator of an Account or a location.'),
)

export type Admin = v.InferOutput<typeof AdminSchema>

export const DeclineInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for AccessControl.DeclineInvitation.'),
)

export type DeclineInvitationRequest = v.InferOutput<typeof DeclineInvitationRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const TargetLocationSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('The address of the location to which the user is invited.'),
      ),
      locationName: v.pipe(
        v.string(),
        v.description('The name of the location to which the user is invited.'),
      ),
    }),
  ),
  v.description('Represents a target location for a pending invitation.'),
)

export type TargetLocation = v.InferOutput<typeof TargetLocationSchema>

export const InvitationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name for the invitation. `accounts/{account_id}/invitations/{invitation_id}`.',
        ),
      ),
      role: v.pipe(
        v.picklist(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER']),
        v.description('Output only. The invited role on the account.'),
        v.metadata({ readOnly: true }),
      ),
      targetAccount: v.pipe(
        AccountSchema,
        v.description('The sparsely populated account this invitation is for.'),
      ),
      targetLocation: v.pipe(
        TargetLocationSchema,
        v.description('The target location this invitation is for.'),
      ),
      targetType: v.pipe(
        v.picklist(['TARGET_TYPE_UNSPECIFIED', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']),
        v.description('Output only. Specifies which target types should appear in the response.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a pending invitation.'),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountAdmins: v.pipe(
        v.array(AdminSchema),
        v.description('A collection of Admin instances.'),
      ),
    }),
  ),
  v.description('Response message for AccessControl.ListAccountAdmins.'),
)

export type ListAccountAdminsResponse = v.InferOutput<typeof ListAccountAdminsResponseSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(
        v.array(AccountSchema),
        v.description(
          'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
        ),
      ),
    }),
  ),
  v.description('Response message for Accounts.ListAccounts.'),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const ListInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      invitations: v.pipe(
        v.array(InvitationSchema),
        v.description(
          'A collection of invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
        ),
      ),
    }),
  ),
  v.description('Response message for AccessControl.ListInvitations.'),
)

export type ListInvitationsResponse = v.InferOutput<typeof ListInvitationsResponseSchema>

export const ListLocationAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({ admins: v.pipe(v.array(AdminSchema), v.description('A collection of Admins.')) }),
  ),
  v.description('Response message for AccessControl.ListLocationAdmins.'),
)

export type ListLocationAdminsResponse = v.InferOutput<typeof ListLocationAdminsResponseSchema>

export const TransferLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      destinationAccount: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
        ),
      ),
    }),
  ),
  v.description('Request message for AccessControl.TransferLocation.'),
)

export type TransferLocationRequest = v.InferOutput<typeof TransferLocationRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1AccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      parentAccount: v.string(),
    }),
  ),
  response: ListAccountsResponseSchema,
})

export const postV1AccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AdminSchema,
  response: AdminSchema,
})

export const postV1NameAcceptHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AcceptInvitationRequestSchema,
  response: EmptySchema,
})

export const postV1NameDeclineHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DeclineInvitationRequestSchema,
  response: EmptySchema,
})

export const postV1NameTransferHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransferLocationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentAdminsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListLocationAdminsResponseSchema,
})

export const postV1ParentAdminsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AdminSchema,
  response: AdminSchema,
})

export const getV1ParentInvitationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
    }),
  ),
  response: ListInvitationsResponseSchema,
})
