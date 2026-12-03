import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceptInvitationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for AccessControl.AcceptInvitation.',
})

export type AcceptInvitationRequest = Schema.Schema.Type<typeof AcceptInvitationRequestSchema>

export const AccessibilitySchema = Schema.Struct({
  mobilityAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
    }),
  ),
  mobilityAccessibleElevator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
    }),
  ),
  mobilityAccessibleElevatorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible elevator exception.' }),
  ),
  mobilityAccessibleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible exception.' }),
  ),
  mobilityAccessibleParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
    }),
  ),
  mobilityAccessibleParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible parking exception.' }),
  ),
  mobilityAccessiblePool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
    }),
  ),
  mobilityAccessiblePoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility accessible pool exception.' }),
  ),
}).annotate({
  description:
    'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
})

export type Accessibility = Schema.Schema.Type<typeof AccessibilitySchema>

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
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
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
}).annotate({
  description:
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
})

export type PostalAddress = Schema.Schema.Type<typeof PostalAddressSchema>

export const OrganizationInfoSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The contact number for the organization.' }),
  ),
  postalAddress: Schema.optionalKey(
    PostalAddressSchema.annotate({ description: 'The postal address for the account.' }),
  ),
  registeredDomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The registered domain for the account.' }),
  ),
}).annotate({ description: 'Additional Info stored for an organization.' })

export type OrganizationInfo = Schema.Schema.Type<typeof OrganizationInfoSchema>

export const AccountStateSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_STATUS_UNSPECIFIED',
      'VERIFIED',
      'UNVERIFIED',
      'VERIFICATION_REQUESTED',
    ]).annotate({
      description:
        'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
    }),
  ),
}).annotate({
  description:
    'Indicates status of the account, such as whether the account has been verified by Google.',
})

export type AccountState = Schema.Schema.Type<typeof AccountStateSchema>

export const AccountSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account reference number if provisioned.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name, in the format `accounts/{account_id}`.',
    }),
  ),
  organizationInfo: Schema.optionalKey(
    OrganizationInfoSchema.annotate({
      description:
        'Additional info for an organization. This is populated only for an organization account.',
    }),
  ),
  permissionLevel: Schema.optionalKey(
    Schema.Literals(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']).annotate({
      description: 'Output only. Specifies the PermissionLevel the caller has for this account.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_ROLE_UNSPECIFIED',
      'OWNER',
      'CO_OWNER',
      'MANAGER',
      'COMMUNITY_MANAGER',
    ]).annotate({
      description: 'Output only. Specifies the AccountRole the caller has for this account.',
    }),
  ),
  state: Schema.optionalKey(
    AccountStateSchema.annotate({
      description: 'Output only. Indicates the AccountState of this account.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_TYPE_UNSPECIFIED',
      'PERSONAL',
      'LOCATION_GROUP',
      'USER_GROUP',
      'ORGANIZATION',
    ]).annotate({ description: 'Output only. Specifies the AccountType of this account.' }),
  ),
}).annotate({
  description:
    "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ActivitiesSchema = Schema.Struct({
  beachAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
    }),
  ),
  beachAccessException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach access exception.' }),
  ),
  beachFront: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
    }),
  ),
  beachFrontException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach front exception.' }),
  ),
  bicycleRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
    }),
  ),
  bicycleRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bicycle rental exception.' }),
  ),
  boutiqueStores: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
    }),
  ),
  boutiqueStoresException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Boutique stores exception.' }),
  ),
  casino: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
    }),
  ),
  casinoException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Casino exception.' }),
  ),
  freeBicycleRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
    }),
  ),
  freeBicycleRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free bicycle rental exception.' }),
  ),
  freeWatercraftRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
    }),
  ),
  freeWatercraftRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free Watercraft rental exception.' }),
  ),
  gameRoom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
    }),
  ),
  gameRoomException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Game room exception.' }),
  ),
  golf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
    }),
  ),
  golfException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Golf exception.' }),
  ),
  horsebackRiding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
    }),
  ),
  horsebackRidingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Horseback riding exception.' }),
  ),
  nightclub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
    }),
  ),
  nightclubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Nightclub exception.' }),
  ),
  privateBeach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
    }),
  ),
  privateBeachException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private beach exception.' }),
  ),
  scuba: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
    }),
  ),
  scubaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Scuba exception.' }),
  ),
  snorkeling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
    }),
  ),
  snorkelingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Snorkeling exception.' }),
  ),
  tennis: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
    }),
  ),
  tennisException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tennis exception.' }),
  ),
  waterSkiing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
    }),
  ),
  waterSkiingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water skiing exception.' }),
  ),
  watercraftRental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
    }),
  ),
  watercraftRentalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Watercraft rental exception.' }),
  ),
}).annotate({ description: 'Amenities and features related to leisure and play.' })

export type Activities = Schema.Schema.Type<typeof ActivitiesSchema>

export const AdWordsLocationExtensionsSchema = Schema.Struct({
  adPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
    }),
  ),
}).annotate({ description: 'Additional information that is surfaced in AdWords.' })

export type AdWordsLocationExtensions = Schema.Schema.Type<typeof AdWordsLocationExtensionsSchema>

export const AddressInputSchema = Schema.Struct({
  mailerContactName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact name the mail should be sent to.' }),
  ),
}).annotate({ description: 'Input for ADDRESS verification.' })

export type AddressInput = Schema.Schema.Type<typeof AddressInputSchema>

export const AddressVerificationDataSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({ description: 'Address that a postcard can be sent to.' }),
  ),
  businessName: Schema.optionalKey(
    Schema.String.annotate({ description: "Merchant's business name." }),
  ),
}).annotate({ description: 'Display data for verifications through postcard.' })

export type AddressVerificationData = Schema.Schema.Type<typeof AddressVerificationDataSchema>

export const AdminSchema = Schema.Struct({
  adminName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
    }),
  ),
  pendingInvitation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ADMIN_ROLE_UNSPECIFIED',
      'OWNER',
      'CO_OWNER',
      'MANAGER',
      'COMMUNITY_MANAGER',
    ]).annotate({
      description:
        'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
    }),
  ),
}).annotate({ description: 'An administrator of an Account or a Location.' })

export type Admin = Schema.Schema.Type<typeof AdminSchema>

export const AuthorSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the user' }),
  ),
  profilePhotoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The profile photo URL of the user.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'AUTHOR_TYPE_UNSPECIFIED',
      'REGULAR_USER',
      'LOCAL_GUIDE',
      'MERCHANT',
    ]).annotate({ description: 'The type of user the author is.' }),
  ),
}).annotate({ description: 'Represents the author of a question or answer' })

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const AnswerSchema = Schema.Struct({
  author: Schema.optionalKey(
    AuthorSchema.annotate({ description: 'Output only. The author of the answer.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the answer was written.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the answer was last modified.',
    }),
  ),
  upvoteCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of upvotes for the answer.',
    }),
  ),
}).annotate({ description: 'Represents an answer to a question' })

export type Answer = Schema.Schema.Type<typeof AnswerSchema>

export const AssociateLocationRequestSchema = Schema.Struct({
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The association to establish. If not set, it indicates no match.',
    }),
  ),
}).annotate({ description: 'Request message for Locations.AssociateLocationRequest.' })

export type AssociateLocationRequest = Schema.Schema.Type<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = Schema.Struct({
  setValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Enum values that are set.' }),
  ),
  unsetValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Enum values that are unset.' }),
  ),
}).annotate({
  description:
    'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
})

export type RepeatedEnumAttributeValue = Schema.Schema.Type<typeof RepeatedEnumAttributeValueSchema>

export const UrlAttributeValueSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL.' })),
}).annotate({ description: 'Values for an attribute with a `value_type` of URL.' })

export type UrlAttributeValue = Schema.Schema.Type<typeof UrlAttributeValueSchema>

export const AttributeSchema = Schema.Struct({
  attributeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the attribute. Attribute IDs are provided by Google.',
    }),
  ),
  repeatedEnumValue: Schema.optionalKey(
    RepeatedEnumAttributeValueSchema.annotate({
      description:
        'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
    }),
  ),
  urlValues: Schema.optionalKey(
    Schema.Array(UrlAttributeValueSchema).annotate({
      description:
        'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
      'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED',
      'BOOL',
      'ENUM',
      'URL',
      'REPEATED_ENUM',
    ]).annotate({
      description:
        'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
    }),
  ),
}).annotate({
  description:
    'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const AttributeValueMetadataSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
    }),
  ),
  value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The attribute value.' })),
}).annotate({ description: 'Metadata for supported attribute values.' })

export type AttributeValueMetadata = Schema.Schema.Type<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = Schema.Struct({
  attributeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the attribute.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized display name for the attribute, if available; otherwise, the English display name.',
    }),
  ),
  groupDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
    }),
  ),
  isDeprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
    }),
  ),
  isRepeatable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the attribute supports multiple values. If false, only a single value should be provided.',
    }),
  ),
  valueMetadata: Schema.optionalKey(
    Schema.Array(AttributeValueMetadataSchema).annotate({
      description:
        'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
      'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED',
      'BOOL',
      'ENUM',
      'URL',
      'REPEATED_ENUM',
    ]).annotate({
      description:
        'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
    }),
  ),
}).annotate({
  description:
    'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
})

export type AttributeMetadata = Schema.Schema.Type<typeof AttributeMetadataSchema>

export const AttributionSchema = Schema.Struct({
  profileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user name to attribute the media item to.' }),
  ),
  profilePhotoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the attributed user's profile photo thumbnail.",
    }),
  ),
  profileUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the attributed user's Google Maps profile page.",
    }),
  ),
  takedownUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
    }),
  ),
}).annotate({
  description:
    "Attribution information for customer media items, such as the contributor's name and profile picture.",
})

export type Attribution = Schema.Schema.Type<typeof AttributionSchema>

export const MetricRequestSchema = Schema.Struct({
  metric: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The requested metric.' }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'METRIC_OPTION_UNSPECIFIED',
        'AGGREGATED_TOTAL',
        'AGGREGATED_DAILY',
        'BREAKDOWN_DAY_OF_WEEK',
        'BREAKDOWN_HOUR_OF_DAY',
      ]),
    ).annotate({ description: 'How the values should appear when returned.' }),
  ),
}).annotate({
  description:
    'A request to return values for one metric and the options for how those values should be returned.',
})

export type MetricRequest = Schema.Schema.Type<typeof MetricRequestSchema>

export const TimeRangeSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Epoch timestamp for the end of the range (exclusive).',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Epoch timestamp for the start of the range (inclusive).',
    }),
  ),
}).annotate({
  description:
    'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
})

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const BasicMetricsRequestSchema = Schema.Struct({
  metricRequests: Schema.optionalKey(
    Schema.Array(MetricRequestSchema).annotate({
      description:
        'A collection of metrics to return values for including the options for how the data should be returned.',
    }),
  ),
  timeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({
      description:
        'The range to gather metrics for. The maximum range is 18 months from the request date. In some cases, the data may still be missing for days close to the request date. Missing data will be specified in the `metricValues` in the response.',
    }),
  ),
}).annotate({ description: 'A request for basic metric insights.' })

export type BasicMetricsRequest = Schema.Schema.Type<typeof BasicMetricsRequestSchema>

export const MoreHoursTypeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable English display name for the hours type.',
      readOnly: true,
    }),
  ),
  hoursTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A stable ID provided by Google for this hours type.',
      readOnly: true,
    }),
  ),
  localizedDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable localized display name for the hours type.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'More hours types that a business can offers, in addition to its regular hours.',
})

export type MoreHoursType = Schema.Schema.Type<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The human-readable display name for the service type.',
      readOnly: true,
    }),
  ),
  serviceTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A stable ID (provided by Google) for this service type.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A message describing a service type that the business offers.' })

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const CategorySchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
    }),
  ),
  moreHoursTypes: Schema.optionalKey(
    Schema.Array(MoreHoursTypeSchema).annotate({
      description: 'Output only. More hours types that are available for this business category.',
      readOnly: true,
    }),
  ),
  serviceTypes: Schema.optionalKey(
    Schema.Array(ServiceTypeSchema).annotate({
      description:
        '@OutputOnly. A list of all the service types that are available for this business category.',
    }),
  ),
}).annotate({
  description:
    'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const BatchGetBusinessCategoriesResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description:
        'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
    }),
  ),
}).annotate({ description: 'Response message for BusinessCategories.BatchGetBusinessCategories.' })

export type BatchGetBusinessCategoriesResponse = Schema.Schema.Type<
  typeof BatchGetBusinessCategoriesResponseSchema
>

export const BatchGetLocationsRequestSchema = Schema.Struct({
  locationNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of locations to fetch, specified by their names.',
    }),
  ),
}).annotate({ description: 'Request message for Locations.BatchGetLocations.' })

export type BatchGetLocationsRequest = Schema.Schema.Type<typeof BatchGetLocationsRequestSchema>

export const LatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
}).annotate({
  description:
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
})

export type LatLng = Schema.Schema.Type<typeof LatLngSchema>

export const LocationKeySchema = Schema.Struct({
  explicitNoPlaceId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
    }),
  ),
  plusPageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
    }),
  ),
}).annotate({ description: 'Alternate/surrogate key references for a location.' })

export type LocationKey = Schema.Schema.Type<typeof LocationKeySchema>

