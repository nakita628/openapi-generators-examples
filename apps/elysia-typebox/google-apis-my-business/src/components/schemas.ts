import { t } from 'elysia'

export const AcceptInvitationRequestSchema = t.Object(
  {},
  { description: 'Request message for AccessControl.AcceptInvitation.' },
)

export const AccessibilitySchema = t.Object(
  {
    mobilityAccessible: t.Optional(
      t.Boolean({
        description:
          'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
      }),
    ),
    mobilityAccessibleElevator: t.Optional(
      t.Boolean({
        description:
          'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
      }),
    ),
    mobilityAccessibleElevatorException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility accessible elevator exception.', default: undefined },
      ),
    ),
    mobilityAccessibleException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility accessible exception.', default: undefined },
      ),
    ),
    mobilityAccessibleParking: t.Optional(
      t.Boolean({
        description:
          'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
      }),
    ),
    mobilityAccessibleParkingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility accessible parking exception.', default: undefined },
      ),
    ),
    mobilityAccessiblePool: t.Optional(
      t.Boolean({
        description:
          'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
      }),
    ),
    mobilityAccessiblePoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility accessible pool exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  },
)

export const PostalAddressSchema = t.Object(
  {
    addressLines: t.Optional(
      t.Array(t.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: t.Optional(
      t.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: t.Optional(
      t.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: t.Optional(
      t.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: t.Optional(
      t.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export const OrganizationInfoSchema = t.Object(
  {
    phoneNumber: t.Optional(t.String({ description: 'The contact number for the organization.' })),
    postalAddress: t.Optional(PostalAddressSchema),
    registeredDomain: t.Optional(
      t.String({ description: 'The registered domain for the account.' }),
    ),
  },
  { description: 'Additional Info stored for an organization.' },
)

export const AccountStateSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(
        ['ACCOUNT_STATUS_UNSPECIFIED', 'VERIFIED', 'UNVERIFIED', 'VERIFICATION_REQUESTED'],
        {
          description:
            'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Indicates status of the account, such as whether the account has been verified by Google.',
  },
)

export const AccountSchema = t.Object(
  {
    accountName: t.Optional(
      t.String({
        description:
          'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
      }),
    ),
    accountNumber: t.Optional(
      t.String({ description: 'Account reference number if provisioned.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The resource name, in the format `accounts/{account_id}`.' }),
    ),
    organizationInfo: t.Optional(OrganizationInfoSchema),
    permissionLevel: t.Optional(
      t.UnionEnum(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL'], {
        description: 'Output only. Specifies the PermissionLevel the caller has for this account.',
        default: undefined,
      }),
    ),
    role: t.Optional(
      t.UnionEnum(
        ['ACCOUNT_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'],
        {
          description: 'Output only. Specifies the AccountRole the caller has for this account.',
          default: undefined,
        },
      ),
    ),
    state: t.Optional(AccountStateSchema),
    type: t.Optional(
      t.UnionEnum(
        ['ACCOUNT_TYPE_UNSPECIFIED', 'PERSONAL', 'LOCATION_GROUP', 'USER_GROUP', 'ORGANIZATION'],
        {
          description: 'Output only. Specifies the AccountType of this account.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
  },
)

export const ActivitiesSchema = t.Object(
  {
    beachAccess: t.Optional(
      t.Boolean({
        description:
          "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
      }),
    ),
    beachAccessException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Beach access exception.', default: undefined },
      ),
    ),
    beachFront: t.Optional(
      t.Boolean({
        description:
          'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
      }),
    ),
    beachFrontException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Beach front exception.', default: undefined },
      ),
    ),
    bicycleRental: t.Optional(
      t.Boolean({
        description:
          'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
      }),
    ),
    bicycleRentalException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bicycle rental exception.', default: undefined },
      ),
    ),
    boutiqueStores: t.Optional(
      t.Boolean({
        description:
          'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
      }),
    ),
    boutiqueStoresException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Boutique stores exception.', default: undefined },
      ),
    ),
    casino: t.Optional(
      t.Boolean({
        description:
          'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
      }),
    ),
    casinoException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Casino exception.', default: undefined },
      ),
    ),
    freeBicycleRental: t.Optional(
      t.Boolean({
        description:
          'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
      }),
    ),
    freeBicycleRentalException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free bicycle rental exception.', default: undefined },
      ),
    ),
    freeWatercraftRental: t.Optional(
      t.Boolean({
        description:
          'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
      }),
    ),
    freeWatercraftRentalException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free Watercraft rental exception.', default: undefined },
      ),
    ),
    gameRoom: t.Optional(
      t.Boolean({
        description:
          'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
      }),
    ),
    gameRoomException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Game room exception.', default: undefined },
      ),
    ),
    golf: t.Optional(
      t.Boolean({
        description:
          'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
      }),
    ),
    golfException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Golf exception.', default: undefined },
      ),
    ),
    horsebackRiding: t.Optional(
      t.Boolean({
        description:
          'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
      }),
    ),
    horsebackRidingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Horseback riding exception.', default: undefined },
      ),
    ),
    nightclub: t.Optional(
      t.Boolean({
        description:
          'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
      }),
    ),
    nightclubException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Nightclub exception.', default: undefined },
      ),
    ),
    privateBeach: t.Optional(
      t.Boolean({
        description:
          'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
      }),
    ),
    privateBeachException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Private beach exception.', default: undefined },
      ),
    ),
    scuba: t.Optional(
      t.Boolean({
        description:
          'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
      }),
    ),
    scubaException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Scuba exception.', default: undefined },
      ),
    ),
    snorkeling: t.Optional(
      t.Boolean({
        description:
          'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
      }),
    ),
    snorkelingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Snorkeling exception.', default: undefined },
      ),
    ),
    tennis: t.Optional(
      t.Boolean({
        description:
          'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
      }),
    ),
    tennisException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Tennis exception.', default: undefined },
      ),
    ),
    waterSkiing: t.Optional(
      t.Boolean({
        description:
          'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
      }),
    ),
    waterSkiingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Water skiing exception.', default: undefined },
      ),
    ),
    watercraftRental: t.Optional(
      t.Boolean({
        description:
          'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
      }),
    ),
    watercraftRentalException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Watercraft rental exception.', default: undefined },
      ),
    ),
  },
  { description: 'Amenities and features related to leisure and play.' },
)

export const AdWordsLocationExtensionsSchema = t.Object(
  {
    adPhone: t.Optional(
      t.String({
        description:
          "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
      }),
    ),
  },
  { description: 'Additional information that is surfaced in AdWords.' },
)

export const AddressInputSchema = t.Object(
  {
    mailerContactName: t.Optional(
      t.String({ description: 'Contact name the mail should be sent to.' }),
    ),
  },
  { description: 'Input for ADDRESS verification.' },
)

export const AddressVerificationDataSchema = t.Object(
  {
    address: t.Optional(PostalAddressSchema),
    businessName: t.Optional(t.String({ description: "Merchant's business name." })),
  },
  { description: 'Display data for verifications through postcard.' },
)

export const AdminSchema = t.Object(
  {
    adminName: t.Optional(
      t.String({
        description:
          "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
      }),
    ),
    pendingInvitation: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'], {
        description:
          'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
        default: undefined,
      }),
    ),
  },
  { description: 'An administrator of an Account or a Location.' },
)

export const AuthorSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the user' })),
    profilePhotoUrl: t.Optional(t.String({ description: 'The profile photo URL of the user.' })),
    type: t.Optional(
      t.UnionEnum(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT'], {
        description: 'The type of user the author is.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the author of a question or answer' },
)

export const AnswerSchema = t.Object(
  {
    author: t.Optional(AuthorSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The timestamp for when the answer was written.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Output only. The timestamp for when the answer was last modified.',
      }),
    ),
    upvoteCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of upvotes for the answer.',
      }),
    ),
  },
  { description: 'Represents an answer to a question' },
)

export const AssociateLocationRequestSchema = t.Object(
  {
    placeId: t.Optional(
      t.String({ description: 'The association to establish. If not set, it indicates no match.' }),
    ),
  },
  { description: 'Request message for Locations.AssociateLocationRequest.' },
)

export const RepeatedEnumAttributeValueSchema = t.Object(
  {
    setValues: t.Optional(t.Array(t.String(), { description: 'Enum values that are set.' })),
    unsetValues: t.Optional(t.Array(t.String(), { description: 'Enum values that are unset.' })),
  },
  {
    description:
      'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  },
)

export const UrlAttributeValueSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The URL.' })) },
  { description: 'Values for an attribute with a `value_type` of URL.' },
)

export const AttributeSchema = t.Object(
  {
    attributeId: t.Optional(
      t.String({ description: 'The ID of the attribute. Attribute IDs are provided by Google.' }),
    ),
    repeatedEnumValue: t.Optional(RepeatedEnumAttributeValueSchema),
    urlValues: t.Optional(
      t.Array(UrlAttributeValueSchema, {
        description:
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
      }),
    ),
    valueType: t.Optional(
      t.UnionEnum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'], {
        description:
          'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
      }),
    ),
  },
  {
    description:
      'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  },
)

export const AttributeValueMetadataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Metadata for supported attribute values.' },
)

export const AttributeMetadataSchema = t.Object(
  {
    attributeId: t.Optional(t.String({ description: 'The ID of the attribute.' })),
    displayName: t.Optional(
      t.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    groupDisplayName: t.Optional(
      t.String({
        description:
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
      }),
    ),
    isDeprecated: t.Optional(
      t.Boolean({
        description:
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
      }),
    ),
    isRepeatable: t.Optional(
      t.Boolean({
        description:
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
      }),
    ),
    valueMetadata: t.Optional(
      t.Array(AttributeValueMetadataSchema, {
        description:
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
      }),
    ),
    valueType: t.Optional(
      t.UnionEnum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'], {
        description:
          'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  },
)

export const AttributionSchema = t.Object(
  {
    profileName: t.Optional(
      t.String({ description: 'The user name to attribute the media item to.' }),
    ),
    profilePhotoUrl: t.Optional(
      t.String({ description: "URL of the attributed user's profile photo thumbnail." }),
    ),
    profileUrl: t.Optional(
      t.String({ description: "The URL of the attributed user's Google Maps profile page." }),
    ),
    takedownUrl: t.Optional(
      t.String({
        description:
          'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
      }),
    ),
  },
  {
    description:
      "Attribution information for customer media items, such as the contributor's name and profile picture.",
  },
)

export const MetricRequestSchema = t.Object(
  {
    metric: t.Optional(
      t.UnionEnum(
        [
          'METRIC_UNSPECIFIED',
          'ALL',
          'QUERIES_DIRECT',
          'QUERIES_INDIRECT',
          'QUERIES_CHAIN',
          'VIEWS_MAPS',
          'VIEWS_SEARCH',
          'ACTIONS_WEBSITE',
          'ACTIONS_PHONE',
          'ACTIONS_DRIVING_DIRECTIONS',
          'PHOTOS_VIEWS_MERCHANT',
          'PHOTOS_VIEWS_CUSTOMERS',
          'PHOTOS_COUNT_MERCHANT',
          'PHOTOS_COUNT_CUSTOMERS',
          'LOCAL_POST_VIEWS_SEARCH',
          'LOCAL_POST_ACTIONS_CALL_TO_ACTION',
        ],
        { description: 'The requested metric.', default: undefined },
      ),
    ),
    options: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'METRIC_OPTION_UNSPECIFIED',
            'AGGREGATED_TOTAL',
            'AGGREGATED_DAILY',
            'BREAKDOWN_DAY_OF_WEEK',
            'BREAKDOWN_HOUR_OF_DAY',
          ],
          { default: undefined },
        ),
        { description: 'How the values should appear when returned.' },
      ),
    ),
  },
  {
    description:
      'A request to return values for one metric and the options for how those values should be returned.',
  },
)

export const TimeRangeSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'Epoch timestamp for the end of the range (exclusive).' }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Epoch timestamp for the start of the range (inclusive).' }),
    ),
  },
  {
    description:
      'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
  },
)

export const BasicMetricsRequestSchema = t.Object(
  {
    metricRequests: t.Optional(
      t.Array(MetricRequestSchema, {
        description:
          'A collection of metrics to return values for including the options for how the data should be returned.',
      }),
    ),
    timeRange: t.Optional(TimeRangeSchema),
  },
  { description: 'A request for basic metric insights.' },
)

export const MoreHoursTypeSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable English display name for the hours type.',
        readOnly: true,
      }),
    ),
    hoursTypeId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A stable ID provided by Google for this hours type.',
        readOnly: true,
      }),
    ),
    localizedDisplayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable localized display name for the hours type.',
        readOnly: true,
      }),
    ),
  },
  { description: 'More hours types that a business can offers, in addition to its regular hours.' },
)

export const ServiceTypeSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The human-readable display name for the service type.',
        readOnly: true,
      }),
    ),
    serviceTypeId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A stable ID (provided by Google) for this service type.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A message describing a service type that the business offers.' },
)

export const CategorySchema = t.Object(
  {
    categoryId: t.Optional(
      t.String({
        description:
          '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
      }),
    ),
    moreHoursTypes: t.ReadonlyOptional(
      t.Array(MoreHoursTypeSchema, {
        description: 'Output only. More hours types that are available for this business category.',
        readOnly: true,
      }),
    ),
    serviceTypes: t.Optional(
      t.Array(ServiceTypeSchema, {
        description:
          '@OutputOnly. A list of all the service types that are available for this business category.',
      }),
    ),
  },
  {
    description:
      'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
  },
)

export const BatchGetBusinessCategoriesResponseSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(CategorySchema, {
        description:
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
      }),
    ),
  },
  { description: 'Response message for BusinessCategories.BatchGetBusinessCategories.' },
)

