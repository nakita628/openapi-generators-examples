import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AcceptInvitationRequestSchema = Type.Object(
  {},
  {
    ref: 'AcceptInvitationRequest',
    description: 'Request message for AccessControl.AcceptInvitation.',
  },
)

export type AcceptInvitationRequest = Static<typeof AcceptInvitationRequestSchema>

export const PostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'PostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type PostalAddress = Static<typeof PostalAddressSchema>

export const OrganizationInfoSchema = Type.Object(
  {
    address: Type.Optional(PostalAddressSchema),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'Output only. The contact number for the organization.',
        readOnly: true,
      }),
    ),
    registeredDomain: Type.Optional(
      Type.String({
        description: 'Output only. The registered domain for the account.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OrganizationInfo', description: 'Additional information stored for an organization.' },
)

export type OrganizationInfo = Static<typeof OrganizationInfoSchema>

export const AccountSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        description:
          'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        description: 'Output only. Account reference number if provisioned.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Immutable. The resource name, in the format `accounts/{account_id}`.',
      }),
    ),
    organizationInfo: Type.Optional(OrganizationInfoSchema),
    permissionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_LEVEL_UNSPECIFIED'),
          Type.Literal('OWNER_LEVEL'),
          Type.Literal('MEMBER_LEVEL'),
        ],
        {
          description: 'Output only. Specifies the permission level the user has for this account.',
          readOnly: true,
        },
      ),
    ),
    primaryOwner: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_ROLE_UNSPECIFIED'),
          Type.Literal('PRIMARY_OWNER'),
          Type.Literal('OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('SITE_MANAGER'),
        ],
        { description: 'Output only. Specifies the AccountRole of this account.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_TYPE_UNSPECIFIED'),
          Type.Literal('PERSONAL'),
          Type.Literal('LOCATION_GROUP'),
          Type.Literal('USER_GROUP'),
          Type.Literal('ORGANIZATION'),
        ],
        {
          description:
            'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
        },
      ),
    ),
    verificationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_STATE_UNSPECIFIED'),
          Type.Literal('VERIFIED'),
          Type.Literal('UNVERIFIED'),
          Type.Literal('VERIFICATION_REQUESTED'),
        ],
        {
          description:
            'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
          readOnly: true,
        },
      ),
    ),
    vettedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('VETTED_STATE_UNSPECIFIED'),
          Type.Literal('NOT_VETTED'),
          Type.Literal('VETTED'),
          Type.Literal('INVALID'),
        ],
        {
          description:
            'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'Account',
    description:
      'An account is a container for your location. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).',
  },
)

export type Account = Static<typeof AccountSchema>

export const AdminSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
      }),
    ),
    admin: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
      }),
    ),
    pendingInvitation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
        readOnly: true,
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMIN_ROLE_UNSPECIFIED'),
          Type.Literal('PRIMARY_OWNER'),
          Type.Literal('OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('SITE_MANAGER'),
        ],
        {
          description:
            'Required. Specifies the role that this admin uses with the specified Account or Location.',
        },
      ),
    ),
  },
  { ref: 'Admin', description: 'An administrator of an Account or a location.' },
)

export type Admin = Static<typeof AdminSchema>

export const DeclineInvitationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeclineInvitationRequest',
    description: 'Request message for AccessControl.DeclineInvitation.',
  },
)

export type DeclineInvitationRequest = Static<typeof DeclineInvitationRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const TargetLocationSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'The address of the location to which the user is invited.' }),
    ),
    locationName: Type.Optional(
      Type.String({ description: 'The name of the location to which the user is invited.' }),
    ),
  },
  { ref: 'TargetLocation', description: 'Represents a target location for a pending invitation.' },
)

export type TargetLocation = Static<typeof TargetLocationSchema>

export const InvitationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name for the invitation. `accounts/{account_id}/invitations/{invitation_id}`.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMIN_ROLE_UNSPECIFIED'),
          Type.Literal('PRIMARY_OWNER'),
          Type.Literal('OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('SITE_MANAGER'),
        ],
        { description: 'Output only. The invited role on the account.', readOnly: true },
      ),
    ),
    targetAccount: Type.Optional(AccountSchema),
    targetLocation: Type.Optional(TargetLocationSchema),
    targetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TARGET_TYPE_UNSPECIFIED'),
          Type.Literal('ACCOUNTS_ONLY'),
          Type.Literal('LOCATIONS_ONLY'),
        ],
        {
          description: 'Output only. Specifies which target types should appear in the response.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'Invitation', description: 'Represents a pending invitation.' },
)

export type Invitation = Static<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = Type.Object(
  {
    accountAdmins: Type.Optional(
      Type.Array(AdminSchema, { description: 'A collection of Admin instances.' }),
    ),
  },
  {
    ref: 'ListAccountAdminsResponse',
    description: 'Response message for AccessControl.ListAccountAdmins.',
  },
)

export type ListAccountAdminsResponse = Static<typeof ListAccountAdminsResponseSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(AccountSchema, {
        description:
          'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
      }),
    ),
  },
  { ref: 'ListAccountsResponse', description: 'Response message for Accounts.ListAccounts.' },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const ListInvitationsResponseSchema = Type.Object(
  {
    invitations: Type.Optional(
      Type.Array(InvitationSchema, {
        description:
          'A collection of invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
      }),
    ),
  },
  {
    ref: 'ListInvitationsResponse',
    description: 'Response message for AccessControl.ListInvitations.',
  },
)

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const ListLocationAdminsResponseSchema = Type.Object(
  { admins: Type.Optional(Type.Array(AdminSchema, { description: 'A collection of Admins.' })) },
  {
    ref: 'ListLocationAdminsResponse',
    description: 'Response message for AccessControl.ListLocationAdmins.',
  },
)

export type ListLocationAdminsResponse = Static<typeof ListLocationAdminsResponseSchema>

export const TransferLocationRequestSchema = Type.Object(
  {
    destinationAccount: Type.Optional(
      Type.String({
        description:
          'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
      }),
    ),
  },
  {
    ref: 'TransferLocationRequest',
    description: 'Request message for AccessControl.TransferLocation.',
  },
)

export type TransferLocationRequest = Static<typeof TransferLocationRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