export const LocationStateSchema = Schema.Struct({
  canDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the location can be deleted using the Google My Business API.',
    }),
  ),
  canHaveFoodMenus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing is eligible for food menu.',
      readOnly: true,
    }),
  ),
  canModifyServiceList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the listing can modify a ServiceList.',
      readOnly: true,
    }),
  ),
  canOperateHealthData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can operate on Health data.',
      readOnly: true,
    }),
  ),
  canOperateLodgingData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can operate on Lodging data.',
      readOnly: true,
    }),
  ),
  canUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location can be updated.',
    }),
  ),
  hasPendingEdits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
    }),
  ),
  hasPendingVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location has pending verification requests.',
    }),
  ),
  isDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location is disabled.',
    }),
  ),
  isDisconnected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
    }),
  ),
  isDuplicate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the location is a duplicate of another location.',
    }),
  ),
  isGoogleUpdated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the place ID associated with this location has updates.',
    }),
  ),
  isLocalPostApiDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
    }),
  ),
  isPendingReview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the review of the location is pending.',
    }),
  ),
  isPublished: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location is published.',
    }),
  ),
  isSuspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
    }),
  ),
  isVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location is verified.',
    }),
  ),
  needsReverification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the location requires reverification.',
    }),
  ),
}).annotate({
  description:
    'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
})

export type LocationState = Schema.Schema.Type<typeof LocationStateSchema>

export const DuplicateSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Literals(['ACCESS_UNSPECIFIED', 'ACCESS_UNKNOWN', 'ALLOWED', 'INSUFFICIENT']).annotate({
      description: 'Indicates whether the user has access to the location it duplicates.',
    }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The place ID of the location that this duplicates.' }),
  ),
}).annotate({ description: 'Information about the location that this location duplicates.' })

export type Duplicate = Schema.Schema.Type<typeof DuplicateSchema>

export const MetadataSchema = Schema.Struct({
  duplicate: Schema.optionalKey(
    DuplicateSchema.annotate({
      description:
        'Information about the location that this location duplicates. Only present when `location_state.is_duplicate` is true. Deprecated: We are no longer supporting detailed information for duplicates.',
    }),
  ),
  mapsUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the location on Maps.' }),
  ),
  newReviewUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the page on Google Search where a customer can leave a review for the location.',
    }),
  ),
}).annotate({ description: 'Additional non-user-editable information about the location.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const TimePeriodSchema = Schema.Struct({
  closeDay: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Indicates the day of the week this period ends on.' }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
    }),
  ),
  openDay: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Indicates the day of the week this period starts on.' }),
  ),
  openTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
    }),
  ),
}).annotate({
  description:
    'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
})

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const MoreHoursSchema = Schema.Struct({
  hoursTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
    }),
  ),
  periods: Schema.optionalKey(
    Schema.Array(TimePeriodSchema).annotate({
      description:
        'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
    }),
  ),
}).annotate({
  description: 'The time periods during which a location is open for certain types of business.',
})

export type MoreHours = Schema.Schema.Type<typeof MoreHoursSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const OpenInfoSchema = Schema.Struct({
  canReopen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether this business is eligible for re-open.',
    }),
  ),
  openingDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'OPEN_FOR_BUSINESS_UNSPECIFIED',
      'OPEN',
      'CLOSED_PERMANENTLY',
      'CLOSED_TEMPORARILY',
    ]).annotate({
      description:
        'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
    }),
  ),
}).annotate({ description: 'Information related to the opening state of the business.' })

export type OpenInfo = Schema.Schema.Type<typeof OpenInfoSchema>

export const LabelSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of the price list, section, or item.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Display name for the price list, section, or item.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
    }),
  ),
}).annotate({ description: 'Label to be used when displaying the price list, section, or item.' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const ItemSchema = Schema.Struct({
  itemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description:
        'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
    }),
  ),
  price: Schema.optionalKey(MoneySchema.annotate({ description: 'Optional. Price of the item.' })),
}).annotate({
  description:
    'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const SectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description: 'Items that are contained within this section of the price list.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description:
        'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
    }),
  ),
  sectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
    }),
  ),
  sectionType: Schema.optionalKey(
    Schema.Literals(['SECTION_TYPE_UNSPECIFIED', 'FOOD', 'SERVICES']).annotate({
      description: 'Optional. Type of the current price list section. Default value is FOOD.',
    }),
  ),
}).annotate({ description: 'A section of the price list containing one or more items.' })

export type Section = Schema.Schema.Type<typeof SectionSchema>

export const PriceListSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description: 'Required. Language-tagged labels for the price list.',
    }),
  ),
  priceListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
    }),
  ),
  sections: Schema.optionalKey(
    Schema.Array(SectionSchema).annotate({
      description:
        'Required. Sections for this price list. Each price list must contain at least one section.',
    }),
  ),
  sourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
    }),
  ),
}).annotate({
  description:
    'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
})

export type PriceList = Schema.Schema.Type<typeof PriceListSchema>

export const ProfileSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the location in your own voice, not editable by anyone else.',
    }),
  ),
}).annotate({ description: "All information pertaining to the location's profile." })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const BusinessHoursSchema = Schema.Struct({
  periods: Schema.optionalKey(
    Schema.Array(TimePeriodSchema).annotate({
      description:
        'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
    }),
  ),
}).annotate({
  description:
    'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
})

export type BusinessHours = Schema.Schema.Type<typeof BusinessHoursSchema>

export const RelationshipDataSchema = Schema.Struct({
  parentChain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the Chain that this location is member of. How to find Chain ID',
    }),
  ),
}).annotate({
  description: 'Information of all parent and children locations related to this one.',
})

export type RelationshipData = Schema.Schema.Type<typeof RelationshipDataSchema>

export const PlaceInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized name of the place. For example, `Scottsdale, AZ`.',
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
    }),
  ),
}).annotate({ description: "Defines an area that's represented by a place ID." })

export type PlaceInfo = Schema.Schema.Type<typeof PlaceInfoSchema>

export const PlacesSchema = Schema.Struct({
  placeInfos: Schema.optionalKey(
    Schema.Array(PlaceInfoSchema).annotate({
      description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
    }),
  ),
}).annotate({ description: 'Defines the union of areas represented by a set of places.' })

export type Places = Schema.Schema.Type<typeof PlacesSchema>

export const PointRadiusSchema = Schema.Struct({
  latlng: Schema.optionalKey(
    LatLngSchema.annotate({
      description:
        'The latitude/longitude that specifies the center of an area defined by the radius.',
    }),
  ),
  radiusKm: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The distance in kilometers of the area around the point.' }),
  ),
}).annotate({ description: 'A radius around a particular point (latitude/longitude).' })

export type PointRadius = Schema.Schema.Type<typeof PointRadiusSchema>

export const ServiceAreaBusinessSchema = Schema.Struct({
  businessType: Schema.optionalKey(
    Schema.Literals([
      'BUSINESS_TYPE_UNSPECIFIED',
      'CUSTOMER_LOCATION_ONLY',
      'CUSTOMER_AND_BUSINESS_LOCATION',
    ]).annotate({ description: 'Indicates the type of the service area business.' }),
  ),
  places: Schema.optionalKey(
    PlacesSchema.annotate({
      description: 'The area that this business serves defined through a set of places.',
    }),
  ),
  radius: Schema.optionalKey(
    PointRadiusSchema.annotate({
      description: 'Output only. The area that this business serves centered around a point.',
    }),
  ),
}).annotate({
  description:
    "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
})

export type ServiceAreaBusiness = Schema.Schema.Type<typeof ServiceAreaBusinessSchema>

export const SpecialHourPeriodSchema = Schema.Struct({
  closeTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
    }),
  ),
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
    }),
  ),
  isClosed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
    }),
  ),
  openTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The calendar date this special hour period starts on.' }),
  ),
}).annotate({
  description:
    "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
})

export type SpecialHourPeriod = Schema.Schema.Type<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = Schema.Struct({
  specialHourPeriods: Schema.optionalKey(
    Schema.Array(SpecialHourPeriodSchema).annotate({
      description: "A list of exceptions to the business's regular hours.",
    }),
  ),
}).annotate({
  description:
    "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
})

export type SpecialHours = Schema.Schema.Type<typeof SpecialHoursSchema>

export const LocationSchema = Schema.Struct({
  adWordsLocationExtensions: Schema.optionalKey(
    AdWordsLocationExtensionsSchema.annotate({
      description: 'Additional information that is surfaced in AdWords.',
    }),
  ),
  additionalCategories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description:
        "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
    }),
  ),
  additionalPhones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
    }),
  ),
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description:
        'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({ description: 'Attributes for this location.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language of the location. Set during creation and not updateable.',
    }),
  ),
  latlng: Schema.optionalKey(
    LatLngSchema.annotate({
      description:
        'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
    }),
  ),
  locationKey: Schema.optionalKey(
    LocationKeySchema.annotate({
      description:
        'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
    }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
    }),
  ),
  locationState: Schema.optionalKey(
    LocationStateSchema.annotate({
      description:
        'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'Output Only. Additional non-user-editable information.',
    }),
  ),
  moreHours: Schema.optionalKey(
    Schema.Array(MoreHoursSchema).annotate({
      description: "More hours for a business's different departments or specific customers.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
    }),
  ),
  openInfo: Schema.optionalKey(
    OpenInfoSchema.annotate({
      description: 'A flag that indicates whether the location is currently open for business.',
    }),
  ),
  priceLists: Schema.optionalKey(
    Schema.Array(PriceListSchema).annotate({
      description: 'Price list information for this location.',
    }),
  ),
  primaryCategory: Schema.optionalKey(
    CategorySchema.annotate({
      description: 'Category that best describes the core business this location engages in.',
    }),
  ),
  primaryPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
    }),
  ),
  profile: Schema.optionalKey(
    ProfileSchema.annotate({
      description:
        'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
    }),
  ),
  regularHours: Schema.optionalKey(
    BusinessHoursSchema.annotate({ description: 'Operating hours for the business.' }),
  ),
  relationshipData: Schema.optionalKey(
    RelationshipDataSchema.annotate({
      description: 'All locations and chain related to this one.',
    }),
  ),
  serviceArea: Schema.optionalKey(
    ServiceAreaBusinessSchema.annotate({
      description:
        "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
    }),
  ),
  specialHours: Schema.optionalKey(
    SpecialHoursSchema.annotate({
      description:
        'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
    }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
    }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
    }),
  ),
}).annotate({
  description:
    'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const BatchGetLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({ description: 'A collection of locations.' }),
  ),
}).annotate({ description: 'Response message for Locations.BatchGetLocations.' })

export type BatchGetLocationsResponse = Schema.Schema.Type<typeof BatchGetLocationsResponseSchema>

export const BatchGetReviewsRequestSchema = Schema.Struct({
  ignoreRatingOnlyReviews: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to ignore rating-only reviews.' }),
  ),
  locationNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of locations to fetch reviews for, specified by their names.',
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many reviews to fetch per page. The default value is 200.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'If specified, it fetches the next page of reviews.' }),
  ),
}).annotate({ description: 'Request message for Reviews.BatchGetReviews.' })

export type BatchGetReviewsRequest = Schema.Schema.Type<typeof BatchGetReviewsRequestSchema>

export const ReviewReplySchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the reply was last modified.',
    }),
  ),
}).annotate({ description: "Represents the location owner/manager's reply to a review." })

export type ReviewReply = Schema.Schema.Type<typeof ReviewReplySchema>

export const ReviewerSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
    }),
  ),
  isAnonymous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the reviewer has opted to remain anonymous.',
    }),
  ),
  profilePhotoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
    }),
  ),
}).annotate({ description: 'Represents the author of the review.' })

export type Reviewer = Schema.Schema.Type<typeof ReviewerSchema>

export const ReviewSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the review as plain text with markups.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp for when the review was written.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
    }),
  ),
  reviewId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The encrypted unique identifier.' }),
  ),
  reviewReply: Schema.optionalKey(
    ReviewReplySchema.annotate({
      description: "The owner/manager of this location's reply to this review.",
    }),
  ),
  reviewer: Schema.optionalKey(
    ReviewerSchema.annotate({ description: 'The author of the review.' }),
  ),
  starRating: Schema.optionalKey(
    Schema.Literals(['STAR_RATING_UNSPECIFIED', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE']).annotate({
      description: 'The star rating of the review.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp for when the review was last modified.' }),
  ),
}).annotate({ description: 'Output only. Represents a review for a location.' })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const LocationReviewSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Location resource name.' })),
  review: Schema.optionalKey(ReviewSchema.annotate({ description: 'A review for the location.' })),
}).annotate({ description: 'Represents a review with location information.' })

export type LocationReview = Schema.Schema.Type<typeof LocationReviewSchema>

export const BatchGetReviewsResponseSchema = Schema.Struct({
  locationReviews: Schema.optionalKey(
    Schema.Array(LocationReviewSchema).annotate({
      description: 'Reviews with location information.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
    }),
  ),
}).annotate({ description: 'Response message for Reviews.BatchGetReviews.' })

export type BatchGetReviewsResponse = Schema.Schema.Type<typeof BatchGetReviewsResponseSchema>

export const BusinessSchema = Schema.Struct({
  businessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
    }),
  ),
  businessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Business center exception.' }),
  ),
  meetingRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
    }),
  ),
  meetingRoomsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Meeting rooms count. The number of meeting rooms at the property.',
    }),
  ),
  meetingRoomsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Meeting rooms count exception.' }),
  ),
  meetingRoomsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Meeting rooms exception.' }),
  ),
}).annotate({
  description: 'Features of the property of specific interest to the business traveler.',
})

export type Business = Schema.Schema.Type<typeof BusinessSchema>

export const CallToActionSchema = Schema.Struct({
  actionType: Schema.optionalKey(
    Schema.Literals([
      'ACTION_TYPE_UNSPECIFIED',
      'BOOK',
      'ORDER',
      'SHOP',
      'LEARN_MORE',
      'SIGN_UP',
      'GET_OFFER',
      'CALL',
    ]).annotate({ description: 'The type of action that will be performed.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
    }),
  ),
}).annotate({ description: 'An action that is performed when the user clicks through the post' })