export const BatchGetLocationsRequestSchema = t.Object(
  {
    locationNames: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of locations to fetch, specified by their names.',
      }),
    ),
  },
  { description: 'Request message for Locations.BatchGetLocations.' },
)

export const LatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const LocationKeySchema = t.Object(
  {
    explicitNoPlaceId: t.Optional(
      t.Boolean({
        description:
          'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
      }),
    ),
    placeId: t.Optional(
      t.String({
        description:
          'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
      }),
    ),
    plusPageId: t.Optional(
      t.String({
        description:
          'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
      }),
    ),
  },
  { description: 'Alternate/surrogate key references for a location.' },
)

export const LocationStateSchema = t.Object(
  {
    canDelete: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the location can be deleted using the Google My Business API.',
      }),
    ),
    canHaveFoodMenus: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing is eligible for food menu.',
        readOnly: true,
      }),
    ),
    canModifyServiceList: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the listing can modify a ServiceList.',
        readOnly: true,
      }),
    ),
    canOperateHealthData: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the location can operate on Health data.',
        readOnly: true,
      }),
    ),
    canOperateLodgingData: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the location can operate on Lodging data.',
        readOnly: true,
      }),
    ),
    canUpdate: t.Optional(
      t.Boolean({ description: 'Output only. Indicates whether the location can be updated.' }),
    ),
    hasPendingEdits: t.Optional(
      t.Boolean({
        description:
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
      }),
    ),
    hasPendingVerification: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the location has pending verification requests.',
      }),
    ),
    isDisabled: t.Optional(
      t.Boolean({ description: 'Output only. Indicates whether the location is disabled.' }),
    ),
    isDisconnected: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
      }),
    ),
    isDuplicate: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the location is a duplicate of another location.',
      }),
    ),
    isGoogleUpdated: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the place ID associated with this location has updates.',
      }),
    ),
    isLocalPostApiDisabled: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
      }),
    ),
    isPendingReview: t.Optional(
      t.Boolean({
        description: 'Output only. Indicates whether the review of the location is pending.',
      }),
    ),
    isPublished: t.Optional(
      t.Boolean({ description: 'Output only. Indicates whether the location is published.' }),
    ),
    isSuspended: t.Optional(
      t.Boolean({
        description:
          'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
      }),
    ),
    isVerified: t.Optional(
      t.Boolean({ description: 'Output only. Indicates whether the location is verified.' }),
    ),
    needsReverification: t.Optional(
      t.Boolean({
        description: 'Output only. Indicates whether the location requires reverification.',
      }),
    ),
  },
  {
    description:
      'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
  },
)

export const DuplicateSchema = t.Object(
  {
    access: t.Optional(
      t.UnionEnum(['ACCESS_UNSPECIFIED', 'ACCESS_UNKNOWN', 'ALLOWED', 'INSUFFICIENT'], {
        description: 'Indicates whether the user has access to the location it duplicates.',
        default: undefined,
      }),
    ),
    locationName: t.Optional(
      t.String({
        description:
          'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
      }),
    ),
    placeId: t.Optional(
      t.String({ description: 'The place ID of the location that this duplicates.' }),
    ),
  },
  { description: 'Information about the location that this location duplicates.' },
)

export const MetadataSchema = t.Object(
  {
    duplicate: t.Optional(DuplicateSchema),
    mapsUrl: t.Optional(t.String({ description: 'A link to the location on Maps.' })),
    newReviewUrl: t.Optional(
      t.String({
        description:
          'A link to the page on Google Search where a customer can leave a review for the location.',
      }),
    ),
  },
  { description: 'Additional non-user-editable information about the location.' },
)

export const TimePeriodSchema = t.Object(
  {
    closeDay: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Indicates the day of the week this period ends on.', default: undefined },
      ),
    ),
    closeTime: t.Optional(
      t.String({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      }),
    ),
    openDay: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Indicates the day of the week this period starts on.', default: undefined },
      ),
    ),
    openTime: t.Optional(
      t.String({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      }),
    ),
  },
  {
    description:
      'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  },
)

export const MoreHoursSchema = t.Object(
  {
    hoursTypeId: t.Optional(
      t.String({
        description:
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
      }),
    ),
    periods: t.Optional(
      t.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    description: 'The time periods during which a location is open for certain types of business.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
  },
)

export const OpenInfoSchema = t.Object(
  {
    canReopen: t.Optional(
      t.Boolean({
        description: 'Output only. Indicates whether this business is eligible for re-open.',
      }),
    ),
    openingDate: t.Optional(DateSchema),
    status: t.Optional(
      t.UnionEnum(
        ['OPEN_FOR_BUSINESS_UNSPECIFIED', 'OPEN', 'CLOSED_PERMANENTLY', 'CLOSED_TEMPORARILY'],
        {
          description:
            'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Information related to the opening state of the business.' },
)

export const LabelSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. Description of the price list, section, or item.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. Display name for the price list, section, or item.' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
      }),
    ),
  },
  { description: 'Label to be used when displaying the price list, section, or item.' },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const ItemSchema = t.Object(
  {
    itemId: t.Optional(
      t.String({
        description:
          'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, {
        description:
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
      }),
    ),
    price: t.Optional(MoneySchema),
  },
  {
    description:
      'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
  },
)

export const SectionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(ItemSchema, {
        description: 'Items that are contained within this section of the price list.',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, {
        description:
          'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
      }),
    ),
    sectionId: t.Optional(
      t.String({
        description:
          'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    sectionType: t.Optional(
      t.UnionEnum(['SECTION_TYPE_UNSPECIFIED', 'FOOD', 'SERVICES'], {
        description: 'Optional. Type of the current price list section. Default value is FOOD.',
        default: undefined,
      }),
    ),
  },
  { description: 'A section of the price list containing one or more items.' },
)

export const PriceListSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(LabelSchema, { description: 'Required. Language-tagged labels for the price list.' }),
    ),
    priceListId: t.Optional(
      t.String({
        description:
          'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    sections: t.Optional(
      t.Array(SectionSchema, {
        description:
          'Required. Sections for this price list. Each price list must contain at least one section.',
      }),
    ),
    sourceUrl: t.Optional(
      t.String({
        description:
          'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
      }),
    ),
  },
  {
    description:
      'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
  },
)

export const ProfileSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'Description of the location in your own voice, not editable by anyone else.',
      }),
    ),
  },
  { description: "All information pertaining to the location's profile." },
)

export const BusinessHoursSchema = t.Object(
  {
    periods: t.Optional(
      t.Array(TimePeriodSchema, {
        description:
          'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    description:
      'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  },
)

export const RelationshipDataSchema = t.Object(
  {
    parentChain: t.Optional(
      t.String({
        description:
          'The resource name of the Chain that this location is member of. How to find Chain ID',
      }),
    ),
  },
  { description: 'Information of all parent and children locations related to this one.' },
)

export const PlaceInfoSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The localized name of the place. For example, `Scottsdale, AZ`.' }),
    ),
    placeId: t.Optional(
      t.String({
        description:
          'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
      }),
    ),
  },
  { description: "Defines an area that's represented by a place ID." },
)

export const PlacesSchema = t.Object(
  {
    placeInfos: t.Optional(
      t.Array(PlaceInfoSchema, {
        description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
      }),
    ),
  },
  { description: 'Defines the union of areas represented by a set of places.' },
)

export const PointRadiusSchema = t.Object(
  {
    latlng: t.Optional(LatLngSchema),
    radiusKm: t.Optional(
      t.Number({
        format: 'float',
        description: 'The distance in kilometers of the area around the point.',
      }),
    ),
  },
  { description: 'A radius around a particular point (latitude/longitude).' },
)

export const ServiceAreaBusinessSchema = t.Object(
  {
    businessType: t.Optional(
      t.UnionEnum(
        ['BUSINESS_TYPE_UNSPECIFIED', 'CUSTOMER_LOCATION_ONLY', 'CUSTOMER_AND_BUSINESS_LOCATION'],
        { description: 'Indicates the type of the service area business.', default: undefined },
      ),
    ),
    places: t.Optional(PlacesSchema),
    radius: t.Optional(PointRadiusSchema),
  },
  {
    description:
      "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  },
)

export const SpecialHourPeriodSchema = t.Object(
  {
    closeTime: t.Optional(
      t.String({
        description:
          'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      }),
    ),
    endDate: t.Optional(DateSchema),
    isClosed: t.Optional(
      t.Boolean({
        description:
          'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
      }),
    ),
    openTime: t.Optional(
      t.String({
        description:
          'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      }),
    ),
    startDate: t.Optional(DateSchema),
  },
  {
    description:
      "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  },
)

export const SpecialHoursSchema = t.Object(
  {
    specialHourPeriods: t.Optional(
      t.Array(SpecialHourPeriodSchema, {
        description: "A list of exceptions to the business's regular hours.",
      }),
    ),
  },
  {
    description:
      "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  },
)

export const LocationSchema = t.Object(
  {
    adWordsLocationExtensions: t.Optional(AdWordsLocationExtensionsSchema),
    additionalCategories: t.Optional(
      t.Array(CategorySchema, {
        description:
          "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
      }),
    ),
    additionalPhones: t.Optional(
      t.Array(t.String(), {
        description:
          'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      }),
    ),
    address: t.Optional(PostalAddressSchema),
    attributes: t.Optional(
      t.Array(AttributeSchema, { description: 'Attributes for this location.' }),
    ),
    labels: t.Optional(
      t.Array(t.String(), {
        description:
          'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description: 'The language of the location. Set during creation and not updateable.',
      }),
    ),
    latlng: t.Optional(LatLngSchema),
    locationKey: t.Optional(LocationKeySchema),
    locationName: t.Optional(
      t.String({
        description:
          'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    locationState: t.Optional(LocationStateSchema),
    metadata: t.Optional(MetadataSchema),
    moreHours: t.Optional(
      t.Array(MoreHoursSchema, {
        description: "More hours for a business's different departments or specific customers.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
      }),
    ),
    openInfo: t.Optional(OpenInfoSchema),
    priceLists: t.Optional(
      t.Array(PriceListSchema, { description: 'Price list information for this location.' }),
    ),
    primaryCategory: t.Optional(CategorySchema),
    primaryPhone: t.Optional(
      t.String({
        description:
          'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
    profile: t.Optional(ProfileSchema),
    regularHours: t.Optional(BusinessHoursSchema),
    relationshipData: t.Optional(RelationshipDataSchema),
    serviceArea: t.Optional(ServiceAreaBusinessSchema),
    specialHours: t.Optional(SpecialHoursSchema),
    storeCode: t.Optional(
      t.String({
        description:
          'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
      }),
    ),
    websiteUrl: t.Optional(
      t.String({
        description:
          'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    description:
      'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export const BatchGetLocationsResponseSchema = t.Object(
  { locations: t.Optional(t.Array(LocationSchema, { description: 'A collection of locations.' })) },
  { description: 'Response message for Locations.BatchGetLocations.' },
)

export const BatchGetReviewsRequestSchema = t.Object(
  {
    ignoreRatingOnlyReviews: t.Optional(
      t.Boolean({ description: 'Whether to ignore rating-only reviews.' }),
    ),
    locationNames: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of locations to fetch reviews for, specified by their names.',
      }),
    ),
    orderBy: t.Optional(
      t.String({
        description:
          'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many reviews to fetch per page. The default value is 200.',
      }),
    ),
    pageToken: t.Optional(
      t.String({ description: 'If specified, it fetches the next page of reviews.' }),
    ),
  },
  { description: 'Request message for Reviews.BatchGetReviews.' },
)

export const ReviewReplySchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        description:
          'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The timestamp for when the reply was last modified.' }),
    ),
  },
  { description: "Represents the location owner/manager's reply to a review." },
)

export const ReviewerSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
      }),
    ),
    isAnonymous: t.Optional(
      t.Boolean({ description: 'Indicates whether the reviewer has opted to remain anonymous.' }),
    ),
    profilePhotoUrl: t.Optional(
      t.String({
        description:
          'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
      }),
    ),
  },
  { description: 'Represents the author of the review.' },
)

export const ReviewSchema = t.Object(
  {
    comment: t.Optional(
      t.String({ description: 'The body of the review as plain text with markups.' }),
    ),
    createTime: t.Optional(
      t.String({ description: 'The timestamp for when the review was written.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
      }),
    ),
    reviewId: t.Optional(t.String({ description: 'The encrypted unique identifier.' })),
    reviewReply: t.Optional(ReviewReplySchema),
    reviewer: t.Optional(ReviewerSchema),
    starRating: t.Optional(
      t.UnionEnum(['STAR_RATING_UNSPECIFIED', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'], {
        description: 'The star rating of the review.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The timestamp for when the review was last modified.' }),
    ),
  },
  { description: 'Output only. Represents a review for a location.' },
)

export const LocationReviewSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Location resource name.' })),
    review: t.Optional(ReviewSchema),
  },
  { description: 'Represents a review with location information.' },
)

export const BatchGetReviewsResponseSchema = t.Object(
  {
    locationReviews: t.Optional(
      t.Array(LocationReviewSchema, { description: 'Reviews with location information.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
      }),
    ),
  },
  { description: 'Response message for Reviews.BatchGetReviews.' },
)

export const BusinessSchema = t.Object(
  {
    businessCenter: t.Optional(
      t.Boolean({
        description:
          'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
      }),
    ),
    businessCenterException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Business center exception.', default: undefined },
      ),
    ),
    meetingRooms: t.Optional(
      t.Boolean({
        description:
          'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
      }),
    ),
    meetingRoomsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Meeting rooms count. The number of meeting rooms at the property.',
      }),
    ),
    meetingRoomsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Meeting rooms count exception.', default: undefined },
      ),
    ),
    meetingRoomsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Meeting rooms exception.', default: undefined },
      ),
    ),
  },
  { description: 'Features of the property of specific interest to the business traveler.' },
)