export type CallToAction = Schema.Schema.Type<typeof CallToActionSchema>

export const CaloriesFactSchema = Schema.Struct({
  lowerAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Lower amount of calories',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals(['ENERGY_UNIT_UNSPECIFIED', 'CALORIE', 'JOULE']).annotate({
      description: 'Required. Unit of the given calories information.',
    }),
  ),
  upperAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Upper amount of calories',
    }),
  ),
}).annotate({
  description:
    'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
})

export type CaloriesFact = Schema.Schema.Type<typeof CaloriesFactSchema>

export const ChainNameSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name for this chain.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP 47 code of language of the name.' }),
  ),
}).annotate({ description: 'Name to be used when displaying the chain.' })

export type ChainName = Schema.Schema.Type<typeof ChainNameSchema>

export const ChainUrlSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The url for this chain.' })),
}).annotate({ description: 'Url to be used when displaying the chain.' })

export type ChainUrl = Schema.Schema.Type<typeof ChainUrlSchema>

export const ChainSchema = Schema.Struct({
  chainNames: Schema.optionalKey(
    Schema.Array(ChainNameSchema).annotate({ description: 'Names of the chain.' }),
  ),
  locationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of locations that are part of this chain.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The chain's resource name, in the format `chains/{chain_place_id}`.",
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(ChainUrlSchema).annotate({ description: 'Websites of the chain.' }),
  ),
}).annotate({
  description: "A chain is a brand that your business's locations can be affiliated with.",
})

export type Chain = Schema.Schema.Type<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for Locations.ClearLocationAssociationRequest.',
})

export type ClearLocationAssociationRequest = Schema.Schema.Type<
  typeof ClearLocationAssociationRequestSchema
>

export const CompleteVerificationRequestSchema = Schema.Struct({
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PIN code received by the merchant to complete the verification.',
    }),
  ),
}).annotate({ description: 'Request message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationRequest = Schema.Schema.Type<
  typeof CompleteVerificationRequestSchema
>

export const VerificationSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the verification is requested.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
    ]).annotate({ description: 'The method of the verification.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of the verification.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['VERIFICATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED']).annotate({
      description: 'The state of the verification.',
    }),
  ),
}).annotate({ description: 'A verification represents a verification attempt on a location.' })

export type Verification = Schema.Schema.Type<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(
    VerificationSchema.annotate({ description: 'The completed verification.' }),
  ),
}).annotate({ description: 'Response message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationResponse = Schema.Schema.Type<
  typeof CompleteVerificationResponseSchema
>

export const ConnectivitySchema = Schema.Struct({
  freeWifi: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Free wifi. The hotel offers guests wifi for free.' }),
  ),
  freeWifiException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free wifi exception.' }),
  ),
  publicAreaWifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
    }),
  ),
  publicAreaWifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Public area wifi available exception.' }),
  ),
  publicInternetTerminal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
    }),
  ),
  publicInternetTerminalException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Public internet terminal exception.' }),
  ),
  wifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
    }),
  ),
  wifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wifi available exception.' }),
  ),
}).annotate({
  description:
    'The ways in which the property provides guests with the ability to access the internet.',
})

export type Connectivity = Schema.Schema.Type<typeof ConnectivitySchema>

export const DeclineInvitationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for AccessControl.DeclineInvitation.',
})

export type DeclineInvitationRequest = Schema.Schema.Type<typeof DeclineInvitationRequestSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const TimeDimensionSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({
      description:
        'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
    }),
  ),
  timeOfDay: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The hour of the day (0 to 23) this value corresponds to. Set for BREAKDOWN_HOUR_OF_DAY option.',
    }),
  ),
  timeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({
      description:
        'The range of time this value covers. Set for AGGREGATED_TOTAL and AGGREGATED_DAILY options.',
    }),
  ),
}).annotate({ description: 'The dimension for which data is divided over.' })

export type TimeDimension = Schema.Schema.Type<typeof TimeDimensionSchema>

export const DimensionalMetricValueSchema = Schema.Struct({
  metricOption: Schema.optionalKey(
    Schema.Literals([
      'METRIC_OPTION_UNSPECIFIED',
      'AGGREGATED_TOTAL',
      'AGGREGATED_DAILY',
      'BREAKDOWN_DAY_OF_WEEK',
      'BREAKDOWN_HOUR_OF_DAY',
    ]).annotate({ description: 'The option that requested this dimensional value.' }),
  ),
  timeDimension: Schema.optionalKey(
    TimeDimensionSchema.annotate({ description: 'The dimension for the value.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value. If no value is set, then the requested data is missing.',
    }),
  ),
}).annotate({ description: 'A value for a single metric with a given time dimension.' })

export type DimensionalMetricValue = Schema.Schema.Type<typeof DimensionalMetricValueSchema>

export const DimensionsSchema = Schema.Struct({
  heightPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the media item, in pixels.',
    }),
  ),
  widthPixels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the media item, in pixels.',
    }),
  ),
}).annotate({ description: 'Dimensions of the media item.' })

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const DrivingDirectionMetricsRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
    }),
  ),
  numDays: Schema.optionalKey(
    Schema.Literals(['SEVEN', 'THIRTY', 'NINETY']).annotate({
      description:
        'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
    }),
  ),
}).annotate({ description: 'A request for driving direction insights.' })

export type DrivingDirectionMetricsRequest = Schema.Schema.Type<
  typeof DrivingDirectionMetricsRequestSchema
>

export const EmailInputSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
    }),
  ),
}).annotate({ description: 'Input for EMAIL verification.' })

export type EmailInput = Schema.Schema.Type<typeof EmailInputSchema>

export const EmailVerificationDataSchema = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
    }),
  ),
  isUserNameEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether client is allowed to provide a different user name.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User name in the email address. e.g. "foo" in foo@gmail.com',
    }),
  ),
}).annotate({ description: 'Display data for verifications through email.' })

export type EmailVerificationData = Schema.Schema.Type<typeof EmailVerificationDataSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnhancedCleaningSchema = Schema.Struct({
  commercialGradeDisinfectantCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Commercial-grade disinfectant used to clean the property.',
    }),
  ),
  commercialGradeDisinfectantCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Commercial grade disinfectant cleaning exception.' }),
  ),
  commonAreasEnhancedCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enhanced cleaning of common areas.' }),
  ),
  commonAreasEnhancedCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas enhanced cleaning exception.' }),
  ),
  employeesTrainedCleaningProcedures: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees trained in COVID-19 cleaning procedures.' }),
  ),
  employeesTrainedCleaningProceduresException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees trained cleaning procedures exception.' }),
  ),
  employeesTrainedThoroughHandWashing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees trained in thorough hand-washing.' }),
  ),
  employeesTrainedThoroughHandWashingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees trained thorough hand washing exception.' }),
  ),
  employeesWearProtectiveEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Employees wear masks, face shields, and/or gloves.' }),
  ),
  employeesWearProtectiveEquipmentException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Employees wear protective equipment exception.' }),
  ),
  guestRoomsEnhancedCleaning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enhanced cleaning of guest rooms.' }),
  ),
  guestRoomsEnhancedCleaningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Guest rooms enhanced cleaning exception.' }),
  ),
}).annotate({ description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.' })

export type EnhancedCleaning = Schema.Schema.Type<typeof EnhancedCleaningSchema>

export const FamiliesSchema = Schema.Struct({
  babysitting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
    }),
  ),
  babysittingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Babysitting exception.' }),
  ),
  kidsActivities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
    }),
  ),
  kidsActivitiesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids activities exception.' }),
  ),
  kidsClub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
    }),
  ),
  kidsClubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids club exception.' }),
  ),
}).annotate({ description: 'Services and amenities for families and young guests.' })

export type Families = Schema.Schema.Type<typeof FamiliesSchema>

export const ServiceBusinessContextSchema = Schema.Struct({
  address: Schema.optionalKey(
    PostalAddressSchema.annotate({
      description:
        'The verification address of the location. It is used to either enable more verification options or send a postcard.',
    }),
  ),
}).annotate({ description: 'Additional data for service business verification.' })

export type ServiceBusinessContext = Schema.Schema.Type<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = Schema.Struct({
  context: Schema.optionalKey(
    ServiceBusinessContextSchema.annotate({
      description:
        'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
    }),
  ),
}).annotate({ description: 'Request message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsRequest = Schema.Schema.Type<
  typeof FetchVerificationOptionsRequestSchema
>

export const PhoneVerificationDataSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number that the PIN will be sent to.' }),
  ),
}).annotate({ description: 'Display Data for verifications through phone, e.g. phone call, sms.' })

export type PhoneVerificationData = Schema.Schema.Type<typeof PhoneVerificationDataSchema>

export const VerificationOptionSchema = Schema.Struct({
  addressData: Schema.optionalKey(
    AddressVerificationDataSchema.annotate({ description: 'Set only if the method is MAIL.' }),
  ),
  emailData: Schema.optionalKey(
    EmailVerificationDataSchema.annotate({ description: 'Set only if the method is EMAIL.' }),
  ),
  phoneData: Schema.optionalKey(
    PhoneVerificationDataSchema.annotate({
      description: 'Set only if the method is PHONE_CALL or SMS.',
    }),
  ),
  verificationMethod: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
    ]).annotate({ description: 'Method to verify the location.' }),
  ),
}).annotate({
  description:
    'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
})

export type VerificationOption = Schema.Schema.Type<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = Schema.Struct({
  options: Schema.optionalKey(
    Schema.Array(VerificationOptionSchema).annotate({
      description: 'The available verification options.',
    }),
  ),
}).annotate({ description: 'Response message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsResponse = Schema.Schema.Type<
  typeof FetchVerificationOptionsResponseSchema
>

export const FindMatchingLocationsRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The preferred language for the matching location (in BCP-47 format).',
    }),
  ),
  maxCacheDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field is ignored for all requests.' }),
  ),
  numResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
    }),
  ),
}).annotate({ description: 'Request message for Locations.FindMatchingLocations.' })

export type FindMatchingLocationsRequest = Schema.Schema.Type<
  typeof FindMatchingLocationsRequestSchema
>

export const MatchedLocationSchema = Schema.Struct({
  isExactMatch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this an exact match?' }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'The sparsely populated location that is a potential match. Unpopulated fields include, but may not be limited to: name (the matched location cannot be retrieved via `GetLocation` nor `BatchGetLocations`); `store_code`; `service_area` coverage area details; `labels`; `ad_words_location_extensions`; `photos`',
    }),
  ),
}).annotate({ description: 'Represents a possible match to a location.' })

export type MatchedLocation = Schema.Schema.Type<typeof MatchedLocationSchema>

export const FindMatchingLocationsResponseSchema = Schema.Struct({
  matchTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the matching algorithm was last executed for this location.',
    }),
  ),
  matchedLocations: Schema.optionalKey(
    Schema.Array(MatchedLocationSchema).annotate({
      description:
        'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.FindMatchingLocations.' })

export type FindMatchingLocationsResponse = Schema.Schema.Type<
  typeof FindMatchingLocationsResponseSchema
>

export const FollowersMetadataSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of followers for the location.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
    }),
  ),
}).annotate({ description: 'Follower metadata for a location.' })

export type FollowersMetadata = Schema.Schema.Type<typeof FollowersMetadataSchema>

export const FoodAndDrinkSchema = Schema.Struct({
  bar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
    }),
  ),
  barException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bar exception.' }),
  ),
  breakfastAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
    }),
  ),
  breakfastAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Breakfast available exception.' }),
  ),
  breakfastBuffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
    }),
  ),
  breakfastBuffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Breakfast buffet exception.' }),
  ),
  buffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
    }),
  ),
  buffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Buffet exception.' }),
  ),
  dinnerBuffet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
    }),
  ),
  dinnerBuffetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dinner buffet exception.' }),
  ),
  freeBreakfast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
    }),
  ),
  freeBreakfastException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free breakfast exception.' }),
  ),
  restaurant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
    }),
  ),
  restaurantException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Restaurant exception.' }),
  ),
  restaurantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Restaurants count. The number of restaurants at the hotel.',
    }),
  ),
  restaurantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Restaurants count exception.' }),
  ),
  roomService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
    }),
  ),
  roomServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Room service exception.' }),
  ),
  tableService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
    }),
  ),
  tableServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Table service exception.' }),
  ),
  twentyFourHourRoomService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '24hr room service. Room service is available 24 hours a day.',
    }),
  ),
  twentyFourHourRoomServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: '24hr room service exception.' }),
  ),
  vendingMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
    }),
  ),
  vendingMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Vending machine exception.' }),
  ),
}).annotate({ description: 'Meals, snacks, and beverages available at the property.' })

export type FoodAndDrink = Schema.Schema.Type<typeof FoodAndDrinkSchema>

export const MenuLabelSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Supplementary information of the component.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name of the component.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
    }),
  ),
}).annotate({
  description: 'Label to be used when displaying the menu and its various sub-components.',
})

export type MenuLabel = Schema.Schema.Type<typeof MenuLabelSchema>

export const IngredientSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description:
        'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    }),
  ),
}).annotate({ description: 'This message denotes an ingredient information of a food dish.' })

export type Ingredient = Schema.Schema.Type<typeof IngredientSchema>

export const NutritionFactSchema = Schema.Struct({
  lowerAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Required. Lower amount of nutrition' }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals(['MASS_UNIT_UNSPECIFIED', 'GRAM', 'MILLIGRAM']).annotate({
      description: 'Required. Unit of the given nutrition information.',
    }),
  ),
  upperAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Optional. Upper amount of nutrition' }),
  ),
}).annotate({
  description:
    'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
})