export const CallToActionSchema = t.Object(
  {
    actionType: t.Optional(
      t.UnionEnum(
        [
          'ACTION_TYPE_UNSPECIFIED',
          'BOOK',
          'ORDER',
          'SHOP',
          'LEARN_MORE',
          'SIGN_UP',
          'GET_OFFER',
          'CALL',
        ],
        { description: 'The type of action that will be performed.', default: undefined },
      ),
    ),
    url: t.Optional(
      t.String({
        description:
          'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
      }),
    ),
  },
  { description: 'An action that is performed when the user clicks through the post' },
)

export const CaloriesFactSchema = t.Object(
  {
    lowerAmount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Lower amount of calories',
      }),
    ),
    unit: t.Optional(
      t.UnionEnum(['ENERGY_UNIT_UNSPECIFIED', 'CALORIE', 'JOULE'], {
        description: 'Required. Unit of the given calories information.',
        default: undefined,
      }),
    ),
    upperAmount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Upper amount of calories',
      }),
    ),
  },
  {
    description:
      'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  },
)

export const ChainNameSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name for this chain.' })),
    languageCode: t.Optional(t.String({ description: 'The BCP 47 code of language of the name.' })),
  },
  { description: 'Name to be used when displaying the chain.' },
)

export const ChainUrlSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The url for this chain.' })) },
  { description: 'Url to be used when displaying the chain.' },
)

export const ChainSchema = t.Object(
  {
    chainNames: t.Optional(t.Array(ChainNameSchema, { description: 'Names of the chain.' })),
    locationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of locations that are part of this chain.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: "The chain's resource name, in the format `chains/{chain_place_id}`.",
      }),
    ),
    websites: t.Optional(t.Array(ChainUrlSchema, { description: 'Websites of the chain.' })),
  },
  { description: "A chain is a brand that your business's locations can be affiliated with." },
)

export const ClearLocationAssociationRequestSchema = t.Object(
  {},
  { description: 'Request message for Locations.ClearLocationAssociationRequest.' },
)

export const CompleteVerificationRequestSchema = t.Object(
  {
    pin: t.Optional(
      t.String({ description: 'PIN code received by the merchant to complete the verification.' }),
    ),
  },
  { description: 'Request message for Verifications.CompleteVerificationAction.' },
)

export const VerificationSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The timestamp when the verification is requested.' }),
    ),
    method: t.Optional(
      t.UnionEnum(
        ['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'],
        { description: 'The method of the verification.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'Resource name of the verification.' })),
    state: t.Optional(
      t.UnionEnum(['VERIFICATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED'], {
        description: 'The state of the verification.',
        default: undefined,
      }),
    ),
  },
  { description: 'A verification represents a verification attempt on a location.' },
)

export const CompleteVerificationResponseSchema = t.Object(
  { verification: t.Optional(VerificationSchema) },
  { description: 'Response message for Verifications.CompleteVerificationAction.' },
)

export const ConnectivitySchema = t.Object(
  {
    freeWifi: t.Optional(
      t.Boolean({ description: 'Free wifi. The hotel offers guests wifi for free.' }),
    ),
    freeWifiException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free wifi exception.', default: undefined },
      ),
    ),
    publicAreaWifiAvailable: t.Optional(
      t.Boolean({
        description:
          'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
      }),
    ),
    publicAreaWifiAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Public area wifi available exception.', default: undefined },
      ),
    ),
    publicInternetTerminal: t.Optional(
      t.Boolean({
        description:
          'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
      }),
    ),
    publicInternetTerminalException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Public internet terminal exception.', default: undefined },
      ),
    ),
    wifiAvailable: t.Optional(
      t.Boolean({
        description:
          'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
      }),
    ),
    wifiAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Wifi available exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The ways in which the property provides guests with the ability to access the internet.',
  },
)

export const DeclineInvitationRequestSchema = t.Object(
  {},
  { description: 'Request message for AccessControl.DeclineInvitation.' },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const TimeDimensionSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description:
            'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
          default: undefined,
        },
      ),
    ),
    timeOfDay: t.Optional(TimeOfDaySchema),
    timeRange: t.Optional(TimeRangeSchema),
  },
  { description: 'The dimension for which data is divided over.' },
)

export const DimensionalMetricValueSchema = t.Object(
  {
    metricOption: t.Optional(
      t.UnionEnum(
        [
          'METRIC_OPTION_UNSPECIFIED',
          'AGGREGATED_TOTAL',
          'AGGREGATED_DAILY',
          'BREAKDOWN_DAY_OF_WEEK',
          'BREAKDOWN_HOUR_OF_DAY',
        ],
        { description: 'The option that requested this dimensional value.', default: undefined },
      ),
    ),
    timeDimension: t.Optional(TimeDimensionSchema),
    value: t.Optional(
      t.String({
        description: 'The value. If no value is set, then the requested data is missing.',
      }),
    ),
  },
  { description: 'A value for a single metric with a given time dimension.' },
)

export const DimensionsSchema = t.Object(
  {
    heightPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the media item, in pixels.',
      }),
    ),
    widthPixels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the media item, in pixels.',
      }),
    ),
  },
  { description: 'Dimensions of the media item.' },
)

export const DrivingDirectionMetricsRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
      }),
    ),
    numDays: t.Optional(
      t.UnionEnum(['SEVEN', 'THIRTY', 'NINETY'], {
        description:
          'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
        default: undefined,
      }),
    ),
  },
  { description: 'A request for driving direction insights.' },
)

export const EmailInputSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({
        description:
          'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      }),
    ),
  },
  { description: 'Input for EMAIL verification.' },
)

export const EmailVerificationDataSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({
        description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
      }),
    ),
    isUserNameEditable: t.Optional(
      t.Boolean({ description: 'Whether client is allowed to provide a different user name.' }),
    ),
    userName: t.Optional(
      t.String({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' }),
    ),
  },
  { description: 'Display data for verifications through email.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
  },
)

export const EnhancedCleaningSchema = t.Object(
  {
    commercialGradeDisinfectantCleaning: t.Optional(
      t.Boolean({ description: 'Commercial-grade disinfectant used to clean the property.' }),
    ),
    commercialGradeDisinfectantCleaningException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Commercial grade disinfectant cleaning exception.', default: undefined },
      ),
    ),
    commonAreasEnhancedCleaning: t.Optional(
      t.Boolean({ description: 'Enhanced cleaning of common areas.' }),
    ),
    commonAreasEnhancedCleaningException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Common areas enhanced cleaning exception.', default: undefined },
      ),
    ),
    employeesTrainedCleaningProcedures: t.Optional(
      t.Boolean({ description: 'Employees trained in COVID-19 cleaning procedures.' }),
    ),
    employeesTrainedCleaningProceduresException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Employees trained cleaning procedures exception.', default: undefined },
      ),
    ),
    employeesTrainedThoroughHandWashing: t.Optional(
      t.Boolean({ description: 'Employees trained in thorough hand-washing.' }),
    ),
    employeesTrainedThoroughHandWashingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Employees trained thorough hand washing exception.', default: undefined },
      ),
    ),
    employeesWearProtectiveEquipment: t.Optional(
      t.Boolean({ description: 'Employees wear masks, face shields, and/or gloves.' }),
    ),
    employeesWearProtectiveEquipmentException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Employees wear protective equipment exception.', default: undefined },
      ),
    ),
    guestRoomsEnhancedCleaning: t.Optional(
      t.Boolean({ description: 'Enhanced cleaning of guest rooms.' }),
    ),
    guestRoomsEnhancedCleaningException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Guest rooms enhanced cleaning exception.', default: undefined },
      ),
    ),
  },
  { description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.' },
)

export const FamiliesSchema = t.Object(
  {
    babysitting: t.Optional(
      t.Boolean({
        description:
          'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
      }),
    ),
    babysittingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Babysitting exception.', default: undefined },
      ),
    ),
    kidsActivities: t.Optional(
      t.Boolean({
        description:
          'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
      }),
    ),
    kidsActivitiesException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Kids activities exception.', default: undefined },
      ),
    ),
    kidsClub: t.Optional(
      t.Boolean({
        description:
          'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
      }),
    ),
    kidsClubException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Kids club exception.', default: undefined },
      ),
    ),
  },
  { description: 'Services and amenities for families and young guests.' },
)

export const ServiceBusinessContextSchema = t.Object(
  { address: t.Optional(PostalAddressSchema) },
  { description: 'Additional data for service business verification.' },
)

export const FetchVerificationOptionsRequestSchema = t.Object(
  {
    context: t.Optional(ServiceBusinessContextSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      }),
    ),
  },
  { description: 'Request message for Verifications.FetchVerificationOptions.' },
)

export const PhoneVerificationDataSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.String({ description: 'Phone number that the PIN will be sent to.' }),
    ),
  },
  { description: 'Display Data for verifications through phone, e.g. phone call, sms.' },
)

export const VerificationOptionSchema = t.Object(
  {
    addressData: t.Optional(AddressVerificationDataSchema),
    emailData: t.Optional(EmailVerificationDataSchema),
    phoneData: t.Optional(PhoneVerificationDataSchema),
    verificationMethod: t.Optional(
      t.UnionEnum(
        ['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'],
        { description: 'Method to verify the location.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  },
)

export const FetchVerificationOptionsResponseSchema = t.Object(
  {
    options: t.Optional(
      t.Array(VerificationOptionSchema, { description: 'The available verification options.' }),
    ),
  },
  { description: 'Response message for Verifications.FetchVerificationOptions.' },
)

export const FindMatchingLocationsRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description: 'The preferred language for the matching location (in BCP-47 format).',
      }),
    ),
    maxCacheDuration: t.Optional(
      t.String({ description: 'Deprecated. This field is ignored for all requests.' }),
    ),
    numResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
  },
  { description: 'Request message for Locations.FindMatchingLocations.' },
)

export const MatchedLocationSchema = t.Object(
  {
    isExactMatch: t.Optional(t.Boolean({ description: 'Is this an exact match?' })),
    location: t.Optional(LocationSchema),
  },
  { description: 'Represents a possible match to a location.' },
)

export const FindMatchingLocationsResponseSchema = t.Object(
  {
    matchTime: t.Optional(
      t.String({ description: 'When the matching algorithm was last executed for this location.' }),
    ),
    matchedLocations: t.Optional(
      t.Array(MatchedLocationSchema, {
        description:
          'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
      }),
    ),
  },
  { description: 'Response message for Locations.FindMatchingLocations.' },
)

export const FollowersMetadataSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'Total number of followers for the location.' })),
    name: t.Optional(
      t.String({
        description:
          'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
      }),
    ),
  },
  { description: 'Follower metadata for a location.' },
)

export const FoodAndDrinkSchema = t.Object(
  {
    bar: t.Optional(
      t.Boolean({
        description:
          "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
      }),
    ),
    barException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bar exception.', default: undefined },
      ),
    ),
    breakfastAvailable: t.Optional(
      t.Boolean({
        description:
          'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
      }),
    ),
    breakfastAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Breakfast available exception.', default: undefined },
      ),
    ),
    breakfastBuffet: t.Optional(
      t.Boolean({
        description:
          'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      }),
    ),
    breakfastBuffetException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Breakfast buffet exception.', default: undefined },
      ),
    ),
    buffet: t.Optional(
      t.Boolean({
        description:
          'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
      }),
    ),
    buffetException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Buffet exception.', default: undefined },
      ),
    ),
    dinnerBuffet: t.Optional(
      t.Boolean({
        description:
          'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      }),
    ),
    dinnerBuffetException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dinner buffet exception.', default: undefined },
      ),
    ),
    freeBreakfast: t.Optional(
      t.Boolean({
        description:
          'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
      }),
    ),
    freeBreakfastException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free breakfast exception.', default: undefined },
      ),
    ),
    restaurant: t.Optional(
      t.Boolean({
        description:
          'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
      }),
    ),
    restaurantException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Restaurant exception.', default: undefined },
      ),
    ),
    restaurantsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Restaurants count. The number of restaurants at the hotel.',
      }),
    ),
    restaurantsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Restaurants count exception.', default: undefined },
      ),
    ),
    roomService: t.Optional(
      t.Boolean({
        description:
          "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
      }),
    ),
    roomServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Room service exception.', default: undefined },
      ),
    ),
    tableService: t.Optional(
      t.Boolean({
        description:
          "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
      }),
    ),
    tableServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Table service exception.', default: undefined },
      ),
    ),
    twentyFourHourRoomService: t.Optional(
      t.Boolean({ description: '24hr room service. Room service is available 24 hours a day.' }),
    ),
    twentyFourHourRoomServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: '24hr room service exception.', default: undefined },
      ),
    ),
    vendingMachine: t.Optional(
      t.Boolean({
        description:
          'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
      }),
    ),
    vendingMachineException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Vending machine exception.', default: undefined },
      ),
    ),
  },
  { description: 'Meals, snacks, and beverages available at the property.' },
)

export const MenuLabelSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. Supplementary information of the component.' }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. Display name of the component.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
      }),
    ),
  },
  { description: 'Label to be used when displaying the menu and its various sub-components.' },
)

export const IngredientSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  { description: 'This message denotes an ingredient information of a food dish.' },
)

export const NutritionFactSchema = t.Object(
  {
    lowerAmount: t.Optional(
      t.Number({ format: 'double', description: 'Required. Lower amount of nutrition' }),
    ),
    unit: t.Optional(
      t.UnionEnum(['MASS_UNIT_UNSPECIFIED', 'GRAM', 'MILLIGRAM'], {
        description: 'Required. Unit of the given nutrition information.',
        default: undefined,
      }),
    ),
    upperAmount: t.Optional(
      t.Number({ format: 'double', description: 'Optional. Upper amount of nutrition' }),
    ),
  },
  {
    description:
      'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  },
)

export const NutritionFactsSchema = t.Object(
  {
    calories: t.Optional(CaloriesFactSchema),
    cholesterol: t.Optional(NutritionFactSchema),
    protein: t.Optional(NutritionFactSchema),
    sodium: t.Optional(NutritionFactSchema),
    totalCarbohydrate: t.Optional(NutritionFactSchema),
    totalFat: t.Optional(NutritionFactSchema),
  },
  { description: 'This message represents nutrition facts for a food dish.' },
)

export const PortionSizeSchema = t.Object(
  {
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Number of the portion.',
      }),
    ),
    unit: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. The repeated name_info field is for the unit in multiple languages.',
      }),
    ),
  },
  { description: 'Serving portion size of a food dish.' },
)

export const FoodMenuItemAttributesSchema = t.Object(
  {
    allergen: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ALLERGEN_UNSPECIFIED',
            'DAIRY',
            'EGG',
            'FISH',
            'PEANUT',
            'SHELLFISH',
            'SOY',
            'TREE_NUT',
            'WHEAT',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
        },
      ),
    ),
    dietaryRestriction: t.Optional(
      t.Array(
        t.UnionEnum(
          ['DIETARY_RESTRICTION_UNSPECIFIED', 'HALAL', 'KOSHER', 'ORGANIC', 'VEGAN', 'VEGETARIAN'],
          { default: undefined },
        ),
        {
          description:
            'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
        },
      ),
    ),
    ingredients: t.Optional(
      t.Array(IngredientSchema, { description: 'Optional. Ingredients of the food dish option.' }),
    ),
    mediaKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
      }),
    ),
    nutritionFacts: t.Optional(NutritionFactsSchema),
    portionSize: t.Optional(PortionSizeSchema),
    preparationMethods: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PREPARATION_METHOD_UNSPECIFIED',
            'BAKED',
            'BARBECUED',
            'BASTED',
            'BLANCHED',
            'BOILED',
            'BRAISED',
            'CODDLED',
            'FERMENTED',
            'FRIED',
            'GRILLED',
            'KNEADED',
            'MARINATED',
            'PAN_FRIED',
            'PICKLED',
            'PRESSURE_COOKED',
            'ROASTED',
            'SAUTEED',
            'SEARED',
            'SIMMERED',
            'SMOKED',
            'STEAMED',
            'STEEPED',
            'STIR_FRIED',
            'OTHER_METHOD',
          ],
          { default: undefined },
        ),
        { description: 'Optional. Methods on how the food dish option is prepared.' },
      ),
    ),
    price: t.Optional(MoneySchema),
    servesNumPeople: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Number of people can be served by this food dish option.',
      }),
    ),
    spiciness: t.Optional(
      t.UnionEnum(['SPICINESS_UNSPECIFIED', 'MILD', 'MEDIUM', 'HOT'], {
        description: 'Optional. Spiciness level of the food dish.',
        default: undefined,
      }),
    ),
  },
  { description: 'Attributes of a food item/dish.' },
)

export const FoodMenuItemOptionSchema = t.Object(
  {
    attributes: t.Optional(FoodMenuItemAttributesSchema),
    labels: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  { description: 'Option of an Item. It requires an explicit user selection.' },
)

export const FoodMenuItemSchema = t.Object(
  {
    attributes: t.Optional(FoodMenuItemAttributesSchema),
    labels: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
    options: t.Optional(
      t.Array(FoodMenuItemOptionSchema, {
        description:
          'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
      }),
    ),
  },
  {
    description:
      'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
  },
)

export const FoodMenuSectionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(FoodMenuItemSchema, {
        description: 'Required. Items of the section. Each Section must have at least an item.',
      }),
    ),
    labels: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  { description: 'Section of a menu. It can contain multiple items/dishes.' },
)

export const FoodMenuSchema = t.Object(
  {
    cuisines: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CUISINE_UNSPECIFIED',
            'AMERICAN',
            'ASIAN',
            'BRAZILIAN',
            'BREAK_FAST',
            'BRUNCH',
            'CHICKEN',
            'CHINESE',
            'FAMILY',
            'FAST_FOOD',
            'FRENCH',
            'GREEK',
            'GERMAN',
            'HAMBURGER',
            'INDIAN',
            'INDONESIAN',
            'ITALIAN',
            'JAPANESE',
            'KOREAN',
            'LATIN_AMERICAN',
            'MEDITERRANEAN',
            'MEXICAN',
            'PAKISTANI',
            'PIZZA',
            'SEAFOOD',
            'SPANISH',
            'SUSHI',
            'THAI',
            'TURKISH',
            'VEGETARIAN',
            'VIETNAMESE',
            'OTHER_CUISINE',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
        },
      ),
    ),
    labels: t.Optional(
      t.Array(MenuLabelSchema, {
        description:
          'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
    sections: t.Optional(
      t.Array(FoodMenuSectionSchema, { description: 'Required. Sections of the menu.' }),
    ),
    sourceUrl: t.Optional(
      t.String({ description: 'Optional. Source URL of menu if there is a webpage to go to.' }),
    ),
  },
  { description: 'Menu of a business that serves food dishes.' },
)

export const FoodMenusSchema = t.Object(
  {
    menus: t.Optional(
      t.Array(FoodMenuSchema, { description: 'Optional. A collection of food menus.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
      }),
    ),
  },
  { description: 'Menus of a business that serve food dishes.' },
)

export const FreeFormServiceItemSchema = t.Object(
  {
    categoryId: t.Optional(
      t.String({
        description:
          'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
      }),
    ),
    label: t.Optional(LabelSchema),
  },
  {
    description:
      'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  },
)

export const GenerateAccountNumberRequestSchema = t.Object(
  {},
  { description: 'Request message for Accounts.GenerateAccountNumber.' },
)

export const LivingAreaAccessibilitySchema = t.Object(
  {
    adaCompliantUnit: t.Optional(
      t.Boolean({
        description:
          'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      }),
    ),
    adaCompliantUnitException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'ADA compliant unit exception.', default: undefined },
      ),
    ),
    hearingAccessibleDoorbell: t.Optional(
      t.Boolean({
        description:
          'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
      }),
    ),
    hearingAccessibleDoorbellException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hearing-accessible doorbell exception.', default: undefined },
      ),
    ),
    hearingAccessibleFireAlarm: t.Optional(
      t.Boolean({
        description:
          'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
      }),
    ),
    hearingAccessibleFireAlarmException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hearing-accessible fire alarm exception.', default: undefined },
      ),
    ),
    hearingAccessibleUnit: t.Optional(
      t.Boolean({
        description:
          'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
      }),
    ),
    hearingAccessibleUnitException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hearing-accessible unit exception.', default: undefined },
      ),
    ),
    mobilityAccessibleBathtub: t.Optional(
      t.Boolean({
        description:
          'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
      }),
    ),
    mobilityAccessibleBathtubException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility-accessible bathtub exception.', default: undefined },
      ),
    ),
    mobilityAccessibleShower: t.Optional(
      t.Boolean({
        description:
          'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
      }),
    ),
    mobilityAccessibleShowerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility-accessible shower exception.', default: undefined },
      ),
    ),
    mobilityAccessibleToilet: t.Optional(
      t.Boolean({
        description:
          'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
      }),
    ),
    mobilityAccessibleToiletException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility-accessible toilet exception.', default: undefined },
      ),
    ),
    mobilityAccessibleUnit: t.Optional(
      t.Boolean({
        description:
          'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      }),
    ),
    mobilityAccessibleUnitException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobility-accessible unit exception.', default: undefined },
      ),
    ),
  },
  { description: 'Accessibility features of the living area.' },
)

export const LivingAreaEatingSchema = t.Object(
  {
    coffeeMaker: t.Optional(
      t.Boolean({
        description:
          'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
      }),
    ),
    coffeeMakerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Coffee maker exception.', default: undefined },
      ),
    ),
    cookware: t.Optional(
      t.Boolean({
        description:
          'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
      }),
    ),
    cookwareException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cookware exception.', default: undefined },
      ),
    ),
    dishwasher: t.Optional(
      t.Boolean({
        description:
          'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
      }),
    ),
    dishwasherException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dishwasher exception.', default: undefined },
      ),
    ),
    indoorGrill: t.Optional(
      t.Boolean({
        description:
          'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
      }),
    ),
    indoorGrillException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Indoor grill exception.', default: undefined },
      ),
    ),
    kettle: t.Optional(
      t.Boolean({
        description:
          'Kettle. A covered container with a handle and a spout used for boiling water.',
      }),
    ),
    kettleException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Kettle exception.', default: undefined },
      ),
    ),
    kitchenAvailable: t.Optional(
      t.Boolean({
        description:
          'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
      }),
    ),
    kitchenAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Kitchen available exception.', default: undefined },
      ),
    ),
    microwave: t.Optional(
      t.Boolean({
        description:
          'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
      }),
    ),
    microwaveException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Microwave exception.', default: undefined },
      ),
    ),
    minibar: t.Optional(
      t.Boolean({
        description:
          'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
      }),
    ),
    minibarException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Minibar exception.', default: undefined },
      ),
    ),
    outdoorGrill: t.Optional(
      t.Boolean({
        description:
          'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
      }),
    ),
    outdoorGrillException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Outdoor grill exception.', default: undefined },
      ),
    ),
    oven: t.Optional(
      t.Boolean({
        description:
          'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
      }),
    ),
    ovenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Oven exception.', default: undefined },
      ),
    ),
    refrigerator: t.Optional(
      t.Boolean({
        description:
          'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
      }),
    ),
    refrigeratorException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Refrigerator exception.', default: undefined },
      ),
    ),
    sink: t.Optional(
      t.Boolean({
        description:
          'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
      }),
    ),
    sinkException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Sink exception.', default: undefined },
      ),
    ),
    snackbar: t.Optional(
      t.Boolean({
        description:
          'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
      }),
    ),
    snackbarException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Snackbar exception.', default: undefined },
      ),
    ),
    stove: t.Optional(
      t.Boolean({
        description:
          'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
      }),
    ),
    stoveException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Stove exception.', default: undefined },
      ),
    ),
    teaStation: t.Optional(
      t.Boolean({
        description:
          'Tea station. A small area with the supplies needed to heat water and make tea.',
      }),
    ),
    teaStationException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Tea station exception.', default: undefined },
      ),
    ),
    toaster: t.Optional(
      t.Boolean({
        description:
          'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
      }),
    ),
    toasterException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Toaster exception.', default: undefined },
      ),
    ),
  },
  { description: 'Information about eating features in the living area.' },
)

export const LivingAreaFeaturesSchema = t.Object(
  {
    airConditioning: t.Optional(
      t.Boolean({
        description:
          'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
      }),
    ),
    airConditioningException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Air conditioning exception.', default: undefined },
      ),
    ),
    bathtub: t.Optional(
      t.Boolean({
        description:
          'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
      }),
    ),
    bathtubException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bathtub exception.', default: undefined },
      ),
    ),
    bidet: t.Optional(
      t.Boolean({
        description:
          'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
      }),
    ),
    bidetException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bidet exception.', default: undefined },
      ),
    ),
    dryer: t.Optional(
      t.Boolean({ description: 'Dryer. An electrical machine designed to dry clothing.' }),
    ),
    dryerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dryer exception.', default: undefined },
      ),
    ),
    electronicRoomKey: t.Optional(
      t.Boolean({
        description:
          'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
      }),
    ),
    electronicRoomKeyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Electronic room key exception.', default: undefined },
      ),
    ),
    fireplace: t.Optional(
      t.Boolean({
        description:
          'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
      }),
    ),
    fireplaceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Fireplace exception.', default: undefined },
      ),
    ),
    hairdryer: t.Optional(
      t.Boolean({
        description:
          "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
      }),
    ),
    hairdryerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hairdryer exception.', default: undefined },
      ),
    ),
    heating: t.Optional(
      t.Boolean({
        description:
          'Heating. An electrical machine used to warm the temperature of the guestroom.',
      }),
    ),
    heatingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Heating exception.', default: undefined },
      ),
    ),
    inunitSafe: t.Optional(
      t.Boolean({
        description:
          'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
      }),
    ),
    inunitSafeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'In-unit safe exception.', default: undefined },
      ),
    ),
    inunitWifiAvailable: t.Optional(
      t.Boolean({
        description:
          'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
      }),
    ),
    inunitWifiAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'In-unit Wifi available exception.', default: undefined },
      ),
    ),
    ironingEquipment: t.Optional(
      t.Boolean({
        description:
          'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
      }),
    ),
    ironingEquipmentException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Ironing equipment exception.', default: undefined },
      ),
    ),
    payPerViewMovies: t.Optional(
      t.Boolean({
        description:
          'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
      }),
    ),
    payPerViewMoviesException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pay per view movies exception.', default: undefined },
      ),
    ),
    privateBathroom: t.Optional(
      t.Boolean({
        description:
          'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
      }),
    ),
    privateBathroomException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Private bathroom exception.', default: undefined },
      ),
    ),
    shower: t.Optional(
      t.Boolean({
        description:
          "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
      }),
    ),
    showerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Shower exception.', default: undefined },
      ),
    ),
    toilet: t.Optional(
      t.Boolean({
        description:
          'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
      }),
    ),
    toiletException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Toilet exception.', default: undefined },
      ),
    ),
    tv: t.Optional(t.Boolean({ description: 'TV. A television is available in the guestroom.' })),
    tvCasting: t.Optional(
      t.Boolean({
        description:
          "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
      }),
    ),
    tvCastingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'TV exception.', default: undefined },
      ),
    ),
    tvException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'TV exception.', default: undefined },
      ),
    ),
    tvStreaming: t.Optional(
      t.Boolean({
        description:
          'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
      }),
    ),
    tvStreamingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'TV streaming exception.', default: undefined },
      ),
    ),
    universalPowerAdapters: t.Optional(
      t.Boolean({
        description:
          'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
      }),
    ),
    universalPowerAdaptersException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Universal power adapters exception.', default: undefined },
      ),
    ),
    washer: t.Optional(
      t.Boolean({
        description:
          'Washer. An electrical machine connected to a running water source designed to launder clothing.',
      }),
    ),
    washerException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Washer exception.', default: undefined },
      ),
    ),
  },
  { description: 'Features in the living area.' },
)