export type NutritionFact = Schema.Schema.Type<typeof NutritionFactSchema>

export const NutritionFactsSchema = Schema.Struct({
  calories: Schema.optionalKey(
    CaloriesFactSchema.annotate({ description: 'Optional. Calories of the dish.' }),
  ),
  cholesterol: Schema.optionalKey(
    NutritionFactSchema.annotate({
      description: 'Optional. Cholesterol information for a given food dish.',
    }),
  ),
  protein: Schema.optionalKey(
    NutritionFactSchema.annotate({
      description: 'Optional. Protein information for a given food dish.',
    }),
  ),
  sodium: Schema.optionalKey(
    NutritionFactSchema.annotate({
      description: 'Optional. Sodium information for a given food dish.',
    }),
  ),
  totalCarbohydrate: Schema.optionalKey(
    NutritionFactSchema.annotate({
      description: 'Optional. Carbohydrate information for a given food dish.',
    }),
  ),
  totalFat: Schema.optionalKey(
    NutritionFactSchema.annotate({
      description: 'Optional. Fat information for a given food dish.',
    }),
  ),
}).annotate({ description: 'This message represents nutrition facts for a food dish.' })

export type NutritionFacts = Schema.Schema.Type<typeof NutritionFactsSchema>

export const PortionSizeSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Number of the portion.',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description: 'Required. The repeated name_info field is for the unit in multiple languages.',
    }),
  ),
}).annotate({ description: 'Serving portion size of a food dish.' })

export type PortionSize = Schema.Schema.Type<typeof PortionSizeSchema>

export const FoodMenuItemAttributesSchema = Schema.Struct({
  allergen: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ALLERGEN_UNSPECIFIED',
        'DAIRY',
        'EGG',
        'FISH',
        'PEANUT',
        'SHELLFISH',
        'SOY',
        'TREE_NUT',
        'WHEAT',
      ]),
    ).annotate({
      description:
        'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
    }),
  ),
  dietaryRestriction: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DIETARY_RESTRICTION_UNSPECIFIED',
        'HALAL',
        'KOSHER',
        'ORGANIC',
        'VEGAN',
        'VEGETARIAN',
      ]),
    ).annotate({
      description:
        'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
    }),
  ),
  ingredients: Schema.optionalKey(
    Schema.Array(IngredientSchema).annotate({
      description: 'Optional. Ingredients of the food dish option.',
    }),
  ),
  mediaKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
    }),
  ),
  nutritionFacts: Schema.optionalKey(
    NutritionFactsSchema.annotate({
      description:
        'Optional. Nutrition facts of the food dish option. It is highly recommended to provide this field.',
    }),
  ),
  portionSize: Schema.optionalKey(
    PortionSizeSchema.annotate({
      description:
        'Optional. Size of the order, represented in units of items. (e.g. 4 "skewers", 6 "pieces")',
    }),
  ),
  preparationMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'Optional. Methods on how the food dish option is prepared.' }),
  ),
  price: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Required. Price of the food dish.' }),
  ),
  servesNumPeople: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Number of people can be served by this food dish option.',
    }),
  ),
  spiciness: Schema.optionalKey(
    Schema.Literals(['SPICINESS_UNSPECIFIED', 'MILD', 'MEDIUM', 'HOT']).annotate({
      description: 'Optional. Spiciness level of the food dish.',
    }),
  ),
}).annotate({ description: 'Attributes of a food item/dish.' })

export type FoodMenuItemAttributes = Schema.Schema.Type<typeof FoodMenuItemAttributesSchema>

export const FoodMenuItemOptionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    FoodMenuItemAttributesSchema.annotate({
      description:
        'Required. Detailed attributes of the item option. Individual unspecified attributes will be inherited from the item-level attibutes as the base.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description:
        'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    }),
  ),
}).annotate({ description: 'Option of an Item. It requires an explicit user selection.' })

export type FoodMenuItemOption = Schema.Schema.Type<typeof FoodMenuItemOptionSchema>

export const FoodMenuItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    FoodMenuItemAttributesSchema.annotate({
      description:
        'Required. Detailed attributes of the item. When item options are specified, this is considered as the base attributes and populate to each options.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description:
        'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(FoodMenuItemOptionSchema).annotate({
      description:
        'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
    }),
  ),
}).annotate({
  description:
    'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
})

export type FoodMenuItem = Schema.Schema.Type<typeof FoodMenuItemSchema>

export const FoodMenuSectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(FoodMenuItemSchema).annotate({
      description: 'Required. Items of the section. Each Section must have at least an item.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description:
        'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    }),
  ),
}).annotate({ description: 'Section of a menu. It can contain multiple items/dishes.' })

export type FoodMenuSection = Schema.Schema.Type<typeof FoodMenuSectionSchema>

export const FoodMenuSchema = Schema.Struct({
  cuisines: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(MenuLabelSchema).annotate({
      description:
        'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    }),
  ),
  sections: Schema.optionalKey(
    Schema.Array(FoodMenuSectionSchema).annotate({
      description: 'Required. Sections of the menu.',
    }),
  ),
  sourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Source URL of menu if there is a webpage to go to.',
    }),
  ),
}).annotate({ description: 'Menu of a business that serves food dishes.' })

export type FoodMenu = Schema.Schema.Type<typeof FoodMenuSchema>

export const FoodMenusSchema = Schema.Struct({
  menus: Schema.optionalKey(
    Schema.Array(FoodMenuSchema).annotate({ description: 'Optional. A collection of food menus.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
    }),
  ),
}).annotate({ description: 'Menus of a business that serve food dishes.' })

export type FoodMenus = Schema.Schema.Type<typeof FoodMenusSchema>

export const FreeFormServiceItemSchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
    }),
  ),
  label: Schema.optionalKey(
    LabelSchema.annotate({
      description:
        'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
    }),
  ),
}).annotate({
  description:
    'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
})

export type FreeFormServiceItem = Schema.Schema.Type<typeof FreeFormServiceItemSchema>

export const GenerateAccountNumberRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for Accounts.GenerateAccountNumber.',
})

export type GenerateAccountNumberRequest = Schema.Schema.Type<
  typeof GenerateAccountNumberRequestSchema
>

export const LivingAreaAccessibilitySchema = Schema.Struct({
  adaCompliantUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
    }),
  ),
  adaCompliantUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'ADA compliant unit exception.' }),
  ),
  hearingAccessibleDoorbell: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
    }),
  ),
  hearingAccessibleDoorbellException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible doorbell exception.' }),
  ),
  hearingAccessibleFireAlarm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
    }),
  ),
  hearingAccessibleFireAlarmException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible fire alarm exception.' }),
  ),
  hearingAccessibleUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
    }),
  ),
  hearingAccessibleUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hearing-accessible unit exception.' }),
  ),
  mobilityAccessibleBathtub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
    }),
  ),
  mobilityAccessibleBathtubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible bathtub exception.' }),
  ),
  mobilityAccessibleShower: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
    }),
  ),
  mobilityAccessibleShowerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible shower exception.' }),
  ),
  mobilityAccessibleToilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
    }),
  ),
  mobilityAccessibleToiletException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible toilet exception.' }),
  ),
  mobilityAccessibleUnit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
    }),
  ),
  mobilityAccessibleUnitException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobility-accessible unit exception.' }),
  ),
}).annotate({ description: 'Accessibility features of the living area.' })

export type LivingAreaAccessibility = Schema.Schema.Type<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = Schema.Struct({
  coffeeMaker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
    }),
  ),
  coffeeMakerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Coffee maker exception.' }),
  ),
  cookware: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
    }),
  ),
  cookwareException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cookware exception.' }),
  ),
  dishwasher: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
    }),
  ),
  dishwasherException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dishwasher exception.' }),
  ),
  indoorGrill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
    }),
  ),
  indoorGrillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor grill exception.' }),
  ),
  kettle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Kettle. A covered container with a handle and a spout used for boiling water.',
    }),
  ),
  kettleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kettle exception.' }),
  ),
  kitchenAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
    }),
  ),
  kitchenAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kitchen available exception.' }),
  ),
  microwave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
    }),
  ),
  microwaveException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Microwave exception.' }),
  ),
  minibar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
    }),
  ),
  minibarException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Minibar exception.' }),
  ),
  outdoorGrill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
    }),
  ),
  outdoorGrillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor grill exception.' }),
  ),
  oven: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
    }),
  ),
  ovenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Oven exception.' }),
  ),
  refrigerator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
    }),
  ),
  refrigeratorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Refrigerator exception.' }),
  ),
  sink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
    }),
  ),
  sinkException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sink exception.' }),
  ),
  snackbar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
    }),
  ),
  snackbarException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Snackbar exception.' }),
  ),
  stove: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
    }),
  ),
  stoveException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Stove exception.' }),
  ),
  teaStation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Tea station. A small area with the supplies needed to heat water and make tea.',
    }),
  ),
  teaStationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tea station exception.' }),
  ),
  toaster: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
    }),
  ),
  toasterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Toaster exception.' }),
  ),
}).annotate({ description: 'Information about eating features in the living area.' })

export type LivingAreaEating = Schema.Schema.Type<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = Schema.Struct({
  airConditioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
    }),
  ),
  airConditioningException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Air conditioning exception.' }),
  ),
  bathtub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
    }),
  ),
  bathtubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bathtub exception.' }),
  ),
  bidet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
    }),
  ),
  bidetException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bidet exception.' }),
  ),
  dryer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Dryer. An electrical machine designed to dry clothing.',
    }),
  ),
  dryerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dryer exception.' }),
  ),
  electronicRoomKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
    }),
  ),
  electronicRoomKeyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Electronic room key exception.' }),
  ),
  fireplace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
    }),
  ),
  fireplaceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Fireplace exception.' }),
  ),
  hairdryer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
    }),
  ),
  hairdryerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hairdryer exception.' }),
  ),
  heating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Heating. An electrical machine used to warm the temperature of the guestroom.',
    }),
  ),
  heatingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Heating exception.' }),
  ),
  inunitSafe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
    }),
  ),
  inunitSafeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'In-unit safe exception.' }),
  ),
  inunitWifiAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
    }),
  ),
  inunitWifiAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'In-unit Wifi available exception.' }),
  ),
  ironingEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
    }),
  ),
  ironingEquipmentException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Ironing equipment exception.' }),
  ),
  payPerViewMovies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
    }),
  ),
  payPerViewMoviesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pay per view movies exception.' }),
  ),
  privateBathroom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
    }),
  ),
  privateBathroomException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private bathroom exception.' }),
  ),
  shower: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
    }),
  ),
  showerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Shower exception.' }),
  ),
  toilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
    }),
  ),
  toiletException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Toilet exception.' }),
  ),
  tv: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'TV. A television is available in the guestroom.' }),
  ),
  tvCasting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
    }),
  ),
  tvCastingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV exception.' }),
  ),
  tvException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV exception.' }),
  ),
  tvStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
    }),
  ),
  tvStreamingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'TV streaming exception.' }),
  ),
  universalPowerAdapters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
    }),
  ),
  universalPowerAdaptersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Universal power adapters exception.' }),
  ),
  washer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Washer. An electrical machine connected to a running water source designed to launder clothing.',
    }),
  ),
  washerException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Washer exception.' }),
  ),
}).annotate({ description: 'Features in the living area.' })

export type LivingAreaFeatures = Schema.Schema.Type<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = Schema.Struct({
  balcony: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
    }),
  ),
  balconyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Balcony exception.' }),
  ),
  livingAreaSqMeters: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
    }),
  ),
  livingAreaSqMetersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Living area sq meters exception.' }),
  ),
  loft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
    }),
  ),
  loftException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Loft exception.' }),
  ),
  nonSmoking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
    }),
  ),
  nonSmokingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Non smoking exception.' }),
  ),
  patio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
    }),
  ),
  patioException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Patio exception.' }),
  ),
  stairs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Stairs. There are steps leading from one level or story to another in the unit.',
    }),
  ),
  stairsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Stairs exception.' }),
  ),
}).annotate({ description: 'Information about the layout of the living area.' })

export type LivingAreaLayout = Schema.Schema.Type<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = Schema.Struct({
  bedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
    }),
  ),
  bedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beds count exception.' }),
  ),
  bunkBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
    }),
  ),
  bunkBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bunk beds count exception.' }),
  ),
  cribsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
    }),
  ),
  cribsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cribs count exception.' }),
  ),
  doubleBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
    }),
  ),
  doubleBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Double beds count exception.' }),
  ),
  featherPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
    }),
  ),
  featherPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Feather pillows exception.' }),
  ),
  hypoallergenicBedding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
    }),
  ),
  hypoallergenicBeddingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hypoallergenic bedding exception.' }),
  ),
  kingBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
    }),
  ),
  kingBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'King beds count exception.' }),
  ),
  memoryFoamPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
    }),
  ),
  memoryFoamPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Memory foam pillows exception.' }),
  ),
  otherBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
    }),
  ),
  otherBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Other beds count exception.' }),
  ),
  queenBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
    }),
  ),
  queenBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Queen beds count exception.' }),
  ),
  rollAwayBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
    }),
  ),
  rollAwayBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Roll away beds count exception.' }),
  ),
  singleOrTwinBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
    }),
  ),
  singleOrTwinBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Single or twin beds count exception.' }),
  ),
  sofaBedsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
    }),
  ),
  sofaBedsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sofa beds count exception.' }),
  ),
  syntheticPillows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
    }),
  ),
  syntheticPillowsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Synthetic pillows exception.' }),
  ),
}).annotate({ description: 'Information about sleeping features in the living area.' })