export const LivingAreaLayoutSchema = t.Object(
  {
    balcony: t.Optional(
      t.Boolean({
        description:
          'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
      }),
    ),
    balconyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Balcony exception.', default: undefined },
      ),
    ),
    livingAreaSqMeters: t.Optional(
      t.Number({
        format: 'float',
        description:
          "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
      }),
    ),
    livingAreaSqMetersException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Living area sq meters exception.', default: undefined },
      ),
    ),
    loft: t.Optional(
      t.Boolean({
        description:
          'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
      }),
    ),
    loftException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Loft exception.', default: undefined },
      ),
    ),
    nonSmoking: t.Optional(
      t.Boolean({
        description:
          'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
      }),
    ),
    nonSmokingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Non smoking exception.', default: undefined },
      ),
    ),
    patio: t.Optional(
      t.Boolean({
        description:
          'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
      }),
    ),
    patioException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Patio exception.', default: undefined },
      ),
    ),
    stairs: t.Optional(
      t.Boolean({
        description:
          'Stairs. There are steps leading from one level or story to another in the unit.',
      }),
    ),
    stairsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Stairs exception.', default: undefined },
      ),
    ),
  },
  { description: 'Information about the layout of the living area.' },
)

export const LivingAreaSleepingSchema = t.Object(
  {
    bedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
      }),
    ),
    bedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Beds count exception.', default: undefined },
      ),
    ),
    bunkBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
      }),
    ),
    bunkBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bunk beds count exception.', default: undefined },
      ),
    ),
    cribsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
      }),
    ),
    cribsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cribs count exception.', default: undefined },
      ),
    ),
    doubleBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
      }),
    ),
    doubleBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Double beds count exception.', default: undefined },
      ),
    ),
    featherPillows: t.Optional(
      t.Boolean({
        description:
          'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
      }),
    ),
    featherPillowsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Feather pillows exception.', default: undefined },
      ),
    ),
    hypoallergenicBedding: t.Optional(
      t.Boolean({
        description:
          'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
      }),
    ),
    hypoallergenicBeddingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hypoallergenic bedding exception.', default: undefined },
      ),
    ),
    kingBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
      }),
    ),
    kingBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'King beds count exception.', default: undefined },
      ),
    ),
    memoryFoamPillows: t.Optional(
      t.Boolean({
        description:
          'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
      }),
    ),
    memoryFoamPillowsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Memory foam pillows exception.', default: undefined },
      ),
    ),
    otherBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
      }),
    ),
    otherBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Other beds count exception.', default: undefined },
      ),
    ),
    queenBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
      }),
    ),
    queenBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Queen beds count exception.', default: undefined },
      ),
    ),
    rollAwayBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
      }),
    ),
    rollAwayBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Roll away beds count exception.', default: undefined },
      ),
    ),
    singleOrTwinBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
      }),
    ),
    singleOrTwinBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Single or twin beds count exception.', default: undefined },
      ),
    ),
    sofaBedsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
      }),
    ),
    sofaBedsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Sofa beds count exception.', default: undefined },
      ),
    ),
    syntheticPillows: t.Optional(
      t.Boolean({
        description:
          'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
      }),
    ),
    syntheticPillowsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Synthetic pillows exception.', default: undefined },
      ),
    ),
  },
  { description: 'Information about sleeping features in the living area.' },
)

export const LivingAreaSchema = t.Object(
  {
    accessibility: t.Optional(LivingAreaAccessibilitySchema),
    eating: t.Optional(LivingAreaEatingSchema),
    features: t.Optional(LivingAreaFeaturesSchema),
    layout: t.Optional(LivingAreaLayoutSchema),
    sleeping: t.Optional(LivingAreaSleepingSchema),
  },
  {
    description:
      'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
  },
)

export const ViewsFromUnitSchema = t.Object(
  {
    beachView: t.Optional(
      t.Boolean({
        description:
          'Beach view. A guestroom that features a window through which guests can see the beach.',
      }),
    ),
    beachViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Beach view exception.', default: undefined },
      ),
    ),
    cityView: t.Optional(
      t.Boolean({
        description:
          'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
      }),
    ),
    cityViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'City view exception.', default: undefined },
      ),
    ),
    gardenView: t.Optional(
      t.Boolean({
        description:
          'Garden view. A guestroom that features a window through which guests can see a garden.',
      }),
    ),
    gardenViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Garden view exception.', default: undefined },
      ),
    ),
    lakeView: t.Optional(t.Boolean({ description: 'Lake view.' })),
    lakeViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Lake view exception.', default: undefined },
      ),
    ),
    landmarkView: t.Optional(
      t.Boolean({
        description:
          'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
      }),
    ),
    landmarkViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Landmark view exception.', default: undefined },
      ),
    ),
    oceanView: t.Optional(
      t.Boolean({
        description:
          'Ocean view. A guestroom that features a window through which guests can see the ocean.',
      }),
    ),
    oceanViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Ocean view exception.', default: undefined },
      ),
    ),
    poolView: t.Optional(
      t.Boolean({
        description:
          "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
      }),
    ),
    poolViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pool view exception.', default: undefined },
      ),
    ),
    valleyView: t.Optional(
      t.Boolean({
        description:
          'Valley view. A guestroom that features a window through which guests can see over a valley.',
      }),
    ),
    valleyViewException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Valley view exception.', default: undefined },
      ),
    ),
  },
  { description: 'Views available from the guest unit itself.' },
)

export const GuestUnitFeaturesSchema = t.Object(
  {
    bungalowOrVilla: t.Optional(
      t.Boolean({
        description:
          'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
      }),
    ),
    bungalowOrVillaException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Bungalow or villa exception.', default: undefined },
      ),
    ),
    connectingUnitAvailable: t.Optional(
      t.Boolean({
        description:
          'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
      }),
    ),
    connectingUnitAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Connecting unit available exception.', default: undefined },
      ),
    ),
    executiveFloor: t.Optional(
      t.Boolean({
        description:
          "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
      }),
    ),
    executiveFloorException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Executive floor exception.', default: undefined },
      ),
    ),
    maxAdultOccupantsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
      }),
    ),
    maxAdultOccupantsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Max adult occupants count exception.', default: undefined },
      ),
    ),
    maxChildOccupantsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max child occupants count. The total number of children allowed to stay overnight in the room.',
      }),
    ),
    maxChildOccupantsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Max child occupants count exception.', default: undefined },
      ),
    ),
    maxOccupantsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
      }),
    ),
    maxOccupantsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Max occupants count exception.', default: undefined },
      ),
    ),
    privateHome: t.Optional(
      t.Boolean({
        description:
          "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
      }),
    ),
    privateHomeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Private home exception.', default: undefined },
      ),
    ),
    suite: t.Optional(
      t.Boolean({
        description:
          'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
      }),
    ),
    suiteException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Suite exception.', default: undefined },
      ),
    ),
    tier: t.Optional(
      t.UnionEnum(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT'], {
        description:
          'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
        default: undefined,
      }),
    ),
    tierException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Tier exception.', default: undefined },
      ),
    ),
    totalLivingAreas: t.Optional(LivingAreaSchema),
    views: t.Optional(ViewsFromUnitSchema),
  },
  { description: 'Features and available amenities in the guest unit.' },
)

export const GuestUnitTypeSchema = t.Object(
  {
    codes: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
      }),
    ),
    features: t.Optional(GuestUnitFeaturesSchema),
    label: t.Optional(
      t.String({
        description:
          'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
      }),
    ),
  },
  { description: 'A specific type of unit primarily defined by its features.' },
)

export const IncreasedFoodSafetySchema = t.Object(
  {
    diningAreasAdditionalSanitation: t.Optional(
      t.Boolean({ description: 'Additional sanitation in dining areas.' }),
    ),
    diningAreasAdditionalSanitationException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dining areas additional sanitation exception.', default: undefined },
      ),
    ),
    disposableFlatware: t.Optional(t.Boolean({ description: 'Disposable flatware.' })),
    disposableFlatwareException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Disposable flatware exception.', default: undefined },
      ),
    ),
    foodPreparationAndServingAdditionalSafety: t.Optional(
      t.Boolean({ description: 'Additional safety measures during food prep and serving.' }),
    ),
    foodPreparationAndServingAdditionalSafetyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        {
          description: 'Food preparation and serving additional safety exception.',
          default: undefined,
        },
      ),
    ),
    individualPackagedMeals: t.Optional(t.Boolean({ description: 'Individually-packaged meals.' })),
    individualPackagedMealsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Individual packaged meals exception.', default: undefined },
      ),
    ),
    singleUseFoodMenus: t.Optional(t.Boolean({ description: 'Single-use menus.' })),
    singleUseFoodMenusException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Single use food menus exception.', default: undefined },
      ),
    ),
  },
  { description: 'Increased food safety measures implemented by the hotel during COVID-19.' },
)

export const MinimizedContactSchema = t.Object(
  {
    contactlessCheckinCheckout: t.Optional(
      t.Boolean({ description: 'No-contact check-in and check-out.' }),
    ),
    contactlessCheckinCheckoutException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Contactless check-in check-out exception.', default: undefined },
      ),
    ),
    digitalGuestRoomKeys: t.Optional(
      t.Boolean({ description: 'Keyless mobile entry to guest rooms.' }),
    ),
    digitalGuestRoomKeysException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Digital guest room keys exception.', default: undefined },
      ),
    ),
    housekeepingScheduledRequestOnly: t.Optional(
      t.Boolean({ description: 'Housekeeping scheduled by request only.' }),
    ),
    housekeepingScheduledRequestOnlyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Housekeeping scheduled request only exception.', default: undefined },
      ),
    ),
    noHighTouchItemsCommonAreas: t.Optional(
      t.Boolean({ description: 'High-touch items, such as magazines, removed from common areas.' }),
    ),
    noHighTouchItemsCommonAreasException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'No high touch items common areas exception.', default: undefined },
      ),
    ),
    noHighTouchItemsGuestRooms: t.Optional(
      t.Boolean({
        description: 'High-touch items, such as decorative pillows, removed from guest rooms.',
      }),
    ),
    noHighTouchItemsGuestRoomsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'No high touch items guest rooms exception.', default: undefined },
      ),
    ),
    plasticKeycardsDisinfected: t.Optional(
      t.Boolean({ description: 'Plastic key cards are disinfected or discarded.' }),
    ),
    plasticKeycardsDisinfectedException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Plastic keycards disinfected exception.', default: undefined },
      ),
    ),
    roomBookingsBuffer: t.Optional(
      t.Boolean({ description: 'Buffer maintained between room bookings.' }),
    ),
    roomBookingsBufferException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Room bookings buffer exception.', default: undefined },
      ),
    ),
  },
  { description: 'Minimized contact measures implemented by the hotel during COVID-19.' },
)

export const PersonalProtectionSchema = t.Object(
  {
    commonAreasOfferSanitizingItems: t.Optional(
      t.Boolean({
        description: 'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
      }),
    ),
    commonAreasOfferSanitizingItemsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Common areas offer sanitizing items exception.', default: undefined },
      ),
    ),
    faceMaskRequired: t.Optional(t.Boolean({ description: 'Masks required on the property.' })),
    faceMaskRequiredException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Face mask required exception.', default: undefined },
      ),
    ),
    guestRoomHygieneKitsAvailable: t.Optional(
      t.Boolean({
        description: 'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
      }),
    ),
    guestRoomHygieneKitsAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Guest room hygiene kits available exception.', default: undefined },
      ),
    ),
    protectiveEquipmentAvailable: t.Optional(
      t.Boolean({ description: 'Masks and/or gloves available for guests.' }),
    ),
    protectiveEquipmentAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Protective equipment available exception.', default: undefined },
      ),
    ),
  },
  { description: 'Personal protection measures implemented by the hotel during COVID-19.' },
)

export const PhysicalDistancingSchema = t.Object(
  {
    commonAreasPhysicalDistancingArranged: t.Optional(
      t.Boolean({ description: 'Common areas arranged to maintain physical distancing.' }),
    ),
    commonAreasPhysicalDistancingArrangedException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Common areas physical distancing arranged exception.', default: undefined },
      ),
    ),
    physicalDistancingRequired: t.Optional(
      t.Boolean({ description: 'Physical distancing required.' }),
    ),
    physicalDistancingRequiredException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Physical distancing required exception.', default: undefined },
      ),
    ),
    safetyDividers: t.Optional(
      t.Boolean({ description: 'Safety dividers at front desk and other locations.' }),
    ),
    safetyDividersException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Safety dividers exception.', default: undefined },
      ),
    ),
    sharedAreasLimitedOccupancy: t.Optional(
      t.Boolean({ description: 'Guest occupancy limited within shared facilities.' }),
    ),
    sharedAreasLimitedOccupancyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Shared areas limited occupancy exception.', default: undefined },
      ),
    ),
    wellnessAreasHavePrivateSpaces: t.Optional(
      t.Boolean({ description: 'Private spaces designated in spa and wellness areas.' }),
    ),
    wellnessAreasHavePrivateSpacesException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Wellness areas have private spaces exception.', default: undefined },
      ),
    ),
  },
  { description: 'Physical distancing measures implemented by the hotel during COVID-19.' },
)