export type LivingAreaSleeping = Schema.Schema.Type<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = Schema.Struct({
  accessibility: Schema.optionalKey(
    LivingAreaAccessibilitySchema.annotate({
      description: 'Accessibility features of the living area.',
    }),
  ),
  eating: Schema.optionalKey(
    LivingAreaEatingSchema.annotate({
      description: 'Information about eating features in the living area.',
    }),
  ),
  features: Schema.optionalKey(
    LivingAreaFeaturesSchema.annotate({ description: 'Features in the living area.' }),
  ),
  layout: Schema.optionalKey(
    LivingAreaLayoutSchema.annotate({
      description: 'Information about the layout of the living area.',
    }),
  ),
  sleeping: Schema.optionalKey(
    LivingAreaSleepingSchema.annotate({
      description: 'Information about sleeping features in the living area.',
    }),
  ),
}).annotate({
  description:
    'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
})

export type LivingArea = Schema.Schema.Type<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = Schema.Struct({
  beachView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Beach view. A guestroom that features a window through which guests can see the beach.',
    }),
  ),
  beachViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Beach view exception.' }),
  ),
  cityView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
    }),
  ),
  cityViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'City view exception.' }),
  ),
  gardenView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Garden view. A guestroom that features a window through which guests can see a garden.',
    }),
  ),
  gardenViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Garden view exception.' }),
  ),
  lakeView: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Lake view.' })),
  lakeViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lake view exception.' }),
  ),
  landmarkView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
    }),
  ),
  landmarkViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Landmark view exception.' }),
  ),
  oceanView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ocean view. A guestroom that features a window through which guests can see the ocean.',
    }),
  ),
  oceanViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Ocean view exception.' }),
  ),
  poolView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
    }),
  ),
  poolViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pool view exception.' }),
  ),
  valleyView: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Valley view. A guestroom that features a window through which guests can see over a valley.',
    }),
  ),
  valleyViewException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Valley view exception.' }),
  ),
}).annotate({ description: 'Views available from the guest unit itself.' })

export type ViewsFromUnit = Schema.Schema.Type<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = Schema.Struct({
  bungalowOrVilla: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
    }),
  ),
  bungalowOrVillaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Bungalow or villa exception.' }),
  ),
  connectingUnitAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
    }),
  ),
  connectingUnitAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Connecting unit available exception.' }),
  ),
  executiveFloor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
    }),
  ),
  executiveFloorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Executive floor exception.' }),
  ),
  maxAdultOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
    }),
  ),
  maxAdultOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max adult occupants count exception.' }),
  ),
  maxChildOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max child occupants count. The total number of children allowed to stay overnight in the room.',
    }),
  ),
  maxChildOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max child occupants count exception.' }),
  ),
  maxOccupantsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
    }),
  ),
  maxOccupantsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max occupants count exception.' }),
  ),
  privateHome: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
    }),
  ),
  privateHomeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private home exception.' }),
  ),
  suite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
    }),
  ),
  suiteException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Suite exception.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT']).annotate({
      description:
        'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
    }),
  ),
  tierException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Tier exception.' }),
  ),
  totalLivingAreas: Schema.optionalKey(
    LivingAreaSchema.annotate({
      description: 'Features available in the living areas in the guest unit.',
    }),
  ),
  views: Schema.optionalKey(
    ViewsFromUnitSchema.annotate({ description: 'Views available from the guest unit itself.' }),
  ),
}).annotate({ description: 'Features and available amenities in the guest unit.' })

export type GuestUnitFeatures = Schema.Schema.Type<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
    }),
  ),
  features: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'Features and available amenities of the GuestUnitType.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
    }),
  ),
}).annotate({ description: 'A specific type of unit primarily defined by its features.' })

export type GuestUnitType = Schema.Schema.Type<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = Schema.Struct({
  diningAreasAdditionalSanitation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Additional sanitation in dining areas.' }),
  ),
  diningAreasAdditionalSanitationException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dining areas additional sanitation exception.' }),
  ),
  disposableFlatware: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disposable flatware.' }),
  ),
  disposableFlatwareException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Disposable flatware exception.' }),
  ),
  foodPreparationAndServingAdditionalSafety: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Additional safety measures during food prep and serving.',
    }),
  ),
  foodPreparationAndServingAdditionalSafetyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Food preparation and serving additional safety exception.' }),
  ),
  individualPackagedMeals: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Individually-packaged meals.' }),
  ),
  individualPackagedMealsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Individual packaged meals exception.' }),
  ),
  singleUseFoodMenus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Single-use menus.' }),
  ),
  singleUseFoodMenusException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Single use food menus exception.' }),
  ),
}).annotate({
  description: 'Increased food safety measures implemented by the hotel during COVID-19.',
})

export type IncreasedFoodSafety = Schema.Schema.Type<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = Schema.Struct({
  contactlessCheckinCheckout: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'No-contact check-in and check-out.' }),
  ),
  contactlessCheckinCheckoutException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Contactless check-in check-out exception.' }),
  ),
  digitalGuestRoomKeys: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Keyless mobile entry to guest rooms.' }),
  ),
  digitalGuestRoomKeysException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Digital guest room keys exception.' }),
  ),
  housekeepingScheduledRequestOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Housekeeping scheduled by request only.' }),
  ),
  housekeepingScheduledRequestOnlyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Housekeeping scheduled request only exception.' }),
  ),
  noHighTouchItemsCommonAreas: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'High-touch items, such as magazines, removed from common areas.',
    }),
  ),
  noHighTouchItemsCommonAreasException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No high touch items common areas exception.' }),
  ),
  noHighTouchItemsGuestRooms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'High-touch items, such as decorative pillows, removed from guest rooms.',
    }),
  ),
  noHighTouchItemsGuestRoomsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'No high touch items guest rooms exception.' }),
  ),
  plasticKeycardsDisinfected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Plastic key cards are disinfected or discarded.' }),
  ),
  plasticKeycardsDisinfectedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Plastic keycards disinfected exception.' }),
  ),
  roomBookingsBuffer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Buffer maintained between room bookings.' }),
  ),
  roomBookingsBufferException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Room bookings buffer exception.' }),
  ),
}).annotate({ description: 'Minimized contact measures implemented by the hotel during COVID-19.' })

export type MinimizedContact = Schema.Schema.Type<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = Schema.Struct({
  commonAreasOfferSanitizingItems: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
    }),
  ),
  commonAreasOfferSanitizingItemsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas offer sanitizing items exception.' }),
  ),
  faceMaskRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Masks required on the property.' }),
  ),
  faceMaskRequiredException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Face mask required exception.' }),
  ),
  guestRoomHygieneKitsAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
    }),
  ),
  guestRoomHygieneKitsAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Guest room hygiene kits available exception.' }),
  ),
  protectiveEquipmentAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Masks and/or gloves available for guests.' }),
  ),
  protectiveEquipmentAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Protective equipment available exception.' }),
  ),
}).annotate({
  description: 'Personal protection measures implemented by the hotel during COVID-19.',
})

export type PersonalProtection = Schema.Schema.Type<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = Schema.Struct({
  commonAreasPhysicalDistancingArranged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Common areas arranged to maintain physical distancing.',
    }),
  ),
  commonAreasPhysicalDistancingArrangedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Common areas physical distancing arranged exception.' }),
  ),
  physicalDistancingRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Physical distancing required.' }),
  ),
  physicalDistancingRequiredException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Physical distancing required exception.' }),
  ),
  safetyDividers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Safety dividers at front desk and other locations.' }),
  ),
  safetyDividersException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Safety dividers exception.' }),
  ),
  sharedAreasLimitedOccupancy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Guest occupancy limited within shared facilities.' }),
  ),
  sharedAreasLimitedOccupancyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Shared areas limited occupancy exception.' }),
  ),
  wellnessAreasHavePrivateSpaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Private spaces designated in spa and wellness areas.',
    }),
  ),
  wellnessAreasHavePrivateSpacesException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wellness areas have private spaces exception.' }),
  ),
}).annotate({
  description: 'Physical distancing measures implemented by the hotel during COVID-19.',
})

export type PhysicalDistancing = Schema.Schema.Type<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = Schema.Struct({
  enhancedCleaning: Schema.optionalKey(
    EnhancedCleaningSchema.annotate({
      description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.',
    }),
  ),
  increasedFoodSafety: Schema.optionalKey(
    IncreasedFoodSafetySchema.annotate({
      description: 'Increased food safety measures implemented by the hotel during COVID-19.',
    }),
  ),
  minimizedContact: Schema.optionalKey(
    MinimizedContactSchema.annotate({
      description: 'Minimized contact measures implemented by the hotel during COVID-19.',
    }),
  ),
  personalProtection: Schema.optionalKey(
    PersonalProtectionSchema.annotate({
      description: 'Personal protection measures implemented by the hotel during COVID-19.',
    }),
  ),
  physicalDistancing: Schema.optionalKey(
    PhysicalDistancingSchema.annotate({
      description: 'Physical distancing measures implemented by the hotel during COVID-19.',
    }),
  ),
}).annotate({ description: 'Health and safety measures implemented by the hotel during COVID-19.' })

export type HealthAndSafety = Schema.Schema.Type<typeof HealthAndSafetySchema>

export const HousekeepingSchema = Schema.Struct({
  dailyHousekeeping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
    }),
  ),
  dailyHousekeepingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Daily housekeeping exception.' }),
  ),
  housekeepingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
    }),
  ),
  housekeepingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Housekeeping available exception.' }),
  ),
  turndownService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
    }),
  ),
  turndownServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Turndown service exception.' }),
  ),
}).annotate({
  description:
    'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
})

export type Housekeeping = Schema.Schema.Type<typeof HousekeepingSchema>

export const LodgingMetadataSchema = Schema.Struct({
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
    }),
  ),
}).annotate({ description: 'Metadata for the Lodging.' })

export type LodgingMetadata = Schema.Schema.Type<typeof LodgingMetadataSchema>

export const ParkingSchema = Schema.Struct({
  electricCarChargingStations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
    }),
  ),
  electricCarChargingStationsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Electric car charging stations exception.' }),
  ),
  freeParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
    }),
  ),
  freeParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free parking exception.' }),
  ),
  freeSelfParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
    }),
  ),
  freeSelfParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free self parking exception.' }),
  ),
  freeValetParking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
    }),
  ),
  freeValetParkingException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free valet parking exception.' }),
  ),
  parkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
    }),
  ),
  parkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Parking available exception.' }),
  ),
  selfParkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
    }),
  ),
  selfParkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Self parking available exception.' }),
  ),
  valetParkingAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
    }),
  ),
  valetParkingAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Valet parking available exception.' }),
  ),
}).annotate({ description: 'Parking options at the property.' })

export type Parking = Schema.Schema.Type<typeof ParkingSchema>

export const PetsSchema = Schema.Struct({
  catsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
    }),
  ),
  catsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cats allowed exception.' }),
  ),
  dogsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
    }),
  ),
  dogsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dogs allowed exception.' }),
  ),
  petsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
    }),
  ),
  petsAllowedException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pets allowed exception.' }),
  ),
  petsAllowedFree: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
    }),
  ),
  petsAllowedFreeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pets allowed free exception.' }),
  ),
}).annotate({ description: 'Policies regarding guest-owned animals.' })

export type Pets = Schema.Schema.Type<typeof PetsSchema>

export const PaymentOptionsSchema = Schema.Struct({
  cash: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Cash. The hotel accepts payment by paper/coin currency.',
    }),
  ),
  cashException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cash exception.' }),
  ),
  cheque: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
    }),
  ),
  chequeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cheque exception.' }),
  ),
  creditCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
    }),
  ),
  creditCardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Credit card exception.' }),
  ),
  debitCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
    }),
  ),
  debitCardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Debit card exception.' }),
  ),
  mobileNfc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
    }),
  ),
  mobileNfcException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mobile nfc exception.' }),
  ),
}).annotate({ description: 'Forms of payment accepted at the property.' })

export type PaymentOptions = Schema.Schema.Type<typeof PaymentOptionsSchema>

export const PoliciesSchema = Schema.Struct({
  allInclusiveAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
    }),
  ),
  allInclusiveAvailableException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'All inclusive available exception.' }),
  ),
  allInclusiveOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
    }),
  ),
  allInclusiveOnlyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'All inclusive only exception.' }),
  ),
  checkinTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
    }),
  ),
  checkinTimeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Check-in time exception.' }),
  ),
  checkoutTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
    }),
  ),
  checkoutTimeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Check-out time exception.' }),
  ),
  kidsStayFree: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
    }),
  ),
  kidsStayFreeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Kids stay free exception.' }),
  ),
  maxChildAge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
    }),
  ),
  maxChildAgeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max child age exception.' }),
  ),
  maxKidsStayFreeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
    }),
  ),
  maxKidsStayFreeCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Max kids stay free count exception.' }),
  ),
  paymentOptions: Schema.optionalKey(
    PaymentOptionsSchema.annotate({ description: 'Forms of payment accepted at the property.' }),
  ),
  smokeFreeProperty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
    }),
  ),
  smokeFreePropertyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Smoke free property exception.' }),
  ),
}).annotate({ description: 'Property rules that impact guests.' })

export type Policies = Schema.Schema.Type<typeof PoliciesSchema>

export const PoolsSchema = Schema.Struct({
  adultPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
    }),
  ),
  adultPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Adult pool exception.' }),
  ),
  hotTub: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
    }),
  ),
  hotTubException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hot tub exception.' }),
  ),
  indoorPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  indoorPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor pool exception.' }),
  ),
  indoorPoolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indoor pools count. The sum of all indoor pools at the hotel.',
    }),
  ),
  indoorPoolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indoor pools count exception.' }),
  ),
  lazyRiver: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
    }),
  ),
  lazyRiverException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lazy river exception.' }),
  ),
  lifeguard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
    }),
  ),
  lifeguardException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Lifeguard exception.' }),
  ),
  outdoorPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  outdoorPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor pool exception.' }),
  ),
  outdoorPoolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Outdoor pools count. The sum of all outdoor pools at the hotel.',
    }),
  ),
  outdoorPoolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Outdoor pools count exception.' }),
  ),
  pool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
    }),
  ),
  poolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pool exception.' }),
  ),
  poolsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Pools count. The sum of all pools at the hotel.',
    }),
  ),
  poolsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Pools count exception.' }),
  ),
  wadingPool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
    }),
  ),
  wadingPoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wading pool exception.' }),
  ),
  waterPark: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
    }),
  ),
  waterParkException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Water park exception.' }),
  ),
  waterslide: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
    }),
  ),
  waterslideException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Waterslide exception.' }),
  ),
  wavePool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
    }),
  ),
  wavePoolException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wave pool exception.' }),
  ),
}).annotate({
  description: 'Swimming pool or recreational water facilities available at the hotel.',
})

export type Pools = Schema.Schema.Type<typeof PoolsSchema>

export const PropertySchema = Schema.Struct({
  builtYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Built year. The year that construction of the property was completed.',
    }),
  ),
  builtYearException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Built year exception.' }),
  ),
  floorsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
    }),
  ),
  floorsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Floors count exception.' }),
  ),
  lastRenovatedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
    }),
  ),
  lastRenovatedYearException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Last renovated year exception.' }),
  ),
  roomsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
    }),
  ),
  roomsCountException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Rooms count exception.' }),
  ),
}).annotate({
  description:
    "General factual information about the property's physical structure and important dates.",
})

export type Property = Schema.Schema.Type<typeof PropertySchema>

export const LanguagesSpokenSchema = Schema.Struct({
  arabicSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Arabic. At least one staff member speaks Arabic.' }),
  ),
  arabicSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Arabic exception.' }),
  ),
  cantoneseSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Cantonese. At least one staff member speaks Cantonese.',
    }),
  ),
  cantoneseSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Cantonese exception.' }),
  ),
  dutchSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Dutch. At least one staff member speaks Dutch.' }),
  ),
  dutchSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Dutch exception.' }),
  ),
  englishSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'English. At least one staff member speaks English.' }),
  ),
  englishSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'English exception.' }),
  ),
  filipinoSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filipino. At least one staff member speaks Filipino.',
    }),
  ),
  filipinoSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Filipino exception.' }),
  ),
  frenchSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'French. At least one staff member speaks French.' }),
  ),
  frenchSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'French exception.' }),
  ),
  germanSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'German. At least one staff member speaks German.' }),
  ),
  germanSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'German exception.' }),
  ),
  hindiSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Hindi. At least one staff member speaks Hindi.' }),
  ),
  hindiSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Hindi exception.' }),
  ),
  indonesianSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indonesian. At least one staff member speaks Indonesian.',
    }),
  ),
  indonesianSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Indonesian exception.' }),
  ),
  italianSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Italian. At least one staff member speaks Italian.' }),
  ),
  italianSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Italian exception.' }),
  ),
  japaneseSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Japanese. At least one staff member speaks Japanese.',
    }),
  ),
  japaneseSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Japanese exception.' }),
  ),
  koreanSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Korean. At least one staff member speaks Korean.' }),
  ),
  koreanSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Korean exception.' }),
  ),
  mandarinSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Mandarin. At least one staff member speaks Mandarin.',
    }),
  ),
  mandarinSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Mandarin exception.' }),
  ),
  portugueseSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Portuguese. At least one staff member speaks Portuguese.',
    }),
  ),
  portugueseSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Portuguese exception.' }),
  ),
  russianSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Russian. At least one staff member speaks Russian.' }),
  ),
  russianSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Russian exception.' }),
  ),
  spanishSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Spanish. At least one staff member speaks Spanish.' }),
  ),
  spanishSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Spanish exception.' }),
  ),
  vietnameseSpoken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Vietnamese. At least one staff member speaks Vietnamese.',
    }),
  ),
  vietnameseSpokenException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Vietnamese exception.' }),
  ),
}).annotate({ description: 'Languages spoken by at least one staff member.' })

export type LanguagesSpoken = Schema.Schema.Type<typeof LanguagesSpokenSchema>

export const ServicesSchema = Schema.Struct({
  baggageStorage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
    }),
  ),
  baggageStorageException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Baggage storage exception.' }),
  ),
  concierge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
    }),
  ),
  conciergeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Concierge exception.' }),
  ),
  convenienceStore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
    }),
  ),
  convenienceStoreException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Convenience store exception.' }),
  ),
  currencyExchange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
    }),
  ),
  currencyExchangeException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Currency exchange exception.' }),
  ),
  elevator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
    }),
  ),
  elevatorException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Elevator exception.' }),
  ),
  frontDesk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
    }),
  ),
  frontDeskException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Front desk exception.' }),
  ),
  fullServiceLaundry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
    }),
  ),
  fullServiceLaundryException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Full service laundry exception.' }),
  ),
  giftShop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
    }),
  ),
  giftShopException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Gift shop exception.' }),
  ),
  languagesSpoken: Schema.optionalKey(
    LanguagesSpokenSchema.annotate({
      description: 'Languages spoken by at least one staff member.',
    }),
  ),
  selfServiceLaundry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
    }),
  ),
  selfServiceLaundryException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Self service laundry exception.' }),
  ),
  socialHour: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
    }),
  ),
  socialHourException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Social hour exception.' }),
  ),
  twentyFourHourFrontDesk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '24hr front desk. Front desk is staffed 24 hours a day.',
    }),
  ),
  twentyFourHourFrontDeskException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: '24hr front desk exception.' }),
  ),
  wakeUpCalls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
    }),
  ),
  wakeUpCallsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Wake up calls exception.' }),
  ),
}).annotate({
  description:
    'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
})

export type Services = Schema.Schema.Type<typeof ServicesSchema>

export const TransportationSchema = Schema.Struct({
  airportShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
    }),
  ),
  airportShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Airport shuttle exception.' }),
  ),
  carRentalOnProperty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
    }),
  ),
  carRentalOnPropertyException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Car rental on property exception.' }),
  ),
  freeAirportShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
    }),
  ),
  freeAirportShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free airport shuttle exception.' }),
  ),
  freePrivateCarService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Free private car service. Private chauffeured car service is free to guests.',
    }),
  ),
  freePrivateCarServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free private car service exception.' }),
  ),
  localShuttle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
    }),
  ),
  localShuttleException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Local shuttle exception.' }),
  ),
  privateCarService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
    }),
  ),
  privateCarServiceException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Private car service exception.' }),
  ),
  transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
    }),
  ),
  transferException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Transfer exception.' }),
  ),
}).annotate({ description: 'Vehicles or vehicular services facilitated or owned by the property.' })

export type Transportation = Schema.Schema.Type<typeof TransportationSchema>

export const WellnessSchema = Schema.Struct({
  doctorOnCall: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
    }),
  ),
  doctorOnCallException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Doctor on call exception.' }),
  ),
  ellipticalMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  ellipticalMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Elliptical machine exception.' }),
  ),
  fitnessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
    }),
  ),
  fitnessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Fitness center exception.' }),
  ),
  freeFitnessCenter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Free fitness center. Guests may use the fitness center for free.',
    }),
  ),
  freeFitnessCenterException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free fitness center exception.' }),
  ),
  freeWeights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  freeWeightsException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Free weights exception.' }),
  ),
  massage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
    }),
  ),
  massageException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Massage exception.' }),
  ),
  salon: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
    }),
  ),
  salonException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Salon exception.' }),
  ),
  sauna: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
    }),
  ),
  saunaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Sauna exception.' }),
  ),
  spa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
    }),
  ),
  spaException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Spa exception.' }),
  ),
  treadmill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
    }),
  ),
  treadmillException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Treadmill exception.' }),
  ),
  weightMachine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
    }),
  ),
  weightMachineException: Schema.optionalKey(
    Schema.Literals([
      'EXCEPTION_UNSPECIFIED',
      'UNDER_CONSTRUCTION',
      'DEPENDENT_ON_SEASON',
      'DEPENDENT_ON_DAY_OF_WEEK',
    ]).annotate({ description: 'Weight machine exception.' }),
  ),
}).annotate({
  description:
    'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
})

export type Wellness = Schema.Schema.Type<typeof WellnessSchema>

export const LodgingSchema = Schema.Struct({
  accessibility: Schema.optionalKey(
    AccessibilitySchema.annotate({
      description:
        'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
    }),
  ),
  activities: Schema.optionalKey(
    ActivitiesSchema.annotate({
      description: 'Amenities and features related to leisure and play.',
    }),
  ),
  allUnits: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'All units on the property have at least these attributes.',
    }),
  ),
  business: Schema.optionalKey(
    BusinessSchema.annotate({
      description: 'Features of the property of specific interest to the business traveler.',
    }),
  ),
  commonLivingArea: Schema.optionalKey(
    LivingAreaSchema.annotate({
      description: 'Features of the shared living areas available in this Lodging.',
    }),
  ),
  connectivity: Schema.optionalKey(
    ConnectivitySchema.annotate({
      description:
        'The ways in which the property provides guests with the ability to access the internet.',
    }),
  ),
  families: Schema.optionalKey(
    FamiliesSchema.annotate({
      description: 'Services and amenities for families and young guests.',
    }),
  ),
  foodAndDrink: Schema.optionalKey(
    FoodAndDrinkSchema.annotate({
      description: 'Meals, snacks, and beverages available at the property.',
    }),
  ),
  guestUnits: Schema.optionalKey(
    Schema.Array(GuestUnitTypeSchema).annotate({
      description: 'Individual GuestUnitTypes that are available in this Lodging.',
    }),
  ),
  healthAndSafety: Schema.optionalKey(
    HealthAndSafetySchema.annotate({
      description: 'Health and safety measures implemented by the hotel during COVID-19.',
    }),
  ),
  housekeeping: Schema.optionalKey(
    HousekeepingSchema.annotate({
      description:
        'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
    }),
  ),
  metadata: Schema.optionalKey(
    LodgingMetadataSchema.annotate({ description: 'Required. Metadata for the lodging.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
    }),
  ),
  parking: Schema.optionalKey(
    ParkingSchema.annotate({ description: 'Parking options at the property.' }),
  ),
  pets: Schema.optionalKey(
    PetsSchema.annotate({ description: 'Policies regarding guest-owned animals.' }),
  ),
  policies: Schema.optionalKey(
    PoliciesSchema.annotate({ description: 'Property rules that impact guests.' }),
  ),
  pools: Schema.optionalKey(
    PoolsSchema.annotate({
      description: 'Swimming pool or recreational water facilities available at the hotel.',
    }),
  ),
  property: Schema.optionalKey(
    PropertySchema.annotate({
      description:
        "General factual information about the property's physical structure and important dates.",
    }),
  ),
  services: Schema.optionalKey(
    ServicesSchema.annotate({
      description:
        'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
    }),
  ),
  someUnits: Schema.optionalKey(
    GuestUnitFeaturesSchema.annotate({
      description: 'Some units on the property have as much as these attributes.',
    }),
  ),
  transportation: Schema.optionalKey(
    TransportationSchema.annotate({
      description: 'Vehicles or vehicular services facilitated or owned by the property.',
    }),
  ),
  wellness: Schema.optionalKey(
    WellnessSchema.annotate({
      description:
        'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
    }),
  ),
}).annotate({ description: 'Lodging of a location that provides accomodations.' })

export type Lodging = Schema.Schema.Type<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = Schema.Struct({
  diffMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
    }),
  ),
  lodging: Schema.optionalKey(
    LodgingSchema.annotate({ description: 'Required. The Google updated Lodging.' }),
  ),
}).annotate({ description: 'Response message for LodgingService.GetGoogleUpdatedLodging' })

export type GetGoogleUpdatedLodgingResponse = Schema.Schema.Type<
  typeof GetGoogleUpdatedLodgingResponseSchema
>

export const GoogleLocationSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
    }),
  ),
  requestAdminRightsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
    }),
  ),
}).annotate({
  description:
    'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
})

export type GoogleLocation = Schema.Schema.Type<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = Schema.Struct({
  diffMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fields that Google updated.' }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({ description: 'The Google-updated version of this location.' }),
  ),
}).annotate({ description: 'Represents a location that was modified by Google.' })

export type GoogleUpdatedLocation = Schema.Schema.Type<typeof GoogleUpdatedLocationSchema>

export const InsuranceNetworkSchema = Schema.Struct({
  networkId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of this insurance network generated by Google.',
    }),
  ),
  networkNames: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
      readOnly: true,
    }),
  ),
  payerNames: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'NETWORK_STATE_UNSPECIFIED',
      'ACCEPTED',
      'PENDING_ADD',
      'PENDING_DELETE',
      'NOT_ACCEPTED',
    ]).annotate({
      description: 'Output only. The state of this insurance network.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A single insurance network. Next id: 5' })

export type InsuranceNetwork = Schema.Schema.Type<typeof InsuranceNetworkSchema>

export const HealthProviderAttributesSchema = Schema.Struct({
  insuranceNetworks: Schema.optionalKey(
    Schema.Array(InsuranceNetworkSchema).annotate({
      description: 'Optional. A list of insurance networks accpected by this location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
    }),
  ),
}).annotate({ description: 'The Health provider attributes linked with this location.' })