export const HealthAndSafetySchema = t.Object(
  {
    enhancedCleaning: t.Optional(EnhancedCleaningSchema),
    increasedFoodSafety: t.Optional(IncreasedFoodSafetySchema),
    minimizedContact: t.Optional(MinimizedContactSchema),
    personalProtection: t.Optional(PersonalProtectionSchema),
    physicalDistancing: t.Optional(PhysicalDistancingSchema),
  },
  { description: 'Health and safety measures implemented by the hotel during COVID-19.' },
)

export const HousekeepingSchema = t.Object(
  {
    dailyHousekeeping: t.Optional(
      t.Boolean({
        description:
          "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
      }),
    ),
    dailyHousekeepingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Daily housekeeping exception.', default: undefined },
      ),
    ),
    housekeepingAvailable: t.Optional(
      t.Boolean({
        description:
          "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
      }),
    ),
    housekeepingAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Housekeeping available exception.', default: undefined },
      ),
    ),
    turndownService: t.Optional(
      t.Boolean({
        description:
          'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
      }),
    ),
    turndownServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Turndown service exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  },
)

export const LodgingMetadataSchema = t.Object(
  {
    updateTime: t.Optional(
      t.String({
        description:
          'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
      }),
    ),
  },
  { description: 'Metadata for the Lodging.' },
)

export const ParkingSchema = t.Object(
  {
    electricCarChargingStations: t.Optional(
      t.Boolean({
        description:
          'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
      }),
    ),
    electricCarChargingStationsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Electric car charging stations exception.', default: undefined },
      ),
    ),
    freeParking: t.Optional(
      t.Boolean({
        description:
          'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
      }),
    ),
    freeParkingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free parking exception.', default: undefined },
      ),
    ),
    freeSelfParking: t.Optional(
      t.Boolean({
        description:
          'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
      }),
    ),
    freeSelfParkingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free self parking exception.', default: undefined },
      ),
    ),
    freeValetParking: t.Optional(
      t.Boolean({
        description:
          'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
      }),
    ),
    freeValetParkingException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free valet parking exception.', default: undefined },
      ),
    ),
    parkingAvailable: t.Optional(
      t.Boolean({
        description:
          'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
      }),
    ),
    parkingAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Parking available exception.', default: undefined },
      ),
    ),
    selfParkingAvailable: t.Optional(
      t.Boolean({
        description:
          'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
      }),
    ),
    selfParkingAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Self parking available exception.', default: undefined },
      ),
    ),
    valetParkingAvailable: t.Optional(
      t.Boolean({
        description:
          'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
      }),
    ),
    valetParkingAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Valet parking available exception.', default: undefined },
      ),
    ),
  },
  { description: 'Parking options at the property.' },
)

export const PetsSchema = t.Object(
  {
    catsAllowed: t.Optional(
      t.Boolean({
        description:
          'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      }),
    ),
    catsAllowedException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cats allowed exception.', default: undefined },
      ),
    ),
    dogsAllowed: t.Optional(
      t.Boolean({
        description:
          'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      }),
    ),
    dogsAllowedException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dogs allowed exception.', default: undefined },
      ),
    ),
    petsAllowed: t.Optional(
      t.Boolean({
        description:
          'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
      }),
    ),
    petsAllowedException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pets allowed exception.', default: undefined },
      ),
    ),
    petsAllowedFree: t.Optional(
      t.Boolean({
        description:
          'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
      }),
    ),
    petsAllowedFreeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pets allowed free exception.', default: undefined },
      ),
    ),
  },
  { description: 'Policies regarding guest-owned animals.' },
)

export const PaymentOptionsSchema = t.Object(
  {
    cash: t.Optional(
      t.Boolean({ description: 'Cash. The hotel accepts payment by paper/coin currency.' }),
    ),
    cashException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cash exception.', default: undefined },
      ),
    ),
    cheque: t.Optional(
      t.Boolean({
        description:
          "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
      }),
    ),
    chequeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cheque exception.', default: undefined },
      ),
    ),
    creditCard: t.Optional(
      t.Boolean({
        description:
          'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
      }),
    ),
    creditCardException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Credit card exception.', default: undefined },
      ),
    ),
    debitCard: t.Optional(
      t.Boolean({
        description:
          "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
      }),
    ),
    debitCardException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Debit card exception.', default: undefined },
      ),
    ),
    mobileNfc: t.Optional(
      t.Boolean({
        description:
          "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
      }),
    ),
    mobileNfcException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mobile nfc exception.', default: undefined },
      ),
    ),
  },
  { description: 'Forms of payment accepted at the property.' },
)

export const PoliciesSchema = t.Object(
  {
    allInclusiveAvailable: t.Optional(
      t.Boolean({
        description:
          'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
      }),
    ),
    allInclusiveAvailableException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'All inclusive available exception.', default: undefined },
      ),
    ),
    allInclusiveOnly: t.Optional(
      t.Boolean({
        description:
          'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
      }),
    ),
    allInclusiveOnlyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'All inclusive only exception.', default: undefined },
      ),
    ),
    checkinTime: t.Optional(TimeOfDaySchema),
    checkinTimeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Check-in time exception.', default: undefined },
      ),
    ),
    checkoutTime: t.Optional(TimeOfDaySchema),
    checkoutTimeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Check-out time exception.', default: undefined },
      ),
    ),
    kidsStayFree: t.Optional(
      t.Boolean({
        description:
          "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
      }),
    ),
    kidsStayFreeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Kids stay free exception.', default: undefined },
      ),
    ),
    maxChildAge: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
      }),
    ),
    maxChildAgeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Max child age exception.', default: undefined },
      ),
    ),
    maxKidsStayFreeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
      }),
    ),
    maxKidsStayFreeCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Max kids stay free count exception.', default: undefined },
      ),
    ),
    paymentOptions: t.Optional(PaymentOptionsSchema),
    smokeFreeProperty: t.Optional(
      t.Boolean({
        description:
          'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
      }),
    ),
    smokeFreePropertyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Smoke free property exception.', default: undefined },
      ),
    ),
  },
  { description: 'Property rules that impact guests.' },
)

export const PoolsSchema = t.Object(
  {
    adultPool: t.Optional(
      t.Boolean({
        description:
          'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
      }),
    ),
    adultPoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Adult pool exception.', default: undefined },
      ),
    ),
    hotTub: t.Optional(
      t.Boolean({
        description:
          'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
      }),
    ),
    hotTubException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hot tub exception.', default: undefined },
      ),
    ),
    indoorPool: t.Optional(
      t.Boolean({
        description:
          'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    indoorPoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Indoor pool exception.', default: undefined },
      ),
    ),
    indoorPoolsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Indoor pools count. The sum of all indoor pools at the hotel.',
      }),
    ),
    indoorPoolsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Indoor pools count exception.', default: undefined },
      ),
    ),
    lazyRiver: t.Optional(
      t.Boolean({
        description:
          'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
      }),
    ),
    lazyRiverException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Lazy river exception.', default: undefined },
      ),
    ),
    lifeguard: t.Optional(
      t.Boolean({
        description:
          "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
      }),
    ),
    lifeguardException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Lifeguard exception.', default: undefined },
      ),
    ),
    outdoorPool: t.Optional(
      t.Boolean({
        description:
          'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    outdoorPoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Outdoor pool exception.', default: undefined },
      ),
    ),
    outdoorPoolsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Outdoor pools count. The sum of all outdoor pools at the hotel.',
      }),
    ),
    outdoorPoolsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Outdoor pools count exception.', default: undefined },
      ),
    ),
    pool: t.Optional(
      t.Boolean({
        description:
          'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    poolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pool exception.', default: undefined },
      ),
    ),
    poolsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Pools count. The sum of all pools at the hotel.',
      }),
    ),
    poolsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Pools count exception.', default: undefined },
      ),
    ),
    wadingPool: t.Optional(
      t.Boolean({
        description:
          'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
      }),
    ),
    wadingPoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Wading pool exception.', default: undefined },
      ),
    ),
    waterPark: t.Optional(
      t.Boolean({
        description:
          'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
      }),
    ),
    waterParkException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Water park exception.', default: undefined },
      ),
    ),
    waterslide: t.Optional(
      t.Boolean({
        description:
          'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
      }),
    ),
    waterslideException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Waterslide exception.', default: undefined },
      ),
    ),
    wavePool: t.Optional(
      t.Boolean({
        description:
          "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
      }),
    ),
    wavePoolException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Wave pool exception.', default: undefined },
      ),
    ),
  },
  { description: 'Swimming pool or recreational water facilities available at the hotel.' },
)

export const PropertySchema = t.Object(
  {
    builtYear: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Built year. The year that construction of the property was completed.',
      }),
    ),
    builtYearException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Built year exception.', default: undefined },
      ),
    ),
    floorsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
      }),
    ),
    floorsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Floors count exception.', default: undefined },
      ),
    ),
    lastRenovatedYear: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
      }),
    ),
    lastRenovatedYearException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Last renovated year exception.', default: undefined },
      ),
    ),
    roomsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
      }),
    ),
    roomsCountException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Rooms count exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      "General factual information about the property's physical structure and important dates.",
  },
)

export const LanguagesSpokenSchema = t.Object(
  {
    arabicSpoken: t.Optional(
      t.Boolean({ description: 'Arabic. At least one staff member speaks Arabic.' }),
    ),
    arabicSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Arabic exception.', default: undefined },
      ),
    ),
    cantoneseSpoken: t.Optional(
      t.Boolean({ description: 'Cantonese. At least one staff member speaks Cantonese.' }),
    ),
    cantoneseSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Cantonese exception.', default: undefined },
      ),
    ),
    dutchSpoken: t.Optional(
      t.Boolean({ description: 'Dutch. At least one staff member speaks Dutch.' }),
    ),
    dutchSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Dutch exception.', default: undefined },
      ),
    ),
    englishSpoken: t.Optional(
      t.Boolean({ description: 'English. At least one staff member speaks English.' }),
    ),
    englishSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'English exception.', default: undefined },
      ),
    ),
    filipinoSpoken: t.Optional(
      t.Boolean({ description: 'Filipino. At least one staff member speaks Filipino.' }),
    ),
    filipinoSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Filipino exception.', default: undefined },
      ),
    ),
    frenchSpoken: t.Optional(
      t.Boolean({ description: 'French. At least one staff member speaks French.' }),
    ),
    frenchSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'French exception.', default: undefined },
      ),
    ),
    germanSpoken: t.Optional(
      t.Boolean({ description: 'German. At least one staff member speaks German.' }),
    ),
    germanSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'German exception.', default: undefined },
      ),
    ),
    hindiSpoken: t.Optional(
      t.Boolean({ description: 'Hindi. At least one staff member speaks Hindi.' }),
    ),
    hindiSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Hindi exception.', default: undefined },
      ),
    ),
    indonesianSpoken: t.Optional(
      t.Boolean({ description: 'Indonesian. At least one staff member speaks Indonesian.' }),
    ),
    indonesianSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Indonesian exception.', default: undefined },
      ),
    ),
    italianSpoken: t.Optional(
      t.Boolean({ description: 'Italian. At least one staff member speaks Italian.' }),
    ),
    italianSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Italian exception.', default: undefined },
      ),
    ),
    japaneseSpoken: t.Optional(
      t.Boolean({ description: 'Japanese. At least one staff member speaks Japanese.' }),
    ),
    japaneseSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Japanese exception.', default: undefined },
      ),
    ),
    koreanSpoken: t.Optional(
      t.Boolean({ description: 'Korean. At least one staff member speaks Korean.' }),
    ),
    koreanSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Korean exception.', default: undefined },
      ),
    ),
    mandarinSpoken: t.Optional(
      t.Boolean({ description: 'Mandarin. At least one staff member speaks Mandarin.' }),
    ),
    mandarinSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Mandarin exception.', default: undefined },
      ),
    ),
    portugueseSpoken: t.Optional(
      t.Boolean({ description: 'Portuguese. At least one staff member speaks Portuguese.' }),
    ),
    portugueseSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Portuguese exception.', default: undefined },
      ),
    ),
    russianSpoken: t.Optional(
      t.Boolean({ description: 'Russian. At least one staff member speaks Russian.' }),
    ),
    russianSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Russian exception.', default: undefined },
      ),
    ),
    spanishSpoken: t.Optional(
      t.Boolean({ description: 'Spanish. At least one staff member speaks Spanish.' }),
    ),
    spanishSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Spanish exception.', default: undefined },
      ),
    ),
    vietnameseSpoken: t.Optional(
      t.Boolean({ description: 'Vietnamese. At least one staff member speaks Vietnamese.' }),
    ),
    vietnameseSpokenException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Vietnamese exception.', default: undefined },
      ),
    ),
  },
  { description: 'Languages spoken by at least one staff member.' },
)