export type HealthProviderAttributes = Schema.Schema.Type<typeof HealthProviderAttributesSchema>

export const TargetLocationSchema = Schema.Struct({
  locationAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address of the location to which the user is invited.',
    }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the location to which the user is invited.',
    }),
  ),
}).annotate({ description: 'Represents a target location for a pending invitation.' })

export type TargetLocation = Schema.Schema.Type<typeof TargetLocationSchema>

export const InvitationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name for the invitation.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ADMIN_ROLE_UNSPECIFIED',
      'OWNER',
      'CO_OWNER',
      'MANAGER',
      'COMMUNITY_MANAGER',
    ]).annotate({ description: 'The invited role on the account.' }),
  ),
  targetAccount: Schema.optionalKey(
    AccountSchema.annotate({
      description: 'The sparsely populated account this invitation is for.',
    }),
  ),
  targetLocation: Schema.optionalKey(
    TargetLocationSchema.annotate({ description: 'The target location this invitation is for.' }),
  ),
}).annotate({ description: 'Output only. Represents a pending invitation.' })

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = Schema.Struct({
  admins: Schema.optionalKey(
    Schema.Array(AdminSchema).annotate({ description: 'A collection of Admin instances.' }),
  ),
}).annotate({ description: 'Response message for AccessControl.ListAccountAdmins.' })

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
}).annotate({ description: 'Response message for Accounts.ListAccounts.' })

export type ListAccountsResponse = Schema.Schema.Type<typeof ListAccountsResponseSchema>

export const ListAnswersResponseSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(AnswerSchema).annotate({ description: 'The requested answers.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of answers posted for this question across all pages.',
    }),
  ),
}).annotate({ description: 'Response message for QuestionsAndAnswers.ListAnswers' })

export type ListAnswersResponse = Schema.Schema.Type<typeof ListAnswersResponseSchema>

export const ListAttributeMetadataResponseSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(AttributeMetadataSchema).annotate({
      description: 'A collection of attribute metadata for the available attributes.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.ListAttributeMetadata.' })

export type ListAttributeMetadataResponse = Schema.Schema.Type<
  typeof ListAttributeMetadataResponseSchema
>

export const ListBusinessCategoriesResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description:
        "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
    }),
  ),
  totalCategoryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of categories for the request parameters.',
    }),
  ),
})

export type ListBusinessCategoriesResponse = Schema.Schema.Type<
  typeof ListBusinessCategoriesResponseSchema
>

export const MediaItemDataRefSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
    }),
  ),
}).annotate({
  description:
    'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
})

export type MediaItemDataRef = Schema.Schema.Type<typeof MediaItemDataRefSchema>

export const MediaInsightsSchema = Schema.Struct({
  viewCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The number of times the media item has been viewed.',
    }),
  ),
}).annotate({ description: 'Insights and statistics for the media item.' })

export type MediaInsights = Schema.Schema.Type<typeof MediaInsightsSchema>

export const LocationAssociationSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The category that this location photo belongs to.' }),
  ),
  priceListItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of a price list item that this location photo is associated with.',
    }),
  ),
}).annotate({ description: 'How the media item is associated with its location.' })

export type LocationAssociation = Schema.Schema.Type<typeof LocationAssociationSchema>

export const MediaItemSchema = Schema.Struct({
  attribution: Schema.optionalKey(
    AttributionSchema.annotate({
      description:
        'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Creation time of this media item.' }),
  ),
  dataRef: Schema.optionalKey(
    MediaItemDataRefSchema.annotate({
      description:
        'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
    }),
  ),
  dimensions: Schema.optionalKey(
    DimensionsSchema.annotate({
      description: 'Output only. The dimensions (width and height) in pixels.',
    }),
  ),
  googleUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
    }),
  ),
  insights: Schema.optionalKey(
    MediaInsightsSchema.annotate({ description: 'Output only. Statistics for this media item.' }),
  ),
  locationAssociation: Schema.optionalKey(
    LocationAssociationSchema.annotate({
      description:
        'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
    }),
  ),
  mediaFormat: Schema.optionalKey(
    Schema.Literals(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO']).annotate({
      description:
        'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
    }),
  ),
  sourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Where provided, the URL of a thumbnail image for this media item.',
    }),
  ),
}).annotate({ description: 'A single media item.' })

export type MediaItem = Schema.Schema.Type<typeof MediaItemSchema>

export const ListCustomerMediaItemsResponseSchema = Schema.Struct({
  mediaItems: Schema.optionalKey(
    Schema.Array(MediaItemSchema).annotate({ description: 'The returned list of media items.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
    }),
  ),
  totalMediaItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
    }),
  ),
}).annotate({ description: 'Response message for Media.ListCustomerMediaItems.' })

export type ListCustomerMediaItemsResponse = Schema.Schema.Type<
  typeof ListCustomerMediaItemsResponseSchema
>

export const ListInsuranceNetworksResponseSchema = Schema.Struct({
  networks: Schema.optionalKey(
    Schema.Array(InsuranceNetworkSchema).annotate({
      description: 'A list of insurance networks that are supported by Google.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
    }),
  ),
}).annotate({ description: 'Response message for InsuranceNetworkService.ListInsuranceNetworks' })

export type ListInsuranceNetworksResponse = Schema.Schema.Type<
  typeof ListInsuranceNetworksResponseSchema
>

export const ListInvitationsResponseSchema = Schema.Struct({
  invitations: Schema.optionalKey(
    Schema.Array(InvitationSchema).annotate({
      description:
        'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
    }),
  ),
}).annotate({ description: 'Response message for AccessControl.ListInvitations.' })

export type ListInvitationsResponse = Schema.Schema.Type<typeof ListInvitationsResponseSchema>

export const TimeIntervalSchema = Schema.Struct({
  endDate: Schema.optionalKey(DateSchema.annotate({ description: 'The end date of this period.' })),
  endTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'The end time of this period.' }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The start date of this period.' }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'The start time of this period.' }),
  ),
}).annotate({
  description: 'An interval of time, inclusive. It must contain all fields to be valid.',
})

export type TimeInterval = Schema.Schema.Type<typeof TimeIntervalSchema>

export const LocalPostEventSchema = Schema.Struct({
  schedule: Schema.optionalKey(
    TimeIntervalSchema.annotate({ description: 'Event start and end date/time.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the event.' })),
}).annotate({ description: 'All the information pertaining to an event featured in a local post.' })

export type LocalPostEvent = Schema.Schema.Type<typeof LocalPostEventSchema>

export const LocalPostOfferSchema = Schema.Struct({
  couponCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Offer code that is usable in store or online.',
    }),
  ),
  redeemOnlineUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Online link to redeem offer.' }),
  ),
  termsConditions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Offer terms and conditions.' }),
  ),
}).annotate({ description: 'Specific fields for offer posts.' })

export type LocalPostOffer = Schema.Schema.Type<typeof LocalPostOfferSchema>

export const LocalPostSchema = Schema.Struct({
  alertType: Schema.optionalKey(
    Schema.Literals(['ALERT_TYPE_UNSPECIFIED', 'COVID_19']).annotate({
      description:
        'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
    }),
  ),
  callToAction: Schema.optionalKey(
    CallToActionSchema.annotate({
      description:
        'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Time of the creation of the post.' }),
  ),
  event: Schema.optionalKey(
    LocalPostEventSchema.annotate({
      description: 'Event information. Required for topic types `EVENT` and `OFFER`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language of the local post.' }),
  ),
  media: Schema.optionalKey(
    Schema.Array(MediaItemSchema).annotate({
      description:
        'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
    }),
  ),
  offer: Schema.optionalKey(
    LocalPostOfferSchema.annotate({
      description:
        'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
    }),
  ),
  searchUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING']).annotate({
      description:
        'Output only. The state of the post, indicating what part of its lifecycle it is in.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description/body of the local post.' }),
  ),
  topicType: Schema.optionalKey(
    Schema.Literals([
      'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED',
      'STANDARD',
      'EVENT',
      'OFFER',
      'ALERT',
    ]).annotate({
      description: 'Required. The topic type of the post: standard, event, offer, or alert.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time of the last modification of the post made by the user.',
    }),
  ),
}).annotate({
  description:
    'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
})

export type LocalPost = Schema.Schema.Type<typeof LocalPostSchema>

export const ListLocalPostsResponseSchema = Schema.Struct({
  localPosts: Schema.optionalKey(
    Schema.Array(LocalPostSchema).annotate({ description: 'The returned list of local posts.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
    }),
  ),
}).annotate({ description: 'Response message for ListLocalPosts' })

export type ListLocalPostsResponse = Schema.Schema.Type<typeof ListLocalPostsResponseSchema>

export const ListLocationAdminsResponseSchema = Schema.Struct({
  admins: Schema.optionalKey(
    Schema.Array(AdminSchema).annotate({ description: 'A collection of Admin instances.' }),
  ),
}).annotate({ description: 'Response message for AccessControl.ListLocationAdmins.' })

export type ListLocationAdminsResponse = Schema.Schema.Type<typeof ListLocationAdminsResponseSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({ description: 'The locations.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The approximate number of Locations in the list irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ListMediaItemsResponseSchema = Schema.Struct({
  mediaItems: Schema.optionalKey(
    Schema.Array(MediaItemSchema).annotate({ description: 'The returned list of media items.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
    }),
  ),
  totalMediaItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of media items for this location, irrespective of pagination.',
    }),
  ),
}).annotate({ description: 'Response message for Media.ListMediaItems.' })

export type ListMediaItemsResponse = Schema.Schema.Type<typeof ListMediaItemsResponseSchema>

export const QuestionSchema = Schema.Struct({
  author: Schema.optionalKey(
    AuthorSchema.annotate({ description: 'Output only. The author of the question.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the question was written.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
    }),
  ),
  topAnswers: Schema.optionalKey(
    Schema.Array(AnswerSchema).annotate({
      description:
        'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
    }),
  ),
  totalAnswerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The total number of answers posted for this question.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the question was last modified.',
    }),
  ),
  upvoteCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of upvotes for the question.',
    }),
  ),
}).annotate({ description: 'Represents a single question and some of its answers.' })

export type Question = Schema.Schema.Type<typeof QuestionSchema>

export const ListQuestionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
    }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(QuestionSchema).annotate({ description: 'The requested questions,' }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of questions posted for this location across all pages.',
    }),
  ),
}).annotate({ description: 'Response message for QuestionsAndAnswers.ListQuestions' })

export type ListQuestionsResponse = Schema.Schema.Type<typeof ListQuestionsResponseSchema>

export const ListRecommendedGoogleLocationsResponseSchema = Schema.Struct({
  googleLocations: Schema.optionalKey(
    Schema.Array(GoogleLocationSchema).annotate({
      description:
        'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
    }),
  ),
}).annotate({
  description:
    'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
})

export type ListRecommendedGoogleLocationsResponse = Schema.Schema.Type<
  typeof ListRecommendedGoogleLocationsResponseSchema
>

export const ListReviewsResponseSchema = Schema.Struct({
  averageRating: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
    }),
  ),
  reviews: Schema.optionalKey(Schema.Array(ReviewSchema).annotate({ description: 'The reviews.' })),
  totalReviewCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of reviews for this location.',
    }),
  ),
}).annotate({ description: 'Response message for Reviews.ListReviews.' })

export type ListReviewsResponse = Schema.Schema.Type<typeof ListReviewsResponseSchema>

export const ListVerificationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
    }),
  ),
  verifications: Schema.optionalKey(
    Schema.Array(VerificationSchema).annotate({ description: 'List of the verifications.' }),
  ),
}).annotate({ description: 'Response message for Verifications.ListVerifications.' })

export type ListVerificationsResponse = Schema.Schema.Type<typeof ListVerificationsResponseSchema>

export const MetricValueSchema = Schema.Struct({
  dimensionalValues: Schema.optionalKey(
    Schema.Array(DimensionalMetricValueSchema).annotate({
      description: 'Dimensional values for this metric.',
    }),
  ),
  metric: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The metric for which the value applies.' }),
  ),
  totalValue: Schema.optionalKey(
    DimensionalMetricValueSchema.annotate({
      description:
        'The total aggregated value for this metric. Set for the AGGREGATED_TOTAL option.',
    }),
  ),
}).annotate({ description: 'A value for a single Metric from a starting time.' })

export type MetricValue = Schema.Schema.Type<typeof MetricValueSchema>

export const LocalPostMetricsSchema = Schema.Struct({
  localPostName: Schema.optionalKey(Schema.String),
  metricValues: Schema.optionalKey(
    Schema.Array(MetricValueSchema).annotate({
      description: 'A list of values for the requested metrics.',
    }),
  ),
}).annotate({ description: 'All the metrics requested for a Local Post.' })

export type LocalPostMetrics = Schema.Schema.Type<typeof LocalPostMetricsSchema>

export const RegionCountSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of driving-direction requests from this region.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable label for the region.' }),
  ),
  latlng: Schema.optionalKey(LatLngSchema.annotate({ description: 'Center of region.' })),
}).annotate({ description: 'A region with its associated request count.' })

export type RegionCount = Schema.Schema.Type<typeof RegionCountSchema>

export const TopDirectionSourcesSchema = Schema.Struct({
  dayCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of days data is aggregated over.',
    }),
  ),
  regionCounts: Schema.optionalKey(
    Schema.Array(RegionCountSchema).annotate({
      description: 'Regions sorted in descending order by count.',
    }),
  ),
}).annotate({ description: 'Top regions where driving-direction requests originated from.' })

export type TopDirectionSources = Schema.Schema.Type<typeof TopDirectionSourcesSchema>