export const ServicesSchema = t.Object(
  {
    baggageStorage: t.Optional(
      t.Boolean({
        description:
          'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
      }),
    ),
    baggageStorageException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Baggage storage exception.', default: undefined },
      ),
    ),
    concierge: t.Optional(
      t.Boolean({
        description:
          'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
      }),
    ),
    conciergeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Concierge exception.', default: undefined },
      ),
    ),
    convenienceStore: t.Optional(
      t.Boolean({
        description:
          'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
      }),
    ),
    convenienceStoreException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Convenience store exception.', default: undefined },
      ),
    ),
    currencyExchange: t.Optional(
      t.Boolean({
        description:
          "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
      }),
    ),
    currencyExchangeException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Currency exchange exception.', default: undefined },
      ),
    ),
    elevator: t.Optional(
      t.Boolean({
        description:
          'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
      }),
    ),
    elevatorException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Elevator exception.', default: undefined },
      ),
    ),
    frontDesk: t.Optional(
      t.Boolean({
        description:
          'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
      }),
    ),
    frontDeskException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Front desk exception.', default: undefined },
      ),
    ),
    fullServiceLaundry: t.Optional(
      t.Boolean({
        description:
          'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
      }),
    ),
    fullServiceLaundryException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Full service laundry exception.', default: undefined },
      ),
    ),
    giftShop: t.Optional(
      t.Boolean({
        description:
          'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
      }),
    ),
    giftShopException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Gift shop exception.', default: undefined },
      ),
    ),
    languagesSpoken: t.Optional(LanguagesSpokenSchema),
    selfServiceLaundry: t.Optional(
      t.Boolean({
        description:
          'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
      }),
    ),
    selfServiceLaundryException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Self service laundry exception.', default: undefined },
      ),
    ),
    socialHour: t.Optional(
      t.Boolean({
        description:
          'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
      }),
    ),
    socialHourException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Social hour exception.', default: undefined },
      ),
    ),
    twentyFourHourFrontDesk: t.Optional(
      t.Boolean({ description: '24hr front desk. Front desk is staffed 24 hours a day.' }),
    ),
    twentyFourHourFrontDeskException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: '24hr front desk exception.', default: undefined },
      ),
    ),
    wakeUpCalls: t.Optional(
      t.Boolean({
        description:
          'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
      }),
    ),
    wakeUpCallsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Wake up calls exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  },
)

export const TransportationSchema = t.Object(
  {
    airportShuttle: t.Optional(
      t.Boolean({
        description:
          "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
      }),
    ),
    airportShuttleException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Airport shuttle exception.', default: undefined },
      ),
    ),
    carRentalOnProperty: t.Optional(
      t.Boolean({
        description:
          'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
      }),
    ),
    carRentalOnPropertyException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Car rental on property exception.', default: undefined },
      ),
    ),
    freeAirportShuttle: t.Optional(
      t.Boolean({
        description:
          'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
      }),
    ),
    freeAirportShuttleException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free airport shuttle exception.', default: undefined },
      ),
    ),
    freePrivateCarService: t.Optional(
      t.Boolean({
        description: 'Free private car service. Private chauffeured car service is free to guests.',
      }),
    ),
    freePrivateCarServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free private car service exception.', default: undefined },
      ),
    ),
    localShuttle: t.Optional(
      t.Boolean({
        description:
          'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
      }),
    ),
    localShuttleException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Local shuttle exception.', default: undefined },
      ),
    ),
    privateCarService: t.Optional(
      t.Boolean({
        description:
          'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
      }),
    ),
    privateCarServiceException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Private car service exception.', default: undefined },
      ),
    ),
    transfer: t.Optional(
      t.Boolean({
        description:
          'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
      }),
    ),
    transferException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Transfer exception.', default: undefined },
      ),
    ),
  },
  { description: 'Vehicles or vehicular services facilitated or owned by the property.' },
)

export const WellnessSchema = t.Object(
  {
    doctorOnCall: t.Optional(
      t.Boolean({
        description:
          'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
      }),
    ),
    doctorOnCallException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Doctor on call exception.', default: undefined },
      ),
    ),
    ellipticalMachine: t.Optional(
      t.Boolean({
        description:
          'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    ellipticalMachineException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Elliptical machine exception.', default: undefined },
      ),
    ),
    fitnessCenter: t.Optional(
      t.Boolean({
        description:
          'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
      }),
    ),
    fitnessCenterException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Fitness center exception.', default: undefined },
      ),
    ),
    freeFitnessCenter: t.Optional(
      t.Boolean({
        description: 'Free fitness center. Guests may use the fitness center for free.',
      }),
    ),
    freeFitnessCenterException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free fitness center exception.', default: undefined },
      ),
    ),
    freeWeights: t.Optional(
      t.Boolean({
        description:
          'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    freeWeightsException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Free weights exception.', default: undefined },
      ),
    ),
    massage: t.Optional(
      t.Boolean({
        description:
          "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
      }),
    ),
    massageException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Massage exception.', default: undefined },
      ),
    ),
    salon: t.Optional(
      t.Boolean({
        description:
          'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
      }),
    ),
    salonException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Salon exception.', default: undefined },
      ),
    ),
    sauna: t.Optional(
      t.Boolean({
        description:
          'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
      }),
    ),
    saunaException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Sauna exception.', default: undefined },
      ),
    ),
    spa: t.Optional(
      t.Boolean({
        description:
          'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
      }),
    ),
    spaException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Spa exception.', default: undefined },
      ),
    ),
    treadmill: t.Optional(
      t.Boolean({
        description:
          'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    treadmillException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Treadmill exception.', default: undefined },
      ),
    ),
    weightMachine: t.Optional(
      t.Boolean({
        description:
          'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
      }),
    ),
    weightMachineException: t.Optional(
      t.UnionEnum(
        [
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ],
        { description: 'Weight machine exception.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  },
)

export const LodgingSchema = t.Object(
  {
    accessibility: t.Optional(AccessibilitySchema),
    activities: t.Optional(ActivitiesSchema),
    allUnits: t.Optional(GuestUnitFeaturesSchema),
    business: t.Optional(BusinessSchema),
    commonLivingArea: t.Optional(LivingAreaSchema),
    connectivity: t.Optional(ConnectivitySchema),
    families: t.Optional(FamiliesSchema),
    foodAndDrink: t.Optional(FoodAndDrinkSchema),
    guestUnits: t.Optional(
      t.Array(GuestUnitTypeSchema, {
        description: 'Individual GuestUnitTypes that are available in this Lodging.',
      }),
    ),
    healthAndSafety: t.Optional(HealthAndSafetySchema),
    housekeeping: t.Optional(HousekeepingSchema),
    metadata: t.Optional(LodgingMetadataSchema),
    name: t.Optional(
      t.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
      }),
    ),
    parking: t.Optional(ParkingSchema),
    pets: t.Optional(PetsSchema),
    policies: t.Optional(PoliciesSchema),
    pools: t.Optional(PoolsSchema),
    property: t.Optional(PropertySchema),
    services: t.Optional(ServicesSchema),
    someUnits: t.Optional(GuestUnitFeaturesSchema),
    transportation: t.Optional(TransportationSchema),
    wellness: t.Optional(WellnessSchema),
  },
  { description: 'Lodging of a location that provides accomodations.' },
)

export const GetGoogleUpdatedLodgingResponseSchema = t.Object(
  {
    diffMask: t.Optional(
      t.String({
        description:
          'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
      }),
    ),
    lodging: t.Optional(LodgingSchema),
  },
  { description: 'Response message for LodgingService.GetGoogleUpdatedLodging' },
)

export const GoogleLocationSchema = t.Object(
  {
    location: t.Optional(LocationSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
      }),
    ),
    requestAdminRightsUrl: t.Optional(
      t.String({
        description:
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
      }),
    ),
  },
  {
    description:
      'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  },
)

export const GoogleUpdatedLocationSchema = t.Object(
  {
    diffMask: t.Optional(t.String({ description: 'The fields that Google updated.' })),
    location: t.Optional(LocationSchema),
  },
  { description: 'Represents a location that was modified by Google.' },
)

export const InsuranceNetworkSchema = t.Object(
  {
    networkId: t.Optional(
      t.String({ description: 'Required. The id of this insurance network generated by Google.' }),
    ),
    networkNames: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      }),
    ),
    payerNames: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['NETWORK_STATE_UNSPECIFIED', 'ACCEPTED', 'PENDING_ADD', 'PENDING_DELETE', 'NOT_ACCEPTED'],
        {
          description: 'Output only. The state of this insurance network.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A single insurance network. Next id: 5' },
)

export const HealthProviderAttributesSchema = t.Object(
  {
    insuranceNetworks: t.Optional(
      t.Array(InsuranceNetworkSchema, {
        description: 'Optional. A list of insurance networks accpected by this location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
      }),
    ),
  },
  { description: 'The Health provider attributes linked with this location.' },
)

export const TargetLocationSchema = t.Object(
  {
    locationAddress: t.Optional(
      t.String({ description: 'The address of the location to which the user is invited.' }),
    ),
    locationName: t.Optional(
      t.String({ description: 'The name of the location to which the user is invited.' }),
    ),
  },
  { description: 'Represents a target location for a pending invitation.' },
)

export const InvitationSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The resource name for the invitation.' })),
    role: t.Optional(
      t.UnionEnum(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'], {
        description: 'The invited role on the account.',
        default: undefined,
      }),
    ),
    targetAccount: t.Optional(AccountSchema),
    targetLocation: t.Optional(TargetLocationSchema),
  },
  { description: 'Output only. Represents a pending invitation.' },
)

export const ListAccountAdminsResponseSchema = t.Object(
  { admins: t.Optional(t.Array(AdminSchema, { description: 'A collection of Admin instances.' })) },
  { description: 'Response message for AccessControl.ListAccountAdmins.' },
)

export const ListAccountsResponseSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(AccountSchema, {
        description:
          'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
      }),
    ),
  },
  { description: 'Response message for Accounts.ListAccounts.' },
)

export const ListAnswersResponseSchema = t.Object(
  {
    answers: t.Optional(t.Array(AnswerSchema, { description: 'The requested answers.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of answers posted for this question across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListAnswers' },
)

export const ListAttributeMetadataResponseSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(AttributeMetadataSchema, {
        description: 'A collection of attribute metadata for the available attributes.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
  },
  { description: 'Response message for Locations.ListAttributeMetadata.' },
)

export const ListBusinessCategoriesResponseSchema = t.Object({
  categories: t.Optional(
    t.Array(CategorySchema, {
      description:
        "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
    }),
  ),
  totalCategoryCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of categories for the request parameters.',
    }),
  ),
})

export const MediaItemDataRefSchema = t.Object(
  {
    resourceName: t.Optional(
      t.String({
        description:
          'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
      }),
    ),
  },
  {
    description:
      'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
  },
)

export const MediaInsightsSchema = t.Object(
  {
    viewCount: t.Optional(
      t.String({ description: 'Output only. The number of times the media item has been viewed.' }),
    ),
  },
  { description: 'Insights and statistics for the media item.' },
)

export const LocationAssociationSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(
        [
          'CATEGORY_UNSPECIFIED',
          'COVER',
          'PROFILE',
          'LOGO',
          'EXTERIOR',
          'INTERIOR',
          'PRODUCT',
          'AT_WORK',
          'FOOD_AND_DRINK',
          'MENU',
          'COMMON_AREA',
          'ROOMS',
          'TEAMS',
          'ADDITIONAL',
        ],
        { description: 'The category that this location photo belongs to.', default: undefined },
      ),
    ),
    priceListItemId: t.Optional(
      t.String({
        description: 'The ID of a price list item that this location photo is associated with.',
      }),
    ),
  },
  { description: 'How the media item is associated with its location.' },
)

export const MediaItemSchema = t.Object(
  {
    attribution: t.Optional(AttributionSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. Creation time of this media item.' }),
    ),
    dataRef: t.Optional(MediaItemDataRefSchema),
    description: t.Optional(
      t.String({
        description:
          'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
      }),
    ),
    dimensions: t.Optional(DimensionsSchema),
    googleUrl: t.Optional(
      t.String({
        description:
          'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
      }),
    ),
    insights: t.Optional(MediaInsightsSchema),
    locationAssociation: t.Optional(LocationAssociationSchema),
    mediaFormat: t.Optional(
      t.UnionEnum(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO'], {
        description:
          'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
      }),
    ),
    sourceUrl: t.Optional(
      t.String({
        description:
          'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
      }),
    ),
    thumbnailUrl: t.Optional(
      t.String({
        description:
          'Output only. Where provided, the URL of a thumbnail image for this media item.',
      }),
    ),
  },
  { description: 'A single media item.' },
)

export const ListCustomerMediaItemsResponseSchema = t.Object(
  {
    mediaItems: t.Optional(
      t.Array(MediaItemSchema, { description: 'The returned list of media items.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
      }),
    ),
    totalMediaItemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
      }),
    ),
  },
  { description: 'Response message for Media.ListCustomerMediaItems.' },
)

export const ListInsuranceNetworksResponseSchema = t.Object(
  {
    networks: t.Optional(
      t.Array(InsuranceNetworkSchema, {
        description: 'A list of insurance networks that are supported by Google.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
      }),
    ),
  },
  { description: 'Response message for InsuranceNetworkService.ListInsuranceNetworks' },
)

export const ListInvitationsResponseSchema = t.Object(
  {
    invitations: t.Optional(
      t.Array(InvitationSchema, {
        description:
          'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
      }),
    ),
  },
  { description: 'Response message for AccessControl.ListInvitations.' },
)

export const TimeIntervalSchema = t.Object(
  {
    endDate: t.Optional(DateSchema),
    endTime: t.Optional(TimeOfDaySchema),
    startDate: t.Optional(DateSchema),
    startTime: t.Optional(TimeOfDaySchema),
  },
  { description: 'An interval of time, inclusive. It must contain all fields to be valid.' },
)

export const LocalPostEventSchema = t.Object(
  {
    schedule: t.Optional(TimeIntervalSchema),
    title: t.Optional(t.String({ description: 'Name of the event.' })),
  },
  { description: 'All the information pertaining to an event featured in a local post.' },
)

export const LocalPostOfferSchema = t.Object(
  {
    couponCode: t.Optional(
      t.String({ description: 'Optional. Offer code that is usable in store or online.' }),
    ),
    redeemOnlineUrl: t.Optional(
      t.String({ description: 'Optional. Online link to redeem offer.' }),
    ),
    termsConditions: t.Optional(t.String({ description: 'Optional. Offer terms and conditions.' })),
  },
  { description: 'Specific fields for offer posts.' },
)

export const LocalPostSchema = t.Object(
  {
    alertType: t.Optional(
      t.UnionEnum(['ALERT_TYPE_UNSPECIFIED', 'COVID_19'], {
        description:
          'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
        default: undefined,
      }),
    ),
    callToAction: t.Optional(CallToActionSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. Time of the creation of the post.' }),
    ),
    event: t.Optional(LocalPostEventSchema),
    languageCode: t.Optional(t.String({ description: 'The language of the local post.' })),
    media: t.Optional(
      t.Array(MediaItemSchema, {
        description:
          'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
      }),
    ),
    offer: t.Optional(LocalPostOfferSchema),
    searchUrl: t.Optional(
      t.String({
        description:
          'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING'], {
        description:
          'Output only. The state of the post, indicating what part of its lifecycle it is in.',
        default: undefined,
      }),
    ),
    summary: t.Optional(t.String({ description: 'Description/body of the local post.' })),
    topicType: t.Optional(
      t.UnionEnum(['LOCAL_POST_TOPIC_TYPE_UNSPECIFIED', 'STANDARD', 'EVENT', 'OFFER', 'ALERT'], {
        description: 'Required. The topic type of the post: standard, event, offer, or alert.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Output only. Time of the last modification of the post made by the user.',
      }),
    ),
  },
  {
    description:
      'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
  },
)

export const ListLocalPostsResponseSchema = t.Object(
  {
    localPosts: t.Optional(
      t.Array(LocalPostSchema, { description: 'The returned list of local posts.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
      }),
    ),
  },
  { description: 'Response message for ListLocalPosts' },
)

export const ListLocationAdminsResponseSchema = t.Object(
  { admins: t.Optional(t.Array(AdminSchema, { description: 'A collection of Admin instances.' })) },
  { description: 'Response message for AccessControl.ListLocationAdmins.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(t.Array(LocationSchema, { description: 'The locations.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The approximate number of Locations in the list irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response message for Locations.ListLocations.' },
)

export const ListMediaItemsResponseSchema = t.Object(
  {
    mediaItems: t.Optional(
      t.Array(MediaItemSchema, { description: 'The returned list of media items.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
      }),
    ),
    totalMediaItemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of media items for this location, irrespective of pagination.',
      }),
    ),
  },
  { description: 'Response message for Media.ListMediaItems.' },
)

export const QuestionSchema = t.Object(
  {
    author: t.Optional(AuthorSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The timestamp for when the question was written.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      }),
    ),
    topAnswers: t.Optional(
      t.Array(AnswerSchema, {
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
      }),
    ),
    totalAnswerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The total number of answers posted for this question.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Output only. The timestamp for when the question was last modified.',
      }),
    ),
    upvoteCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of upvotes for the question.',
      }),
    ),
  },
  { description: 'Represents a single question and some of its answers.' },
)

export const ListQuestionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      }),
    ),
    questions: t.Optional(t.Array(QuestionSchema, { description: 'The requested questions,' })),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of questions posted for this location across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListQuestions' },
)

export const ListRecommendedGoogleLocationsResponseSchema = t.Object(
  {
    googleLocations: t.Optional(
      t.Array(GoogleLocationSchema, {
        description:
          'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
      }),
    ),
  },
  {
    description:
      'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
  },
)

export const ListReviewsResponseSchema = t.Object(
  {
    averageRating: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
      }),
    ),
    reviews: t.Optional(t.Array(ReviewSchema, { description: 'The reviews.' })),
    totalReviewCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of reviews for this location.',
      }),
    ),
  },
  { description: 'Response message for Reviews.ListReviews.' },
)

export const ListVerificationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
    verifications: t.Optional(
      t.Array(VerificationSchema, { description: 'List of the verifications.' }),
    ),
  },
  { description: 'Response message for Verifications.ListVerifications.' },
)

export const MetricValueSchema = t.Object(
  {
    dimensionalValues: t.Optional(
      t.Array(DimensionalMetricValueSchema, { description: 'Dimensional values for this metric.' }),
    ),
    metric: t.Optional(
      t.UnionEnum(
        [
          'METRIC_UNSPECIFIED',
          'ALL',
          'QUERIES_DIRECT',
          'QUERIES_INDIRECT',
          'QUERIES_CHAIN',
          'VIEWS_MAPS',
          'VIEWS_SEARCH',
          'ACTIONS_WEBSITE',
          'ACTIONS_PHONE',
          'ACTIONS_DRIVING_DIRECTIONS',
          'PHOTOS_VIEWS_MERCHANT',
          'PHOTOS_VIEWS_CUSTOMERS',
          'PHOTOS_COUNT_MERCHANT',
          'PHOTOS_COUNT_CUSTOMERS',
          'LOCAL_POST_VIEWS_SEARCH',
          'LOCAL_POST_ACTIONS_CALL_TO_ACTION',
        ],
        { description: 'The metric for which the value applies.', default: undefined },
      ),
    ),
    totalValue: t.Optional(DimensionalMetricValueSchema),
  },
  { description: 'A value for a single Metric from a starting time.' },
)

export const LocalPostMetricsSchema = t.Object(
  {
    localPostName: t.Optional(t.String()),
    metricValues: t.Optional(
      t.Array(MetricValueSchema, { description: 'A list of values for the requested metrics.' }),
    ),
  },
  { description: 'All the metrics requested for a Local Post.' },
)

export const RegionCountSchema = t.Object(
  {
    count: t.Optional(
      t.String({ description: 'Number of driving-direction requests from this region.' }),
    ),
    label: t.Optional(t.String({ description: 'Human-readable label for the region.' })),
    latlng: t.Optional(LatLngSchema),
  },
  { description: 'A region with its associated request count.' },
)

export const TopDirectionSourcesSchema = t.Object(
  {
    dayCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of days data is aggregated over.',
      }),
    ),
    regionCounts: t.Optional(
      t.Array(RegionCountSchema, { description: 'Regions sorted in descending order by count.' }),
    ),
  },
  { description: 'Top regions where driving-direction requests originated from.' },
)

export const LocationDrivingDirectionMetricsSchema = t.Object(
  {
    locationName: t.Optional(
      t.String({ description: 'The location resource name this metric value belongs to.' }),
    ),
    timeZone: t.Optional(
      t.String({
        description: "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
      }),
    ),
    topDirectionSources: t.Optional(
      t.Array(TopDirectionSourcesSchema, {
        description:
          'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
      }),
    ),
  },
  {
    description:
      'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
  },
)

export const LocationMetricsSchema = t.Object(
  {
    locationName: t.Optional(
      t.String({ description: 'The location resource name these values belong to.' }),
    ),
    metricValues: t.Optional(
      t.Array(MetricValueSchema, { description: 'A list of values for the requested metrics.' }),
    ),
    timeZone: t.Optional(t.String({ description: 'IANA timezone for the location.' })),
  },
  {
    description:
      'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
  },
)

export const NotificationsSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Output only. The notifications resource name.' })),
    notificationTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'NOTIFICATION_TYPE_UNSPECIFIED',
            'GOOGLE_UPDATE',
            'NEW_REVIEW',
            'UPDATED_REVIEW',
            'NEW_CUSTOMER_MEDIA',
            'NEW_QUESTION',
            'UPDATED_QUESTION',
            'NEW_ANSWER',
            'UPDATED_ANSWER',
            'UPDATED_LOCATION_STATE',
          ],
          { default: undefined },
        ),
        {
          description:
            'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
        },
      ),
    ),
    topicName: t.Optional(
      t.String({
        description:
          'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
      }),
    ),
  },
  {
    description:
      'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
  },
)

export const PhoneInputSchema = t.Object(
  {
    phoneNumber: t.Optional(
      t.String({
        description:
          'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      }),
    ),
  },
  { description: 'Input for PHONE_CALL/SMS verification.' },
)

export const ReportGoogleLocationRequestSchema = t.Object(
  {
    locationGroupName: t.Optional(
      t.String({
        description:
          'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
      }),
    ),
    reportReasonBadLocation: t.Optional(
      t.UnionEnum(
        [
          'BAD_LOCATION_REASON_UNSPECIFIED',
          'NOT_A_LOCATION',
          'PERMANENTLY_CLOSED',
          'DOES_NOT_EXIST',
          'SPAM',
          'NOT_A_BUSINESS',
          'MOVED',
          'DUPLICATE',
        ],
        {
          description:
            'The reason for which the user is reporting this location when the issue is with the location itself.',
          default: undefined,
        },
      ),
    ),
    reportReasonBadRecommendation: t.Optional(
      t.UnionEnum(
        [
          'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
          'NOT_A_STORE_FRONT',
          'NOT_PART_OF_SUGGESTED_CHAIN',
          'IRRELEVANT',
        ],
        {
          description:
            'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
          default: undefined,
        },
      ),
    ),
    reportReasonElaboration: t.Optional(
      t.String({
        description:
          'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
      }),
    ),
    reportReasonLanguageCode: t.Optional(
      t.String({
        description: 'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
      }),
    ),
  },
  { description: 'Request message for reporting a GoogleLocation.' },
)

export const ReportLocalPostInsightsRequestSchema = t.Object(
  {
    basicRequest: t.Optional(BasicMetricsRequestSchema),
    localPostNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
      }),
    ),
  },
  { description: 'Request message for Insights.ReportLocalPostInsights' },
)

export const ReportLocalPostInsightsResponseSchema = t.Object(
  {
    localPostMetrics: t.Optional(
      t.Array(LocalPostMetricsSchema, {
        description: 'One entry per requested post corresponding to this location.',
      }),
    ),
    name: t.Optional(t.String()),
    timeZone: t.Optional(
      t.String({
        description: "Time zone (IANA timezone IDs, eg, 'Europe/London') of the location.",
      }),
    ),
  },
  { description: 'Response message for Insights.ReportLocalPostInsights' },
)

export const ReportLocationInsightsRequestSchema = t.Object(
  {
    basicRequest: t.Optional(BasicMetricsRequestSchema),
    drivingDirectionsRequest: t.Optional(DrivingDirectionMetricsRequestSchema),
    locationNames: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of locations to fetch insights for, specified by their names.',
      }),
    ),
  },
  { description: 'Request message for Insights.ReportLocationInsights.' },
)

export const ReportLocationInsightsResponseSchema = t.Object(
  {
    locationDrivingDirectionMetrics: t.Optional(
      t.Array(LocationDrivingDirectionMetricsSchema, {
        description: 'A collection of values for driving direction-related metrics.',
      }),
    ),
    locationMetrics: t.Optional(
      t.Array(LocationMetricsSchema, { description: 'A collection of metric values by location.' }),
    ),
  },
  { description: 'Response message for `Insights.ReportLocationInsights`.' },
)

export const SearchChainsResponseSchema = t.Object(
  {
    chains: t.Optional(
      t.Array(ChainSchema, {
        description:
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
      }),
    ),
  },
  { description: 'Response message for Locations.SearchChains.' },
)

export const SearchGoogleLocationsRequestSchema = t.Object(
  {
    location: t.Optional(LocationSchema),
    query: t.Optional(
      t.String({
        description:
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      }),
    ),
    resultCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
  },
  { description: 'Request message for GoogleLocations.SearchGoogleLocations.' },
)

export const SearchGoogleLocationsResponseSchema = t.Object(
  {
    googleLocations: t.Optional(
      t.Array(GoogleLocationSchema, {
        description:
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
      }),
    ),
  },
  { description: 'Response message for GoogleLocations.SearchGoogleLocations.' },
)

export const StructuredServiceItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of structured service item. The character limit is 300.',
      }),
    ),
    serviceTypeId: t.Optional(
      t.String({
        description:
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
      }),
    ),
  },
  {
    description:
      'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  },
)

export const ServiceItemSchema = t.Object(
  {
    freeFormServiceItem: t.Optional(FreeFormServiceItemSchema),
    isOffered: t.Optional(
      t.Boolean({
        description:
          'Optional. This field decides whether or not the input service is offered by the merchant.',
      }),
    ),
    price: t.Optional(MoneySchema),
    structuredServiceItem: t.Optional(StructuredServiceItemSchema),
  },
  {
    description:
      'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  },
)

export const ServiceListSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
      }),
    ),
    serviceItems: t.Optional(
      t.Array(ServiceItemSchema, {
        description:
          'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
      }),
    ),
  },
  { description: 'A service list containing one or more service items.' },
)

export const StartUploadMediaItemDataRequestSchema = t.Object(
  {},
  { description: 'Request message for Media.StartUploadMediaItemData.' },
)

export const TransferLocationRequestSchema = t.Object(
  {
    toAccount: t.Optional(
      t.String({
        description:
          'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
      }),
    ),
  },
  { description: 'Request message for Locations.TransferLocation.' },
)

export const UpsertAnswerRequestSchema = t.Object(
  { answer: t.Optional(AnswerSchema) },
  { description: 'Request message for QuestionsAndAnswers.UpsertAnswer' },
)

export const VerifyLocationRequestSchema = t.Object(
  {
    addressInput: t.Optional(AddressInputSchema),
    context: t.Optional(ServiceBusinessContextSchema),
    emailInput: t.Optional(EmailInputSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process.',
      }),
    ),
    method: t.Optional(
      t.UnionEnum(
        ['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'],
        { description: 'Verification method.', default: undefined },
      ),
    ),
    phoneInput: t.Optional(PhoneInputSchema),
  },
  { description: 'Request message for Verifications.VerifyLocation.' },
)

export const VerifyLocationResponseSchema = t.Object(
  { verification: t.Optional(VerificationSchema) },
  { description: 'Response message for Verifications.VerifyLocation.' },
)