export const LocationDrivingDirectionMetricsSchema = Schema.Struct({
  locationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location resource name this metric value belongs to.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
    }),
  ),
  topDirectionSources: Schema.optionalKey(
    Schema.Array(TopDirectionSourcesSchema).annotate({
      description:
        'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
    }),
  ),
}).annotate({
  description:
    'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
})

export type LocationDrivingDirectionMetrics = Schema.Schema.Type<
  typeof LocationDrivingDirectionMetricsSchema
>

export const LocationMetricsSchema = Schema.Struct({
  locationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location resource name these values belong to.' }),
  ),
  metricValues: Schema.optionalKey(
    Schema.Array(MetricValueSchema).annotate({
      description: 'A list of values for the requested metrics.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'IANA timezone for the location.' }),
  ),
}).annotate({
  description:
    'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
})

export type LocationMetrics = Schema.Schema.Type<typeof LocationMetricsSchema>

export const NotificationsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The notifications resource name.' }),
  ),
  notificationTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
    }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
    }),
  ),
}).annotate({
  description:
    'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
})

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const PhoneInputSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
    }),
  ),
}).annotate({ description: 'Input for PHONE_CALL/SMS verification.' })

export type PhoneInput = Schema.Schema.Type<typeof PhoneInputSchema>

export const ReportGoogleLocationRequestSchema = Schema.Struct({
  locationGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
    }),
  ),
  reportReasonBadLocation: Schema.optionalKey(
    Schema.Literals([
      'BAD_LOCATION_REASON_UNSPECIFIED',
      'NOT_A_LOCATION',
      'PERMANENTLY_CLOSED',
      'DOES_NOT_EXIST',
      'SPAM',
      'NOT_A_BUSINESS',
      'MOVED',
      'DUPLICATE',
    ]).annotate({
      description:
        'The reason for which the user is reporting this location when the issue is with the location itself.',
    }),
  ),
  reportReasonBadRecommendation: Schema.optionalKey(
    Schema.Literals([
      'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
      'NOT_A_STORE_FRONT',
      'NOT_PART_OF_SUGGESTED_CHAIN',
      'IRRELEVANT',
    ]).annotate({
      description:
        'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
    }),
  ),
  reportReasonElaboration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
    }),
  ),
  reportReasonLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
    }),
  ),
}).annotate({ description: 'Request message for reporting a GoogleLocation.' })

export type ReportGoogleLocationRequest = Schema.Schema.Type<
  typeof ReportGoogleLocationRequestSchema
>

export const ReportLocalPostInsightsRequestSchema = Schema.Struct({
  basicRequest: Schema.optionalKey(
    BasicMetricsRequestSchema.annotate({
      description:
        'A request to include basic metric insights in the report. This request applies to all posts requested.',
    }),
  ),
  localPostNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
    }),
  ),
}).annotate({ description: 'Request message for Insights.ReportLocalPostInsights' })

export type ReportLocalPostInsightsRequest = Schema.Schema.Type<
  typeof ReportLocalPostInsightsRequestSchema
>

export const ReportLocalPostInsightsResponseSchema = Schema.Struct({
  localPostMetrics: Schema.optionalKey(
    Schema.Array(LocalPostMetricsSchema).annotate({
      description: 'One entry per requested post corresponding to this location.',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time zone (IANA timezone IDs, eg, 'Europe/London') of the location.",
    }),
  ),
}).annotate({ description: 'Response message for Insights.ReportLocalPostInsights' })

export type ReportLocalPostInsightsResponse = Schema.Schema.Type<
  typeof ReportLocalPostInsightsResponseSchema
>

export const ReportLocationInsightsRequestSchema = Schema.Struct({
  basicRequest: Schema.optionalKey(
    BasicMetricsRequestSchema.annotate({
      description: 'A request to include basic metric insights in the report.',
    }),
  ),
  drivingDirectionsRequest: Schema.optionalKey(
    DrivingDirectionMetricsRequestSchema.annotate({
      description: 'A request to include insights about driving-direction requests in the report.',
    }),
  ),
  locationNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of locations to fetch insights for, specified by their names.',
    }),
  ),
}).annotate({ description: 'Request message for Insights.ReportLocationInsights.' })

export type ReportLocationInsightsRequest = Schema.Schema.Type<
  typeof ReportLocationInsightsRequestSchema
>

export const ReportLocationInsightsResponseSchema = Schema.Struct({
  locationDrivingDirectionMetrics: Schema.optionalKey(
    Schema.Array(LocationDrivingDirectionMetricsSchema).annotate({
      description: 'A collection of values for driving direction-related metrics.',
    }),
  ),
  locationMetrics: Schema.optionalKey(
    Schema.Array(LocationMetricsSchema).annotate({
      description: 'A collection of metric values by location.',
    }),
  ),
}).annotate({ description: 'Response message for `Insights.ReportLocationInsights`.' })

export type ReportLocationInsightsResponse = Schema.Schema.Type<
  typeof ReportLocationInsightsResponseSchema
>

export const SearchChainsResponseSchema = Schema.Struct({
  chains: Schema.optionalKey(
    Schema.Array(ChainSchema).annotate({
      description:
        'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
    }),
  ),
}).annotate({ description: 'Response message for Locations.SearchChains.' })

export type SearchChainsResponse = Schema.Schema.Type<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description:
        'Location to search for. If provided, will find locations which match the provided location details.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
    }),
  ),
  resultCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
    }),
  ),
}).annotate({ description: 'Request message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsRequest = Schema.Schema.Type<
  typeof SearchGoogleLocationsRequestSchema
>

export const SearchGoogleLocationsResponseSchema = Schema.Struct({
  googleLocations: Schema.optionalKey(
    Schema.Array(GoogleLocationSchema).annotate({
      description:
        'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
    }),
  ),
}).annotate({ description: 'Response message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsResponse = Schema.Schema.Type<
  typeof SearchGoogleLocationsResponseSchema
>

export const StructuredServiceItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of structured service item. The character limit is 300.',
    }),
  ),
  serviceTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
    }),
  ),
}).annotate({
  description:
    'Represents a structured service offered by the merchant. For eg: toilet_installation.',
})

export type StructuredServiceItem = Schema.Schema.Type<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = Schema.Struct({
  freeFormServiceItem: Schema.optionalKey(
    FreeFormServiceItemSchema.annotate({
      description: 'This field will be set case of free-form services data.',
    }),
  ),
  isOffered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. This field decides whether or not the input service is offered by the merchant.',
    }),
  ),
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price.',
    }),
  ),
  structuredServiceItem: Schema.optionalKey(
    StructuredServiceItemSchema.annotate({
      description: 'This field will be set case of structured services data.',
    }),
  ),
}).annotate({
  description:
    'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
})

export type ServiceItem = Schema.Schema.Type<typeof ServiceItemSchema>

export const ServiceListSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
    }),
  ),
  serviceItems: Schema.optionalKey(
    Schema.Array(ServiceItemSchema).annotate({
      description:
        'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
    }),
  ),
}).annotate({ description: 'A service list containing one or more service items.' })

export type ServiceList = Schema.Schema.Type<typeof ServiceListSchema>

export const StartUploadMediaItemDataRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for Media.StartUploadMediaItemData.',
})

export type StartUploadMediaItemDataRequest = Schema.Schema.Type<
  typeof StartUploadMediaItemDataRequestSchema
>

export const TransferLocationRequestSchema = Schema.Struct({
  toAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
    }),
  ),
}).annotate({ description: 'Request message for Locations.TransferLocation.' })

export type TransferLocationRequest = Schema.Schema.Type<typeof TransferLocationRequestSchema>

export const UpsertAnswerRequestSchema = Schema.Struct({
  answer: Schema.optionalKey(AnswerSchema.annotate({ description: 'The new answer.' })),
}).annotate({ description: 'Request message for QuestionsAndAnswers.UpsertAnswer' })

export type UpsertAnswerRequest = Schema.Schema.Type<typeof UpsertAnswerRequestSchema>

export const VerifyLocationRequestSchema = Schema.Struct({
  addressInput: Schema.optionalKey(
    AddressInputSchema.annotate({ description: 'The input for ADDRESS method.' }),
  ),
  context: Schema.optionalKey(
    ServiceBusinessContextSchema.annotate({
      description:
        'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
    }),
  ),
  emailInput: Schema.optionalKey(
    EmailInputSchema.annotate({ description: 'The input for EMAIL method.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP 47 language code representing the language that is to be used for the verification process.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
      'VERIFICATION_METHOD_UNSPECIFIED',
      'ADDRESS',
      'EMAIL',
      'PHONE_CALL',
      'SMS',
      'AUTO',
    ]).annotate({ description: 'Verification method.' }),
  ),
  phoneInput: Schema.optionalKey(
    PhoneInputSchema.annotate({ description: 'The input for PHONE_CALL/SMS method' }),
  ),
}).annotate({ description: 'Request message for Verifications.VerifyLocation.' })

export type VerifyLocationRequest = Schema.Schema.Type<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(
    VerificationSchema.annotate({ description: 'The created verification request.' }),
  ),
}).annotate({ description: 'Response message for Verifications.VerifyLocation.' })

export type VerifyLocationResponse = Schema.Schema.Type<typeof VerifyLocationResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV4AccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountsResponseSchema),
})

export const postV4AccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      primaryOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV4AttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      categoryId: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAttributeMetadataResponseSchema),
})

export const getV4CategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      searchTerm: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBusinessCategoriesResponseSchema),
})

export const getV4CategoriesBatchGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      categoryIds: Schema.optionalKey(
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
      languageCode: Schema.optionalKey(Schema.String),
      regionCode: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetBusinessCategoriesResponseSchema),
})

export const getV4ChainsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      chainDisplayName: Schema.optionalKey(Schema.String),
      resultCount: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchChainsResponseSchema),
})

export const postV4GoogleLocationsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchGoogleLocationsRequestSchema),
  response: Schema.toStandardSchemaV1(SearchGoogleLocationsResponseSchema),
})

export const getV4NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChainSchema),
})

export const putV4NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationsSchema),
  response: Schema.toStandardSchemaV1(NotificationsSchema),
})

export const deleteV4NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV4NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuestionSchema),
  response: Schema.toStandardSchemaV1(QuestionSchema),
})

export const postV4NameLocalPostsReportInsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportLocalPostInsightsRequestSchema),
  response: Schema.toStandardSchemaV1(ReportLocalPostInsightsResponseSchema),
})

export const postV4NameLocationsBatchGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchGetLocationsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchGetLocationsResponseSchema),
})

export const postV4NameLocationsBatchGetReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchGetReviewsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchGetReviewsResponseSchema),
})

export const postV4NameLocationsReportInsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportLocationInsightsRequestSchema),
  response: Schema.toStandardSchemaV1(ReportLocationInsightsResponseSchema),
})

export const putV4NameReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReviewReplySchema),
  response: Schema.toStandardSchemaV1(ReviewReplySchema),
})

export const deleteV4NameReplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AcceptInvitationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameAssociateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssociateLocationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameClearAssociationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClearLocationAssociationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompleteVerificationRequestSchema),
  response: Schema.toStandardSchemaV1(CompleteVerificationResponseSchema),
})

export const postV4NameDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeclineInvitationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameFetchVerificationOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FetchVerificationOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(FetchVerificationOptionsResponseSchema),
})

export const postV4NameFindMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FindMatchingLocationsRequestSchema),
  response: Schema.toStandardSchemaV1(FindMatchingLocationsResponseSchema),
})

export const postV4NameGenerateAccountNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateAccountNumberRequestSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV4NameGetGoogleUpdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGoogleUpdatedLodgingResponseSchema),
})

export const getV4NameGoogleUpdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleUpdatedLocationSchema),
})

export const getV4NameRecommendGoogleLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRecommendedGoogleLocationsResponseSchema),
})

export const postV4NameReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportGoogleLocationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4NameTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferLocationRequestSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const postV4NameVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyLocationRequestSchema),
  response: Schema.toStandardSchemaV1(VerifyLocationResponseSchema),
})

export const getV4ParentAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationAdminsResponseSchema),
})

export const postV4ParentAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdminSchema),
  response: Schema.toStandardSchemaV1(AdminSchema),
})

export const getV4ParentAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAnswersResponseSchema),
})

export const deleteV4ParentAnswersDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV4ParentAnswersUpsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpsertAnswerRequestSchema),
  response: Schema.toStandardSchemaV1(AnswerSchema),
})

export const getV4ParentInsuranceNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInsuranceNetworksResponseSchema),
})

export const getV4ParentInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      targetType: Schema.optionalKey(Schema.Literals(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInvitationsResponseSchema),
})

export const getV4ParentLocalPostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocalPostsResponseSchema),
})

export const postV4ParentLocalPostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocalPostSchema),
  response: Schema.toStandardSchemaV1(LocalPostSchema),
})

export const getV4ParentLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const postV4ParentLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const getV4ParentMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMediaItemsResponseSchema),
})

export const postV4ParentMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MediaItemSchema),
  response: Schema.toStandardSchemaV1(MediaItemSchema),
})

export const getV4ParentMediaCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCustomerMediaItemsResponseSchema),
})

export const postV4ParentMediaStartUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartUploadMediaItemDataRequestSchema),
  response: Schema.toStandardSchemaV1(MediaItemDataRefSchema),
})

export const getV4ParentQuestionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      answersPerQuestion: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListQuestionsResponseSchema),
})

export const postV4ParentQuestionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuestionSchema),
  response: Schema.toStandardSchemaV1(QuestionSchema),
})

export const getV4ParentReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReviewsResponseSchema),
})

export const getV4ParentVerificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVerificationsResponseSchema),
})
