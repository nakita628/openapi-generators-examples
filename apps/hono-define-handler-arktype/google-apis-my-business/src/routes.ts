import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptInvitationRequestSchema = type({}).describe(
  'Request message for AccessControl.AcceptInvitation.',
)

export type AcceptInvitationRequest = typeof AcceptInvitationRequestSchema.infer

export const AccessibilitySchema = type({
  'mobilityAccessible?': type('boolean').describe(
    'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
  ),
  'mobilityAccessibleElevator?': type('boolean').describe(
    'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
  ),
  'mobilityAccessibleElevatorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible elevator exception.'),
  'mobilityAccessibleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible exception.'),
  'mobilityAccessibleParking?': type('boolean').describe(
    'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
  ),
  'mobilityAccessibleParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible parking exception.'),
  'mobilityAccessiblePool?': type('boolean').describe(
    'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
  ),
  'mobilityAccessiblePoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility accessible pool exception.'),
}).describe(
  'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
)

export type Accessibility = typeof AccessibilitySchema.infer

export const PostalAddressSchema = type({
  'addressLines?': type('string[]').describe(
    'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
  ),
  'administrativeArea?': type('string').describe(
    'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
  ),
  'languageCode?': type('string').describe(
    'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
  ),
  'locality?': type('string').describe(
    'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
  ),
  'organization?': type('string').describe(
    'Optional. The name of the organization at the address.',
  ),
  'postalCode?': type('string').describe(
    'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
  ),
  'recipients?': type('string[]').describe(
    'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
  ),
  'regionCode?': type('string').describe(
    'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
  ),
  'sortingCode?': type('string').describe(
    'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
  ),
  'sublocality?': type('string').describe(
    'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
  ),
}).describe(
  'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
)

export type PostalAddress = typeof PostalAddressSchema.infer

export const OrganizationInfoSchema = type({
  'phoneNumber?': type('string').describe('The contact number for the organization.'),
  'postalAddress?': PostalAddressSchema.describe('The postal address for the account.'),
  'registeredDomain?': type('string').describe('The registered domain for the account.'),
}).describe('Additional Info stored for an organization.')

export type OrganizationInfo = typeof OrganizationInfoSchema.infer

export const AccountStateSchema = type({
  'status?': type(
    "'ACCOUNT_STATUS_UNSPECIFIED' | 'VERIFIED' | 'UNVERIFIED' | 'VERIFICATION_REQUESTED'",
  ).describe(
    'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
  ),
}).describe(
  'Indicates status of the account, such as whether the account has been verified by Google.',
)

export type AccountState = typeof AccountStateSchema.infer

export const AccountSchema = type({
  'accountName?': type('string').describe(
    'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
  ),
  'accountNumber?': type('string').describe('Account reference number if provisioned.'),
  'name?': type('string').describe('The resource name, in the format `accounts/{account_id}`.'),
  'organizationInfo?': OrganizationInfoSchema.describe(
    'Additional info for an organization. This is populated only for an organization account.',
  ),
  'permissionLevel?': type(
    "'PERMISSION_LEVEL_UNSPECIFIED' | 'OWNER_LEVEL' | 'MEMBER_LEVEL'",
  ).describe('Output only. Specifies the PermissionLevel the caller has for this account.'),
  'role?': type(
    "'ACCOUNT_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
  ).describe('Output only. Specifies the AccountRole the caller has for this account.'),
  'state?': AccountStateSchema.describe('Output only. Indicates the AccountState of this account.'),
  'type?': type(
    "'ACCOUNT_TYPE_UNSPECIFIED' | 'PERSONAL' | 'LOCATION_GROUP' | 'USER_GROUP' | 'ORGANIZATION'",
  ).describe('Output only. Specifies the AccountType of this account.'),
}).describe(
  "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
)

export type Account = typeof AccountSchema.infer

export const ActivitiesSchema = type({
  'beachAccess?': type('boolean').describe(
    "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
  ),
  'beachAccessException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach access exception.'),
  'beachFront?': type('boolean').describe(
    'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
  ),
  'beachFrontException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach front exception.'),
  'bicycleRental?': type('boolean').describe(
    'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
  ),
  'bicycleRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bicycle rental exception.'),
  'boutiqueStores?': type('boolean').describe(
    'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
  ),
  'boutiqueStoresException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Boutique stores exception.'),
  'casino?': type('boolean').describe(
    'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
  ),
  'casinoException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Casino exception.'),
  'freeBicycleRental?': type('boolean').describe(
    'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
  ),
  'freeBicycleRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free bicycle rental exception.'),
  'freeWatercraftRental?': type('boolean').describe(
    'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
  ),
  'freeWatercraftRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free Watercraft rental exception.'),
  'gameRoom?': type('boolean').describe(
    'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
  ),
  'gameRoomException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Game room exception.'),
  'golf?': type('boolean').describe(
    'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
  ),
  'golfException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Golf exception.'),
  'horsebackRiding?': type('boolean').describe(
    'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
  ),
  'horsebackRidingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Horseback riding exception.'),
  'nightclub?': type('boolean').describe(
    'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
  ),
  'nightclubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Nightclub exception.'),
  'privateBeach?': type('boolean').describe(
    'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
  ),
  'privateBeachException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private beach exception.'),
  'scuba?': type('boolean').describe(
    'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
  ),
  'scubaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Scuba exception.'),
  'snorkeling?': type('boolean').describe(
    'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
  ),
  'snorkelingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Snorkeling exception.'),
  'tennis?': type('boolean').describe(
    'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
  ),
  'tennisException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tennis exception.'),
  'waterSkiing?': type('boolean').describe(
    'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
  ),
  'waterSkiingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water skiing exception.'),
  'watercraftRental?': type('boolean').describe(
    'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
  ),
  'watercraftRentalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Watercraft rental exception.'),
}).describe('Amenities and features related to leisure and play.')

export type Activities = typeof ActivitiesSchema.infer

export const AdWordsLocationExtensionsSchema = type({
  'adPhone?': type('string').describe(
    "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
  ),
}).describe('Additional information that is surfaced in AdWords.')

export type AdWordsLocationExtensions = typeof AdWordsLocationExtensionsSchema.infer

export const AddressInputSchema = type({
  'mailerContactName?': type('string').describe('Contact name the mail should be sent to.'),
}).describe('Input for ADDRESS verification.')

export type AddressInput = typeof AddressInputSchema.infer

export const AddressVerificationDataSchema = type({
  'address?': PostalAddressSchema.describe('Address that a postcard can be sent to.'),
  'businessName?': type('string').describe("Merchant's business name."),
}).describe('Display data for verifications through postcard.')

export type AddressVerificationData = typeof AddressVerificationDataSchema.infer

export const AdminSchema = type({
  'adminName?': type('string').describe(
    "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
  ),
  'name?': type('string').describe(
    'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
  ),
  'pendingInvitation?': type('boolean').describe(
    'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
  ),
  'role?': type(
    "'ADMIN_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
  ).describe(
    'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
  ),
}).describe('An administrator of an Account or a Location.')

export type Admin = typeof AdminSchema.infer

export const AuthorSchema = type({
  'displayName?': type('string').describe('The display name of the user'),
  'profilePhotoUrl?': type('string').describe('The profile photo URL of the user.'),
  'type?': type("'AUTHOR_TYPE_UNSPECIFIED' | 'REGULAR_USER' | 'LOCAL_GUIDE' | 'MERCHANT'").describe(
    'The type of user the author is.',
  ),
}).describe('Represents the author of a question or answer')

export type Author = typeof AuthorSchema.infer

export const AnswerSchema = type({
  'author?': AuthorSchema.describe('Output only. The author of the answer.'),
  'createTime?': type('string').describe(
    'Output only. The timestamp for when the answer was written.',
  ),
  'name?': type('string').describe(
    'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
  ),
  'text?': type('string').describe(
    'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp for when the answer was last modified.',
  ),
  'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of upvotes for the answer.',
  ),
}).describe('Represents an answer to a question')

export type Answer = typeof AnswerSchema.infer

export const AssociateLocationRequestSchema = type({
  'placeId?': type('string').describe(
    'The association to establish. If not set, it indicates no match.',
  ),
}).describe('Request message for Locations.AssociateLocationRequest.')

export type AssociateLocationRequest = typeof AssociateLocationRequestSchema.infer

export const RepeatedEnumAttributeValueSchema = type({
  'setValues?': type('string[]').describe('Enum values that are set.'),
  'unsetValues?': type('string[]').describe('Enum values that are unset.'),
}).describe(
  'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
)

export type RepeatedEnumAttributeValue = typeof RepeatedEnumAttributeValueSchema.infer

export const UrlAttributeValueSchema = type({
  'url?': type('string').describe('The URL.'),
}).describe('Values for an attribute with a `value_type` of URL.')

export type UrlAttributeValue = typeof UrlAttributeValueSchema.infer

export const AttributeSchema = type({
  'attributeId?': type('string').describe(
    'The ID of the attribute. Attribute IDs are provided by Google.',
  ),
  'repeatedEnumValue?': RepeatedEnumAttributeValueSchema.describe(
    'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
  ),
  'urlValues?': type(UrlAttributeValueSchema)
    .array()
    .describe(
      'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
    ),
  'valueType?': type(
    "'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED' | 'BOOL' | 'ENUM' | 'URL' | 'REPEATED_ENUM'",
  ).describe(
    'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
  ),
  'values?': type('unknown[]').describe(
    'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
  ),
}).describe(
  'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
)

export type Attribute = typeof AttributeSchema.infer

export const AttributeValueMetadataSchema = type({
  'displayName?': type('string').describe(
    'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
  ),
  'value?': type('unknown').describe('The attribute value.'),
}).describe('Metadata for supported attribute values.')

export type AttributeValueMetadata = typeof AttributeValueMetadataSchema.infer

export const AttributeMetadataSchema = type({
  'attributeId?': type('string').describe('The ID of the attribute.'),
  'displayName?': type('string').describe(
    'The localized display name for the attribute, if available; otherwise, the English display name.',
  ),
  'groupDisplayName?': type('string').describe(
    'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
  ),
  'isDeprecated?': type('boolean').describe(
    'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
  ),
  'isRepeatable?': type('boolean').describe(
    'If true, the attribute supports multiple values. If false, only a single value should be provided.',
  ),
  'valueMetadata?': type(AttributeValueMetadataSchema)
    .array()
    .describe(
      'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
    ),
  'valueType?': type(
    "'ATTRIBUTE_VALUE_TYPE_UNSPECIFIED' | 'BOOL' | 'ENUM' | 'URL' | 'REPEATED_ENUM'",
  ).describe(
    'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
  ),
}).describe(
  'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
)

export type AttributeMetadata = typeof AttributeMetadataSchema.infer

export const AttributionSchema = type({
  'profileName?': type('string').describe('The user name to attribute the media item to.'),
  'profilePhotoUrl?': type('string').describe(
    "URL of the attributed user's profile photo thumbnail.",
  ),
  'profileUrl?': type('string').describe(
    "The URL of the attributed user's Google Maps profile page.",
  ),
  'takedownUrl?': type('string').describe(
    'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
  ),
}).describe(
  "Attribution information for customer media items, such as the contributor's name and profile picture.",
)

export type Attribution = typeof AttributionSchema.infer

export const MetricRequestSchema = type({
  'metric?': type(
    "'METRIC_UNSPECIFIED' | 'ALL' | 'QUERIES_DIRECT' | 'QUERIES_INDIRECT' | 'QUERIES_CHAIN' | 'VIEWS_MAPS' | 'VIEWS_SEARCH' | 'ACTIONS_WEBSITE' | 'ACTIONS_PHONE' | 'ACTIONS_DRIVING_DIRECTIONS' | 'PHOTOS_VIEWS_MERCHANT' | 'PHOTOS_VIEWS_CUSTOMERS' | 'PHOTOS_COUNT_MERCHANT' | 'PHOTOS_COUNT_CUSTOMERS' | 'LOCAL_POST_VIEWS_SEARCH' | 'LOCAL_POST_ACTIONS_CALL_TO_ACTION'",
  ).describe('The requested metric.'),
  'options?': type(
    "'METRIC_OPTION_UNSPECIFIED' | 'AGGREGATED_TOTAL' | 'AGGREGATED_DAILY' | 'BREAKDOWN_DAY_OF_WEEK' | 'BREAKDOWN_HOUR_OF_DAY'",
  )
    .array()
    .describe('How the values should appear when returned.'),
}).describe(
  'A request to return values for one metric and the options for how those values should be returned.',
)

export type MetricRequest = typeof MetricRequestSchema.infer

export const TimeRangeSchema = type({
  'endTime?': type('string').describe('Epoch timestamp for the end of the range (exclusive).'),
  'startTime?': type('string').describe('Epoch timestamp for the start of the range (inclusive).'),
}).describe(
  'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
)

export type TimeRange = typeof TimeRangeSchema.infer

export const BasicMetricsRequestSchema = type({
  'metricRequests?': type(MetricRequestSchema)
    .array()
    .describe(
      'A collection of metrics to return values for including the options for how the data should be returned.',
    ),
  'timeRange?': TimeRangeSchema.describe(
    'The range to gather metrics for. The maximum range is 18 months from the request date. In some cases, the data may still be missing for days close to the request date. Missing data will be specified in the `metricValues` in the response.',
  ),
}).describe('A request for basic metric insights.')

export type BasicMetricsRequest = typeof BasicMetricsRequestSchema.infer

export const MoreHoursTypeSchema = type({
  'displayName?': type('string').describe(
    'Output only. The human-readable English display name for the hours type.',
  ),
  'hoursTypeId?': type('string').describe(
    'Output only. A stable ID provided by Google for this hours type.',
  ),
  'localizedDisplayName?': type('string').describe(
    'Output only. The human-readable localized display name for the hours type.',
  ),
}).describe('More hours types that a business can offers, in addition to its regular hours.')

export type MoreHoursType = typeof MoreHoursTypeSchema.infer

export const ServiceTypeSchema = type({
  'displayName?': type('string').describe(
    'Output only. The human-readable display name for the service type.',
  ),
  'serviceTypeId?': type('string').describe(
    'Output only. A stable ID (provided by Google) for this service type.',
  ),
}).describe('A message describing a service type that the business offers.')

export type ServiceType = typeof ServiceTypeSchema.infer

export const CategorySchema = type({
  'categoryId?': type('string').describe(
    '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
  ),
  'displayName?': type('string').describe(
    '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
  ),
  'moreHoursTypes?': type(MoreHoursTypeSchema)
    .array()
    .describe('Output only. More hours types that are available for this business category.'),
  'serviceTypes?': type(ServiceTypeSchema)
    .array()
    .describe(
      '@OutputOnly. A list of all the service types that are available for this business category.',
    ),
}).describe(
  'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
)

export type Category = typeof CategorySchema.infer

export const BatchGetBusinessCategoriesResponseSchema = type({
  'categories?': type(CategorySchema)
    .array()
    .describe(
      'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
    ),
}).describe('Response message for BusinessCategories.BatchGetBusinessCategories.')

export type BatchGetBusinessCategoriesResponse =
  typeof BatchGetBusinessCategoriesResponseSchema.infer

export const BatchGetLocationsRequestSchema = type({
  'locationNames?': type('string[]').describe(
    'A collection of locations to fetch, specified by their names.',
  ),
}).describe('Request message for Locations.BatchGetLocations.')

export type BatchGetLocationsRequest = typeof BatchGetLocationsRequestSchema.infer

export const LatLngSchema = type({
  'latitude?': type('number').describe(
    'The latitude in degrees. It must be in the range [-90.0, +90.0].',
  ),
  'longitude?': type('number').describe(
    'The longitude in degrees. It must be in the range [-180.0, +180.0].',
  ),
}).describe(
  'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
)

export type LatLng = typeof LatLngSchema.infer

export const LocationKeySchema = type({
  'explicitNoPlaceId?': type('boolean').describe(
    'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
  ),
  'placeId?': type('string').describe(
    'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
  ),
  'plusPageId?': type('string').describe(
    'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
  ),
  'requestId?': type('string').describe(
    'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
  ),
}).describe('Alternate/surrogate key references for a location.')

export type LocationKey = typeof LocationKeySchema.infer

export const LocationStateSchema = type({
  'canDelete?': type('boolean').describe(
    'Output only. Indicates whether the location can be deleted using the Google My Business API.',
  ),
  'canHaveFoodMenus?': type('boolean').describe(
    'Output only. Indicates if the listing is eligible for food menu.',
  ),
  'canModifyServiceList?': type('boolean').describe(
    'Output only. Indicates if the listing can modify a ServiceList.',
  ),
  'canOperateHealthData?': type('boolean').describe(
    'Output only. Indicates whether the location can operate on Health data.',
  ),
  'canOperateLodgingData?': type('boolean').describe(
    'Output only. Indicates whether the location can operate on Lodging data.',
  ),
  'canUpdate?': type('boolean').describe(
    'Output only. Indicates whether the location can be updated.',
  ),
  'hasPendingEdits?': type('boolean').describe(
    "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
  ),
  'hasPendingVerification?': type('boolean').describe(
    'Output only. Indicates whether the location has pending verification requests.',
  ),
  'isDisabled?': type('boolean').describe(
    'Output only. Indicates whether the location is disabled.',
  ),
  'isDisconnected?': type('boolean').describe(
    'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
  ),
  'isDuplicate?': type('boolean').describe(
    'Output only. Indicates whether the location is a duplicate of another location.',
  ),
  'isGoogleUpdated?': type('boolean').describe(
    'Output only. Indicates whether the place ID associated with this location has updates.',
  ),
  'isLocalPostApiDisabled?': type('boolean').describe(
    'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
  ),
  'isPendingReview?': type('boolean').describe(
    'Output only. Indicates whether the review of the location is pending.',
  ),
  'isPublished?': type('boolean').describe(
    'Output only. Indicates whether the location is published.',
  ),
  'isSuspended?': type('boolean').describe(
    'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
  ),
  'isVerified?': type('boolean').describe(
    'Output only. Indicates whether the location is verified.',
  ),
  'needsReverification?': type('boolean').describe(
    'Output only. Indicates whether the location requires reverification.',
  ),
}).describe(
  'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
)

export type LocationState = typeof LocationStateSchema.infer

export const DuplicateSchema = type({
  'access?': type("'ACCESS_UNSPECIFIED' | 'ACCESS_UNKNOWN' | 'ALLOWED' | 'INSUFFICIENT'").describe(
    'Indicates whether the user has access to the location it duplicates.',
  ),
  'locationName?': type('string').describe(
    'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
  ),
  'placeId?': type('string').describe('The place ID of the location that this duplicates.'),
}).describe('Information about the location that this location duplicates.')

export type Duplicate = typeof DuplicateSchema.infer

export const MetadataSchema = type({
  'duplicate?': DuplicateSchema.describe(
    'Information about the location that this location duplicates. Only present when `location_state.is_duplicate` is true. Deprecated: We are no longer supporting detailed information for duplicates.',
  ),
  'mapsUrl?': type('string').describe('A link to the location on Maps.'),
  'newReviewUrl?': type('string').describe(
    'A link to the page on Google Search where a customer can leave a review for the location.',
  ),
}).describe('Additional non-user-editable information about the location.')

export type Metadata = typeof MetadataSchema.infer

export const TimePeriodSchema = type({
  'closeDay?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Indicates the day of the week this period ends on.'),
  'closeTime?': type('string').describe(
    'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
  ),
  'openDay?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Indicates the day of the week this period starts on.'),
  'openTime?': type('string').describe(
    'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
  ),
}).describe(
  'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
)

export type TimePeriod = typeof TimePeriodSchema.infer

export const MoreHoursSchema = type({
  'hoursTypeId?': type('string').describe(
    'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
  ),
  'periods?': type(TimePeriodSchema)
    .array()
    .describe(
      'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
    ),
}).describe('The time periods during which a location is open for certain types of business.')

export type MoreHours = typeof MoreHoursSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
)

export type Date = typeof DateSchema.infer

export const OpenInfoSchema = type({
  'canReopen?': type('boolean').describe(
    'Output only. Indicates whether this business is eligible for re-open.',
  ),
  'openingDate?': DateSchema.describe(
    'The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
  ),
  'status?': type(
    "'OPEN_FOR_BUSINESS_UNSPECIFIED' | 'OPEN' | 'CLOSED_PERMANENTLY' | 'CLOSED_TEMPORARILY'",
  ).describe(
    'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
  ),
}).describe('Information related to the opening state of the business.')

export type OpenInfo = typeof OpenInfoSchema.infer

export const LabelSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the price list, section, or item.',
  ),
  'displayName?': type('string').describe(
    'Required. Display name for the price list, section, or item.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
  ),
}).describe('Label to be used when displaying the price list, section, or item.')

export type Label = typeof LabelSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type Money = typeof MoneySchema.infer

export const ItemSchema = type({
  'itemId?': type('string').describe(
    'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
  ),
  'labels?': type(LabelSchema)
    .array()
    .describe(
      'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
    ),
  'price?': MoneySchema.describe('Optional. Price of the item.'),
}).describe(
  'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
)

export type Item = typeof ItemSchema.infer

export const SectionSchema = type({
  'items?': type(ItemSchema)
    .array()
    .describe('Items that are contained within this section of the price list.'),
  'labels?': type(LabelSchema)
    .array()
    .describe(
      'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
    ),
  'sectionId?': type('string').describe(
    'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
  ),
  'sectionType?': type("'SECTION_TYPE_UNSPECIFIED' | 'FOOD' | 'SERVICES'").describe(
    'Optional. Type of the current price list section. Default value is FOOD.',
  ),
}).describe('A section of the price list containing one or more items.')

export type Section = typeof SectionSchema.infer

export const PriceListSchema = type({
  'labels?': type(LabelSchema)
    .array()
    .describe('Required. Language-tagged labels for the price list.'),
  'priceListId?': type('string').describe(
    'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
  ),
  'sections?': type(SectionSchema)
    .array()
    .describe(
      'Required. Sections for this price list. Each price list must contain at least one section.',
    ),
  'sourceUrl?': type('string').describe(
    'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
  ),
}).describe(
  'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
)

export type PriceList = typeof PriceListSchema.infer

export const ProfileSchema = type({
  'description?': type('string').describe(
    'Description of the location in your own voice, not editable by anyone else.',
  ),
}).describe("All information pertaining to the location's profile.")

export type Profile = typeof ProfileSchema.infer

export const BusinessHoursSchema = type({
  'periods?': type(TimePeriodSchema)
    .array()
    .describe(
      'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
    ),
}).describe(
  'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
)

export type BusinessHours = typeof BusinessHoursSchema.infer

export const RelationshipDataSchema = type({
  'parentChain?': type('string').describe(
    'The resource name of the Chain that this location is member of. How to find Chain ID',
  ),
}).describe('Information of all parent and children locations related to this one.')

export type RelationshipData = typeof RelationshipDataSchema.infer

export const PlaceInfoSchema = type({
  'name?': type('string').describe(
    'The localized name of the place. For example, `Scottsdale, AZ`.',
  ),
  'placeId?': type('string').describe(
    'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
  ),
}).describe("Defines an area that's represented by a place ID.")

export type PlaceInfo = typeof PlaceInfoSchema.infer

export const PlacesSchema = type({
  'placeInfos?': type(PlaceInfoSchema)
    .array()
    .describe('The areas represented by place IDs. Limited to a maximum of 20 places.'),
}).describe('Defines the union of areas represented by a set of places.')

export type Places = typeof PlacesSchema.infer

export const PointRadiusSchema = type({
  'latlng?': LatLngSchema.describe(
    'The latitude/longitude that specifies the center of an area defined by the radius.',
  ),
  'radiusKm?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The distance in kilometers of the area around the point.'),
}).describe('A radius around a particular point (latitude/longitude).')

export type PointRadius = typeof PointRadiusSchema.infer

export const ServiceAreaBusinessSchema = type({
  'businessType?': type(
    "'BUSINESS_TYPE_UNSPECIFIED' | 'CUSTOMER_LOCATION_ONLY' | 'CUSTOMER_AND_BUSINESS_LOCATION'",
  ).describe('Indicates the type of the service area business.'),
  'places?': PlacesSchema.describe(
    'The area that this business serves defined through a set of places.',
  ),
  'radius?': PointRadiusSchema.describe(
    'Output only. The area that this business serves centered around a point.',
  ),
}).describe(
  "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
)

export type ServiceAreaBusiness = typeof ServiceAreaBusinessSchema.infer

export const SpecialHourPeriodSchema = type({
  'closeTime?': type('string').describe(
    'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
  ),
  'endDate?': DateSchema.describe(
    'The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
  ),
  'isClosed?': type('boolean').describe(
    'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
  ),
  'openTime?': type('string').describe(
    'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
  ),
  'startDate?': DateSchema.describe('The calendar date this special hour period starts on.'),
}).describe(
  "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
)

export type SpecialHourPeriod = typeof SpecialHourPeriodSchema.infer

export const SpecialHoursSchema = type({
  'specialHourPeriods?': type(SpecialHourPeriodSchema)
    .array()
    .describe("A list of exceptions to the business's regular hours."),
}).describe(
  "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
)

export type SpecialHours = typeof SpecialHoursSchema.infer

export const LocationSchema = type({
  'adWordsLocationExtensions?': AdWordsLocationExtensionsSchema.describe(
    'Additional information that is surfaced in AdWords.',
  ),
  'additionalCategories?': type(CategorySchema)
    .array()
    .describe(
      "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
    ),
  'additionalPhones?': type('string[]').describe(
    'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
  ),
  'address?': PostalAddressSchema.describe(
    'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
  ),
  'attributes?': type(AttributeSchema).array().describe('Attributes for this location.'),
  'labels?': type('string[]').describe(
    'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
  ),
  'languageCode?': type('string').describe(
    'The language of the location. Set during creation and not updateable.',
  ),
  'latlng?': LatLngSchema.describe(
    'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
  ),
  'locationKey?': LocationKeySchema.describe(
    'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
  ),
  'locationName?': type('string').describe(
    'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
  ),
  'locationState?': LocationStateSchema.describe(
    'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
  ),
  'metadata?': MetadataSchema.describe('Output Only. Additional non-user-editable information.'),
  'moreHours?': type(MoreHoursSchema)
    .array()
    .describe("More hours for a business's different departments or specific customers."),
  'name?': type('string').describe(
    'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
  ),
  'openInfo?': OpenInfoSchema.describe(
    'A flag that indicates whether the location is currently open for business.',
  ),
  'priceLists?': type(PriceListSchema)
    .array()
    .describe('Price list information for this location.'),
  'primaryCategory?': CategorySchema.describe(
    'Category that best describes the core business this location engages in.',
  ),
  'primaryPhone?': type('string').describe(
    'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
  ),
  'profile?': ProfileSchema.describe(
    'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
  ),
  'regularHours?': BusinessHoursSchema.describe('Operating hours for the business.'),
  'relationshipData?': RelationshipDataSchema.describe(
    'All locations and chain related to this one.',
  ),
  'serviceArea?': ServiceAreaBusinessSchema.describe(
    "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
  ),
  'specialHours?': SpecialHoursSchema.describe(
    'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
  ),
  'storeCode?': type('string').describe(
    'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
  ),
  'websiteUrl?': type('string').describe(
    'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
  ),
}).describe(
  'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
)

export type Location = typeof LocationSchema.infer

export const BatchGetLocationsResponseSchema = type({
  'locations?': type(LocationSchema).array().describe('A collection of locations.'),
}).describe('Response message for Locations.BatchGetLocations.')

export type BatchGetLocationsResponse = typeof BatchGetLocationsResponseSchema.infer

export const BatchGetReviewsRequestSchema = type({
  'ignoreRatingOnlyReviews?': type('boolean').describe('Whether to ignore rating-only reviews.'),
  'locationNames?': type('string[]').describe(
    'A collection of locations to fetch reviews for, specified by their names.',
  ),
  'orderBy?': type('string').describe(
    'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many reviews to fetch per page. The default value is 200.',
  ),
  'pageToken?': type('string').describe('If specified, it fetches the next page of reviews.'),
}).describe('Request message for Reviews.BatchGetReviews.')

export type BatchGetReviewsRequest = typeof BatchGetReviewsRequestSchema.infer

export const ReviewReplySchema = type({
  'comment?': type('string').describe(
    'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp for when the reply was last modified.',
  ),
}).describe("Represents the location owner/manager's reply to a review.")

export type ReviewReply = typeof ReviewReplySchema.infer

export const ReviewerSchema = type({
  'displayName?': type('string').describe(
    "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
  ),
  'isAnonymous?': type('boolean').describe(
    'Indicates whether the reviewer has opted to remain anonymous.',
  ),
  'profilePhotoUrl?': type('string').describe(
    'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
  ),
}).describe('Represents the author of the review.')

export type Reviewer = typeof ReviewerSchema.infer

export const ReviewSchema = type({
  'comment?': type('string').describe('The body of the review as plain text with markups.'),
  'createTime?': type('string').describe('The timestamp for when the review was written.'),
  'name?': type('string').describe(
    'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
  ),
  'reviewId?': type('string').describe('The encrypted unique identifier.'),
  'reviewReply?': ReviewReplySchema.describe(
    "The owner/manager of this location's reply to this review.",
  ),
  'reviewer?': ReviewerSchema.describe('The author of the review.'),
  'starRating?': type(
    "'STAR_RATING_UNSPECIFIED' | 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE'",
  ).describe('The star rating of the review.'),
  'updateTime?': type('string').describe('The timestamp for when the review was last modified.'),
}).describe('Output only. Represents a review for a location.')

export type Review = typeof ReviewSchema.infer

export const LocationReviewSchema = type({
  'name?': type('string').describe('Location resource name.'),
  'review?': ReviewSchema.describe('A review for the location.'),
}).describe('Represents a review with location information.')

export type LocationReview = typeof LocationReviewSchema.infer

export const BatchGetReviewsResponseSchema = type({
  'locationReviews?': type(LocationReviewSchema)
    .array()
    .describe('Reviews with location information.'),
  'nextPageToken?': type('string').describe(
    'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
  ),
}).describe('Response message for Reviews.BatchGetReviews.')

export type BatchGetReviewsResponse = typeof BatchGetReviewsResponseSchema.infer

export const BusinessSchema = type({
  'businessCenter?': type('boolean').describe(
    'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
  ),
  'businessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Business center exception.'),
  'meetingRooms?': type('boolean').describe(
    'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
  ),
  'meetingRoomsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Meeting rooms count. The number of meeting rooms at the property.'),
  'meetingRoomsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Meeting rooms count exception.'),
  'meetingRoomsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Meeting rooms exception.'),
}).describe('Features of the property of specific interest to the business traveler.')

export type Business = typeof BusinessSchema.infer

export const CallToActionSchema = type({
  'actionType?': type(
    "'ACTION_TYPE_UNSPECIFIED' | 'BOOK' | 'ORDER' | 'SHOP' | 'LEARN_MORE' | 'SIGN_UP' | 'GET_OFFER' | 'CALL'",
  ).describe('The type of action that will be performed.'),
  'url?': type('string').describe(
    'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
  ),
}).describe('An action that is performed when the user clicks through the post')

export type CallToAction = typeof CallToActionSchema.infer

export const CaloriesFactSchema = type({
  'lowerAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Lower amount of calories',
  ),
  'unit?': type("'ENERGY_UNIT_UNSPECIFIED' | 'CALORIE' | 'JOULE'").describe(
    'Required. Unit of the given calories information.',
  ),
  'upperAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Upper amount of calories',
  ),
}).describe(
  'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
)

export type CaloriesFact = typeof CaloriesFactSchema.infer

export const ChainNameSchema = type({
  'displayName?': type('string').describe('The display name for this chain.'),
  'languageCode?': type('string').describe('The BCP 47 code of language of the name.'),
}).describe('Name to be used when displaying the chain.')

export type ChainName = typeof ChainNameSchema.infer

export const ChainUrlSchema = type({
  'url?': type('string').describe('The url for this chain.'),
}).describe('Url to be used when displaying the chain.')

export type ChainUrl = typeof ChainUrlSchema.infer

export const ChainSchema = type({
  'chainNames?': type(ChainNameSchema).array().describe('Names of the chain.'),
  'locationCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of locations that are part of this chain.',
  ),
  'name?': type('string').describe(
    "The chain's resource name, in the format `chains/{chain_place_id}`.",
  ),
  'websites?': type(ChainUrlSchema).array().describe('Websites of the chain.'),
}).describe("A chain is a brand that your business's locations can be affiliated with.")

export type Chain = typeof ChainSchema.infer

export const ClearLocationAssociationRequestSchema = type({}).describe(
  'Request message for Locations.ClearLocationAssociationRequest.',
)

export type ClearLocationAssociationRequest = typeof ClearLocationAssociationRequestSchema.infer

export const CompleteVerificationRequestSchema = type({
  'pin?': type('string').describe(
    'PIN code received by the merchant to complete the verification.',
  ),
}).describe('Request message for Verifications.CompleteVerificationAction.')

export type CompleteVerificationRequest = typeof CompleteVerificationRequestSchema.infer

export const VerificationSchema = type({
  'createTime?': type('string').describe('The timestamp when the verification is requested.'),
  'method?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO'",
  ).describe('The method of the verification.'),
  'name?': type('string').describe('Resource name of the verification.'),
  'state?': type("'VERIFICATION_STATE_UNSPECIFIED' | 'PENDING' | 'COMPLETED' | 'FAILED'").describe(
    'The state of the verification.',
  ),
}).describe('A verification represents a verification attempt on a location.')

export type Verification = typeof VerificationSchema.infer

export const CompleteVerificationResponseSchema = type({
  'verification?': VerificationSchema.describe('The completed verification.'),
}).describe('Response message for Verifications.CompleteVerificationAction.')

export type CompleteVerificationResponse = typeof CompleteVerificationResponseSchema.infer

export const ConnectivitySchema = type({
  'freeWifi?': type('boolean').describe('Free wifi. The hotel offers guests wifi for free.'),
  'freeWifiException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free wifi exception.'),
  'publicAreaWifiAvailable?': type('boolean').describe(
    'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
  ),
  'publicAreaWifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Public area wifi available exception.'),
  'publicInternetTerminal?': type('boolean').describe(
    'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
  ),
  'publicInternetTerminalException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Public internet terminal exception.'),
  'wifiAvailable?': type('boolean').describe(
    'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
  ),
  'wifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wifi available exception.'),
}).describe(
  'The ways in which the property provides guests with the ability to access the internet.',
)

export type Connectivity = typeof ConnectivitySchema.infer

export const DeclineInvitationRequestSchema = type({}).describe(
  'Request message for AccessControl.DeclineInvitation.',
)

export type DeclineInvitationRequest = typeof DeclineInvitationRequestSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const TimeDimensionSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe(
    'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
  ),
  'timeOfDay?': TimeOfDaySchema.describe(
    'The hour of the day (0 to 23) this value corresponds to. Set for BREAKDOWN_HOUR_OF_DAY option.',
  ),
  'timeRange?': TimeRangeSchema.describe(
    'The range of time this value covers. Set for AGGREGATED_TOTAL and AGGREGATED_DAILY options.',
  ),
}).describe('The dimension for which data is divided over.')

export type TimeDimension = typeof TimeDimensionSchema.infer

export const DimensionalMetricValueSchema = type({
  'metricOption?': type(
    "'METRIC_OPTION_UNSPECIFIED' | 'AGGREGATED_TOTAL' | 'AGGREGATED_DAILY' | 'BREAKDOWN_DAY_OF_WEEK' | 'BREAKDOWN_HOUR_OF_DAY'",
  ).describe('The option that requested this dimensional value.'),
  'timeDimension?': TimeDimensionSchema.describe('The dimension for the value.'),
  'value?': type('string').describe(
    'The value. If no value is set, then the requested data is missing.',
  ),
}).describe('A value for a single metric with a given time dimension.')

export type DimensionalMetricValue = typeof DimensionalMetricValueSchema.infer

export const DimensionsSchema = type({
  'heightPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the media item, in pixels.',
  ),
  'widthPixels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the media item, in pixels.',
  ),
}).describe('Dimensions of the media item.')

export type Dimensions = typeof DimensionsSchema.infer

export const DrivingDirectionMetricsRequestSchema = type({
  'languageCode?': type('string').describe(
    'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
  ),
  'numDays?': type("'SEVEN' | 'THIRTY' | 'NINETY'").describe(
    'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
  ),
}).describe('A request for driving direction insights.')

export type DrivingDirectionMetricsRequest = typeof DrivingDirectionMetricsRequestSchema.infer

export const EmailInputSchema = type({
  'emailAddress?': type('string').describe(
    'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
  ),
}).describe('Input for EMAIL verification.')

export type EmailInput = typeof EmailInputSchema.infer

export const EmailVerificationDataSchema = type({
  'domainName?': type('string').describe(
    'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
  ),
  'isUserNameEditable?': type('boolean').describe(
    'Whether client is allowed to provide a different user name.',
  ),
  'userName?': type('string').describe(
    'User name in the email address. e.g. "foo" in foo@gmail.com',
  ),
}).describe('Display data for verifications through email.')

export type EmailVerificationData = typeof EmailVerificationDataSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
)

export type Empty = typeof EmptySchema.infer

export const EnhancedCleaningSchema = type({
  'commercialGradeDisinfectantCleaning?': type('boolean').describe(
    'Commercial-grade disinfectant used to clean the property.',
  ),
  'commercialGradeDisinfectantCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Commercial grade disinfectant cleaning exception.'),
  'commonAreasEnhancedCleaning?': type('boolean').describe('Enhanced cleaning of common areas.'),
  'commonAreasEnhancedCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas enhanced cleaning exception.'),
  'employeesTrainedCleaningProcedures?': type('boolean').describe(
    'Employees trained in COVID-19 cleaning procedures.',
  ),
  'employeesTrainedCleaningProceduresException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees trained cleaning procedures exception.'),
  'employeesTrainedThoroughHandWashing?': type('boolean').describe(
    'Employees trained in thorough hand-washing.',
  ),
  'employeesTrainedThoroughHandWashingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees trained thorough hand washing exception.'),
  'employeesWearProtectiveEquipment?': type('boolean').describe(
    'Employees wear masks, face shields, and/or gloves.',
  ),
  'employeesWearProtectiveEquipmentException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Employees wear protective equipment exception.'),
  'guestRoomsEnhancedCleaning?': type('boolean').describe('Enhanced cleaning of guest rooms.'),
  'guestRoomsEnhancedCleaningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Guest rooms enhanced cleaning exception.'),
}).describe('Enhanced cleaning measures implemented by the hotel during COVID-19.')

export type EnhancedCleaning = typeof EnhancedCleaningSchema.infer

export const FamiliesSchema = type({
  'babysitting?': type('boolean').describe(
    'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
  ),
  'babysittingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Babysitting exception.'),
  'kidsActivities?': type('boolean').describe(
    'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
  ),
  'kidsActivitiesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids activities exception.'),
  'kidsClub?': type('boolean').describe(
    'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
  ),
  'kidsClubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids club exception.'),
}).describe('Services and amenities for families and young guests.')

export type Families = typeof FamiliesSchema.infer

export const ServiceBusinessContextSchema = type({
  'address?': PostalAddressSchema.describe(
    'The verification address of the location. It is used to either enable more verification options or send a postcard.',
  ),
}).describe('Additional data for service business verification.')

export type ServiceBusinessContext = typeof ServiceBusinessContextSchema.infer

export const FetchVerificationOptionsRequestSchema = type({
  'context?': ServiceBusinessContextSchema.describe(
    'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
  ),
  'languageCode?': type('string').describe(
    'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
  ),
}).describe('Request message for Verifications.FetchVerificationOptions.')

export type FetchVerificationOptionsRequest = typeof FetchVerificationOptionsRequestSchema.infer

export const PhoneVerificationDataSchema = type({
  'phoneNumber?': type('string').describe('Phone number that the PIN will be sent to.'),
}).describe('Display Data for verifications through phone, e.g. phone call, sms.')

export type PhoneVerificationData = typeof PhoneVerificationDataSchema.infer

export const VerificationOptionSchema = type({
  'addressData?': AddressVerificationDataSchema.describe('Set only if the method is MAIL.'),
  'emailData?': EmailVerificationDataSchema.describe('Set only if the method is EMAIL.'),
  'phoneData?': PhoneVerificationDataSchema.describe(
    'Set only if the method is PHONE_CALL or SMS.',
  ),
  'verificationMethod?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO'",
  ).describe('Method to verify the location.'),
}).describe(
  'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
)

export type VerificationOption = typeof VerificationOptionSchema.infer

export const FetchVerificationOptionsResponseSchema = type({
  'options?': type(VerificationOptionSchema)
    .array()
    .describe('The available verification options.'),
}).describe('Response message for Verifications.FetchVerificationOptions.')

export type FetchVerificationOptionsResponse = typeof FetchVerificationOptionsResponseSchema.infer

export const FindMatchingLocationsRequestSchema = type({
  'languageCode?': type('string').describe(
    'The preferred language for the matching location (in BCP-47 format).',
  ),
  'maxCacheDuration?': type('string').describe(
    'Deprecated. This field is ignored for all requests.',
  ),
  'numResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
  ),
}).describe('Request message for Locations.FindMatchingLocations.')

export type FindMatchingLocationsRequest = typeof FindMatchingLocationsRequestSchema.infer

export const MatchedLocationSchema = type({
  'isExactMatch?': type('boolean').describe('Is this an exact match?'),
  'location?': LocationSchema.describe(
    'The sparsely populated location that is a potential match. Unpopulated fields include, but may not be limited to: name (the matched location cannot be retrieved via `GetLocation` nor `BatchGetLocations`); `store_code`; `service_area` coverage area details; `labels`; `ad_words_location_extensions`; `photos`',
  ),
}).describe('Represents a possible match to a location.')

export type MatchedLocation = typeof MatchedLocationSchema.infer

export const FindMatchingLocationsResponseSchema = type({
  'matchTime?': type('string').describe(
    'When the matching algorithm was last executed for this location.',
  ),
  'matchedLocations?': type(MatchedLocationSchema)
    .array()
    .describe(
      'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
    ),
}).describe('Response message for Locations.FindMatchingLocations.')

export type FindMatchingLocationsResponse = typeof FindMatchingLocationsResponseSchema.infer

export const FollowersMetadataSchema = type({
  'count?': type('string').describe('Total number of followers for the location.'),
  'name?': type('string').describe(
    'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
  ),
}).describe('Follower metadata for a location.')

export type FollowersMetadata = typeof FollowersMetadataSchema.infer

export const FoodAndDrinkSchema = type({
  'bar?': type('boolean').describe(
    "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
  ),
  'barException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bar exception.'),
  'breakfastAvailable?': type('boolean').describe(
    'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
  ),
  'breakfastAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Breakfast available exception.'),
  'breakfastBuffet?': type('boolean').describe(
    'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
  ),
  'breakfastBuffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Breakfast buffet exception.'),
  'buffet?': type('boolean').describe(
    'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
  ),
  'buffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Buffet exception.'),
  'dinnerBuffet?': type('boolean').describe(
    'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
  ),
  'dinnerBuffetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dinner buffet exception.'),
  'freeBreakfast?': type('boolean').describe(
    'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
  ),
  'freeBreakfastException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free breakfast exception.'),
  'restaurant?': type('boolean').describe(
    'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
  ),
  'restaurantException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Restaurant exception.'),
  'restaurantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Restaurants count. The number of restaurants at the hotel.'),
  'restaurantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Restaurants count exception.'),
  'roomService?': type('boolean').describe(
    "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
  ),
  'roomServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Room service exception.'),
  'tableService?': type('boolean').describe(
    "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
  ),
  'tableServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Table service exception.'),
  'twentyFourHourRoomService?': type('boolean').describe(
    '24hr room service. Room service is available 24 hours a day.',
  ),
  'twentyFourHourRoomServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('24hr room service exception.'),
  'vendingMachine?': type('boolean').describe(
    'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
  ),
  'vendingMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Vending machine exception.'),
}).describe('Meals, snacks, and beverages available at the property.')

export type FoodAndDrink = typeof FoodAndDrinkSchema.infer

export const MenuLabelSchema = type({
  'description?': type('string').describe('Optional. Supplementary information of the component.'),
  'displayName?': type('string').describe('Required. Display name of the component.'),
  'languageCode?': type('string').describe(
    'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
  ),
}).describe('Label to be used when displaying the menu and its various sub-components.')

export type MenuLabel = typeof MenuLabelSchema.infer

export const IngredientSchema = type({
  'labels?': type(MenuLabelSchema)
    .array()
    .describe(
      'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    ),
}).describe('This message denotes an ingredient information of a food dish.')

export type Ingredient = typeof IngredientSchema.infer

export const NutritionFactSchema = type({
  'lowerAmount?': type('number').describe('Required. Lower amount of nutrition'),
  'unit?': type("'MASS_UNIT_UNSPECIFIED' | 'GRAM' | 'MILLIGRAM'").describe(
    'Required. Unit of the given nutrition information.',
  ),
  'upperAmount?': type('number').describe('Optional. Upper amount of nutrition'),
}).describe(
  'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
)

export type NutritionFact = typeof NutritionFactSchema.infer

export const NutritionFactsSchema = type({
  'calories?': CaloriesFactSchema.describe('Optional. Calories of the dish.'),
  'cholesterol?': NutritionFactSchema.describe(
    'Optional. Cholesterol information for a given food dish.',
  ),
  'protein?': NutritionFactSchema.describe('Optional. Protein information for a given food dish.'),
  'sodium?': NutritionFactSchema.describe('Optional. Sodium information for a given food dish.'),
  'totalCarbohydrate?': NutritionFactSchema.describe(
    'Optional. Carbohydrate information for a given food dish.',
  ),
  'totalFat?': NutritionFactSchema.describe('Optional. Fat information for a given food dish.'),
}).describe('This message represents nutrition facts for a food dish.')

export type NutritionFacts = typeof NutritionFactsSchema.infer

export const PortionSizeSchema = type({
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Number of the portion.',
  ),
  'unit?': type(MenuLabelSchema)
    .array()
    .describe('Required. The repeated name_info field is for the unit in multiple languages.'),
}).describe('Serving portion size of a food dish.')

export type PortionSize = typeof PortionSizeSchema.infer

export const FoodMenuItemAttributesSchema = type({
  'allergen?': type(
    "'ALLERGEN_UNSPECIFIED' | 'DAIRY' | 'EGG' | 'FISH' | 'PEANUT' | 'SHELLFISH' | 'SOY' | 'TREE_NUT' | 'WHEAT'",
  )
    .array()
    .describe(
      'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
    ),
  'dietaryRestriction?': type(
    "'DIETARY_RESTRICTION_UNSPECIFIED' | 'HALAL' | 'KOSHER' | 'ORGANIC' | 'VEGAN' | 'VEGETARIAN'",
  )
    .array()
    .describe(
      'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
    ),
  'ingredients?': type(IngredientSchema)
    .array()
    .describe('Optional. Ingredients of the food dish option.'),
  'mediaKeys?': type('string[]').describe(
    'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
  ),
  'nutritionFacts?': NutritionFactsSchema.describe(
    'Optional. Nutrition facts of the food dish option. It is highly recommended to provide this field.',
  ),
  'portionSize?': PortionSizeSchema.describe(
    'Optional. Size of the order, represented in units of items. (e.g. 4 "skewers", 6 "pieces")',
  ),
  'preparationMethods?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe('Optional. Methods on how the food dish option is prepared.'),
  'price?': MoneySchema.describe('Required. Price of the food dish.'),
  'servesNumPeople?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Number of people can be served by this food dish option.',
  ),
  'spiciness?': type("'SPICINESS_UNSPECIFIED' | 'MILD' | 'MEDIUM' | 'HOT'").describe(
    'Optional. Spiciness level of the food dish.',
  ),
}).describe('Attributes of a food item/dish.')

export type FoodMenuItemAttributes = typeof FoodMenuItemAttributesSchema.infer

export const FoodMenuItemOptionSchema = type({
  'attributes?': FoodMenuItemAttributesSchema.describe(
    'Required. Detailed attributes of the item option. Individual unspecified attributes will be inherited from the item-level attibutes as the base.',
  ),
  'labels?': type(MenuLabelSchema)
    .array()
    .describe(
      'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    ),
}).describe('Option of an Item. It requires an explicit user selection.')

export type FoodMenuItemOption = typeof FoodMenuItemOptionSchema.infer

export const FoodMenuItemSchema = type({
  'attributes?': FoodMenuItemAttributesSchema.describe(
    'Required. Detailed attributes of the item. When item options are specified, this is considered as the base attributes and populate to each options.',
  ),
  'labels?': type(MenuLabelSchema)
    .array()
    .describe(
      'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    ),
  'options?': type(FoodMenuItemOptionSchema)
    .array()
    .describe(
      'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
    ),
}).describe(
  'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
)

export type FoodMenuItem = typeof FoodMenuItemSchema.infer

export const FoodMenuSectionSchema = type({
  'items?': type(FoodMenuItemSchema)
    .array()
    .describe('Required. Items of the section. Each Section must have at least an item.'),
  'labels?': type(MenuLabelSchema)
    .array()
    .describe(
      'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    ),
}).describe('Section of a menu. It can contain multiple items/dishes.')

export type FoodMenuSection = typeof FoodMenuSectionSchema.infer

export const FoodMenuSchema = type({
  'cuisines?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
    ),
  'labels?': type(MenuLabelSchema)
    .array()
    .describe(
      'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
    ),
  'sections?': type(FoodMenuSectionSchema).array().describe('Required. Sections of the menu.'),
  'sourceUrl?': type('string').describe(
    'Optional. Source URL of menu if there is a webpage to go to.',
  ),
}).describe('Menu of a business that serves food dishes.')

export type FoodMenu = typeof FoodMenuSchema.infer

export const FoodMenusSchema = type({
  'menus?': type(FoodMenuSchema).array().describe('Optional. A collection of food menus.'),
  'name?': type('string').describe(
    'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
  ),
}).describe('Menus of a business that serve food dishes.')

export type FoodMenus = typeof FoodMenusSchema.infer

export const FreeFormServiceItemSchema = type({
  'categoryId?': type('string').describe(
    'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
  ),
  'label?': LabelSchema.describe(
    'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
  ),
}).describe(
  'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
)

export type FreeFormServiceItem = typeof FreeFormServiceItemSchema.infer

export const GenerateAccountNumberRequestSchema = type({}).describe(
  'Request message for Accounts.GenerateAccountNumber.',
)

export type GenerateAccountNumberRequest = typeof GenerateAccountNumberRequestSchema.infer

export const LivingAreaAccessibilitySchema = type({
  'adaCompliantUnit?': type('boolean').describe(
    'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
  ),
  'adaCompliantUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('ADA compliant unit exception.'),
  'hearingAccessibleDoorbell?': type('boolean').describe(
    'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
  ),
  'hearingAccessibleDoorbellException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible doorbell exception.'),
  'hearingAccessibleFireAlarm?': type('boolean').describe(
    'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
  ),
  'hearingAccessibleFireAlarmException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible fire alarm exception.'),
  'hearingAccessibleUnit?': type('boolean').describe(
    'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
  ),
  'hearingAccessibleUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hearing-accessible unit exception.'),
  'mobilityAccessibleBathtub?': type('boolean').describe(
    'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
  ),
  'mobilityAccessibleBathtubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible bathtub exception.'),
  'mobilityAccessibleShower?': type('boolean').describe(
    'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
  ),
  'mobilityAccessibleShowerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible shower exception.'),
  'mobilityAccessibleToilet?': type('boolean').describe(
    'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
  ),
  'mobilityAccessibleToiletException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible toilet exception.'),
  'mobilityAccessibleUnit?': type('boolean').describe(
    'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
  ),
  'mobilityAccessibleUnitException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobility-accessible unit exception.'),
}).describe('Accessibility features of the living area.')

export type LivingAreaAccessibility = typeof LivingAreaAccessibilitySchema.infer

export const LivingAreaEatingSchema = type({
  'coffeeMaker?': type('boolean').describe(
    'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
  ),
  'coffeeMakerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Coffee maker exception.'),
  'cookware?': type('boolean').describe(
    'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
  ),
  'cookwareException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cookware exception.'),
  'dishwasher?': type('boolean').describe(
    'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
  ),
  'dishwasherException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dishwasher exception.'),
  'indoorGrill?': type('boolean').describe(
    'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
  ),
  'indoorGrillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor grill exception.'),
  'kettle?': type('boolean').describe(
    'Kettle. A covered container with a handle and a spout used for boiling water.',
  ),
  'kettleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kettle exception.'),
  'kitchenAvailable?': type('boolean').describe(
    'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
  ),
  'kitchenAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kitchen available exception.'),
  'microwave?': type('boolean').describe(
    'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
  ),
  'microwaveException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Microwave exception.'),
  'minibar?': type('boolean').describe(
    'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
  ),
  'minibarException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Minibar exception.'),
  'outdoorGrill?': type('boolean').describe(
    'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
  ),
  'outdoorGrillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor grill exception.'),
  'oven?': type('boolean').describe(
    'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
  ),
  'ovenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Oven exception.'),
  'refrigerator?': type('boolean').describe(
    'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
  ),
  'refrigeratorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Refrigerator exception.'),
  'sink?': type('boolean').describe(
    'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
  ),
  'sinkException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sink exception.'),
  'snackbar?': type('boolean').describe(
    'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
  ),
  'snackbarException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Snackbar exception.'),
  'stove?': type('boolean').describe(
    'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
  ),
  'stoveException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Stove exception.'),
  'teaStation?': type('boolean').describe(
    'Tea station. A small area with the supplies needed to heat water and make tea.',
  ),
  'teaStationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tea station exception.'),
  'toaster?': type('boolean').describe(
    'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
  ),
  'toasterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Toaster exception.'),
}).describe('Information about eating features in the living area.')

export type LivingAreaEating = typeof LivingAreaEatingSchema.infer

export const LivingAreaFeaturesSchema = type({
  'airConditioning?': type('boolean').describe(
    'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
  ),
  'airConditioningException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Air conditioning exception.'),
  'bathtub?': type('boolean').describe(
    'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
  ),
  'bathtubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bathtub exception.'),
  'bidet?': type('boolean').describe(
    'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
  ),
  'bidetException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bidet exception.'),
  'dryer?': type('boolean').describe('Dryer. An electrical machine designed to dry clothing.'),
  'dryerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dryer exception.'),
  'electronicRoomKey?': type('boolean').describe(
    'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
  ),
  'electronicRoomKeyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Electronic room key exception.'),
  'fireplace?': type('boolean').describe(
    'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
  ),
  'fireplaceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Fireplace exception.'),
  'hairdryer?': type('boolean').describe(
    "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
  ),
  'hairdryerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hairdryer exception.'),
  'heating?': type('boolean').describe(
    'Heating. An electrical machine used to warm the temperature of the guestroom.',
  ),
  'heatingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Heating exception.'),
  'inunitSafe?': type('boolean').describe(
    'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
  ),
  'inunitSafeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('In-unit safe exception.'),
  'inunitWifiAvailable?': type('boolean').describe(
    'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
  ),
  'inunitWifiAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('In-unit Wifi available exception.'),
  'ironingEquipment?': type('boolean').describe(
    'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
  ),
  'ironingEquipmentException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Ironing equipment exception.'),
  'payPerViewMovies?': type('boolean').describe(
    'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
  ),
  'payPerViewMoviesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pay per view movies exception.'),
  'privateBathroom?': type('boolean').describe(
    'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
  ),
  'privateBathroomException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private bathroom exception.'),
  'shower?': type('boolean').describe(
    "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
  ),
  'showerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Shower exception.'),
  'toilet?': type('boolean').describe(
    'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
  ),
  'toiletException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Toilet exception.'),
  'tv?': type('boolean').describe('TV. A television is available in the guestroom.'),
  'tvCasting?': type('boolean').describe(
    "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
  ),
  'tvCastingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV exception.'),
  'tvException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV exception.'),
  'tvStreaming?': type('boolean').describe(
    'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
  ),
  'tvStreamingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('TV streaming exception.'),
  'universalPowerAdapters?': type('boolean').describe(
    'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
  ),
  'universalPowerAdaptersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Universal power adapters exception.'),
  'washer?': type('boolean').describe(
    'Washer. An electrical machine connected to a running water source designed to launder clothing.',
  ),
  'washerException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Washer exception.'),
}).describe('Features in the living area.')

export type LivingAreaFeatures = typeof LivingAreaFeaturesSchema.infer

export const LivingAreaLayoutSchema = type({
  'balcony?': type('boolean').describe(
    'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
  ),
  'balconyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Balcony exception.'),
  'livingAreaSqMeters?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
    ),
  'livingAreaSqMetersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Living area sq meters exception.'),
  'loft?': type('boolean').describe(
    'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
  ),
  'loftException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Loft exception.'),
  'nonSmoking?': type('boolean').describe(
    'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
  ),
  'nonSmokingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Non smoking exception.'),
  'patio?': type('boolean').describe(
    'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
  ),
  'patioException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Patio exception.'),
  'stairs?': type('boolean').describe(
    'Stairs. There are steps leading from one level or story to another in the unit.',
  ),
  'stairsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Stairs exception.'),
}).describe('Information about the layout of the living area.')

export type LivingAreaLayout = typeof LivingAreaLayoutSchema.infer

export const LivingAreaSleepingSchema = type({
  'bedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
  ),
  'bedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beds count exception.'),
  'bunkBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
  ),
  'bunkBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bunk beds count exception.'),
  'cribsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
  ),
  'cribsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cribs count exception.'),
  'doubleBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
  ),
  'doubleBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Double beds count exception.'),
  'featherPillows?': type('boolean').describe(
    'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
  ),
  'featherPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Feather pillows exception.'),
  'hypoallergenicBedding?': type('boolean').describe(
    'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
  ),
  'hypoallergenicBeddingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hypoallergenic bedding exception.'),
  'kingBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
  ),
  'kingBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('King beds count exception.'),
  'memoryFoamPillows?': type('boolean').describe(
    'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
  ),
  'memoryFoamPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Memory foam pillows exception.'),
  'otherBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
  ),
  'otherBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Other beds count exception.'),
  'queenBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
  ),
  'queenBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Queen beds count exception.'),
  'rollAwayBedsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
  ),
  'rollAwayBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Roll away beds count exception.'),
  'singleOrTwinBedsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
  ),
  'singleOrTwinBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Single or twin beds count exception.'),
  'sofaBedsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
  ),
  'sofaBedsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sofa beds count exception.'),
  'syntheticPillows?': type('boolean').describe(
    'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
  ),
  'syntheticPillowsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Synthetic pillows exception.'),
}).describe('Information about sleeping features in the living area.')

export type LivingAreaSleeping = typeof LivingAreaSleepingSchema.infer

export const LivingAreaSchema = type({
  'accessibility?': LivingAreaAccessibilitySchema.describe(
    'Accessibility features of the living area.',
  ),
  'eating?': LivingAreaEatingSchema.describe(
    'Information about eating features in the living area.',
  ),
  'features?': LivingAreaFeaturesSchema.describe('Features in the living area.'),
  'layout?': LivingAreaLayoutSchema.describe('Information about the layout of the living area.'),
  'sleeping?': LivingAreaSleepingSchema.describe(
    'Information about sleeping features in the living area.',
  ),
}).describe('An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.')

export type LivingArea = typeof LivingAreaSchema.infer

export const ViewsFromUnitSchema = type({
  'beachView?': type('boolean').describe(
    'Beach view. A guestroom that features a window through which guests can see the beach.',
  ),
  'beachViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Beach view exception.'),
  'cityView?': type('boolean').describe(
    'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
  ),
  'cityViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('City view exception.'),
  'gardenView?': type('boolean').describe(
    'Garden view. A guestroom that features a window through which guests can see a garden.',
  ),
  'gardenViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Garden view exception.'),
  'lakeView?': type('boolean').describe('Lake view.'),
  'lakeViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lake view exception.'),
  'landmarkView?': type('boolean').describe(
    'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
  ),
  'landmarkViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Landmark view exception.'),
  'oceanView?': type('boolean').describe(
    'Ocean view. A guestroom that features a window through which guests can see the ocean.',
  ),
  'oceanViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Ocean view exception.'),
  'poolView?': type('boolean').describe(
    "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
  ),
  'poolViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pool view exception.'),
  'valleyView?': type('boolean').describe(
    'Valley view. A guestroom that features a window through which guests can see over a valley.',
  ),
  'valleyViewException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Valley view exception.'),
}).describe('Views available from the guest unit itself.')

export type ViewsFromUnit = typeof ViewsFromUnitSchema.infer

export const GuestUnitFeaturesSchema = type({
  'bungalowOrVilla?': type('boolean').describe(
    'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
  ),
  'bungalowOrVillaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Bungalow or villa exception.'),
  'connectingUnitAvailable?': type('boolean').describe(
    'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
  ),
  'connectingUnitAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Connecting unit available exception.'),
  'executiveFloor?': type('boolean').describe(
    "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
  ),
  'executiveFloorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Executive floor exception.'),
  'maxAdultOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
  ),
  'maxAdultOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max adult occupants count exception.'),
  'maxChildOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max child occupants count. The total number of children allowed to stay overnight in the room.',
  ),
  'maxChildOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max child occupants count exception.'),
  'maxOccupantsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
  ),
  'maxOccupantsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max occupants count exception.'),
  'privateHome?': type('boolean').describe(
    "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
  ),
  'privateHomeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private home exception.'),
  'suite?': type('boolean').describe(
    'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
  ),
  'suiteException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Suite exception.'),
  'tier?': type("'UNIT_TIER_UNSPECIFIED' | 'STANDARD_UNIT' | 'DELUXE_UNIT'").describe(
    'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
  ),
  'tierException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Tier exception.'),
  'totalLivingAreas?': LivingAreaSchema.describe(
    'Features available in the living areas in the guest unit.',
  ),
  'views?': ViewsFromUnitSchema.describe('Views available from the guest unit itself.'),
}).describe('Features and available amenities in the guest unit.')

export type GuestUnitFeatures = typeof GuestUnitFeaturesSchema.infer

export const GuestUnitTypeSchema = type({
  'codes?': type('string[]').describe(
    'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
  ),
  'features?': GuestUnitFeaturesSchema.describe(
    'Features and available amenities of the GuestUnitType.',
  ),
  'label?': type('string').describe(
    'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
  ),
}).describe('A specific type of unit primarily defined by its features.')

export type GuestUnitType = typeof GuestUnitTypeSchema.infer

export const IncreasedFoodSafetySchema = type({
  'diningAreasAdditionalSanitation?': type('boolean').describe(
    'Additional sanitation in dining areas.',
  ),
  'diningAreasAdditionalSanitationException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dining areas additional sanitation exception.'),
  'disposableFlatware?': type('boolean').describe('Disposable flatware.'),
  'disposableFlatwareException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Disposable flatware exception.'),
  'foodPreparationAndServingAdditionalSafety?': type('boolean').describe(
    'Additional safety measures during food prep and serving.',
  ),
  'foodPreparationAndServingAdditionalSafetyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Food preparation and serving additional safety exception.'),
  'individualPackagedMeals?': type('boolean').describe('Individually-packaged meals.'),
  'individualPackagedMealsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Individual packaged meals exception.'),
  'singleUseFoodMenus?': type('boolean').describe('Single-use menus.'),
  'singleUseFoodMenusException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Single use food menus exception.'),
}).describe('Increased food safety measures implemented by the hotel during COVID-19.')

export type IncreasedFoodSafety = typeof IncreasedFoodSafetySchema.infer

export const MinimizedContactSchema = type({
  'contactlessCheckinCheckout?': type('boolean').describe('No-contact check-in and check-out.'),
  'contactlessCheckinCheckoutException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Contactless check-in check-out exception.'),
  'digitalGuestRoomKeys?': type('boolean').describe('Keyless mobile entry to guest rooms.'),
  'digitalGuestRoomKeysException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Digital guest room keys exception.'),
  'housekeepingScheduledRequestOnly?': type('boolean').describe(
    'Housekeeping scheduled by request only.',
  ),
  'housekeepingScheduledRequestOnlyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Housekeeping scheduled request only exception.'),
  'noHighTouchItemsCommonAreas?': type('boolean').describe(
    'High-touch items, such as magazines, removed from common areas.',
  ),
  'noHighTouchItemsCommonAreasException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No high touch items common areas exception.'),
  'noHighTouchItemsGuestRooms?': type('boolean').describe(
    'High-touch items, such as decorative pillows, removed from guest rooms.',
  ),
  'noHighTouchItemsGuestRoomsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('No high touch items guest rooms exception.'),
  'plasticKeycardsDisinfected?': type('boolean').describe(
    'Plastic key cards are disinfected or discarded.',
  ),
  'plasticKeycardsDisinfectedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Plastic keycards disinfected exception.'),
  'roomBookingsBuffer?': type('boolean').describe('Buffer maintained between room bookings.'),
  'roomBookingsBufferException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Room bookings buffer exception.'),
}).describe('Minimized contact measures implemented by the hotel during COVID-19.')

export type MinimizedContact = typeof MinimizedContactSchema.infer

export const PersonalProtectionSchema = type({
  'commonAreasOfferSanitizingItems?': type('boolean').describe(
    'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
  ),
  'commonAreasOfferSanitizingItemsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas offer sanitizing items exception.'),
  'faceMaskRequired?': type('boolean').describe('Masks required on the property.'),
  'faceMaskRequiredException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Face mask required exception.'),
  'guestRoomHygieneKitsAvailable?': type('boolean').describe(
    'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
  ),
  'guestRoomHygieneKitsAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Guest room hygiene kits available exception.'),
  'protectiveEquipmentAvailable?': type('boolean').describe(
    'Masks and/or gloves available for guests.',
  ),
  'protectiveEquipmentAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Protective equipment available exception.'),
}).describe('Personal protection measures implemented by the hotel during COVID-19.')

export type PersonalProtection = typeof PersonalProtectionSchema.infer

export const PhysicalDistancingSchema = type({
  'commonAreasPhysicalDistancingArranged?': type('boolean').describe(
    'Common areas arranged to maintain physical distancing.',
  ),
  'commonAreasPhysicalDistancingArrangedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Common areas physical distancing arranged exception.'),
  'physicalDistancingRequired?': type('boolean').describe('Physical distancing required.'),
  'physicalDistancingRequiredException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Physical distancing required exception.'),
  'safetyDividers?': type('boolean').describe('Safety dividers at front desk and other locations.'),
  'safetyDividersException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Safety dividers exception.'),
  'sharedAreasLimitedOccupancy?': type('boolean').describe(
    'Guest occupancy limited within shared facilities.',
  ),
  'sharedAreasLimitedOccupancyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Shared areas limited occupancy exception.'),
  'wellnessAreasHavePrivateSpaces?': type('boolean').describe(
    'Private spaces designated in spa and wellness areas.',
  ),
  'wellnessAreasHavePrivateSpacesException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wellness areas have private spaces exception.'),
}).describe('Physical distancing measures implemented by the hotel during COVID-19.')

export type PhysicalDistancing = typeof PhysicalDistancingSchema.infer

export const HealthAndSafetySchema = type({
  'enhancedCleaning?': EnhancedCleaningSchema.describe(
    'Enhanced cleaning measures implemented by the hotel during COVID-19.',
  ),
  'increasedFoodSafety?': IncreasedFoodSafetySchema.describe(
    'Increased food safety measures implemented by the hotel during COVID-19.',
  ),
  'minimizedContact?': MinimizedContactSchema.describe(
    'Minimized contact measures implemented by the hotel during COVID-19.',
  ),
  'personalProtection?': PersonalProtectionSchema.describe(
    'Personal protection measures implemented by the hotel during COVID-19.',
  ),
  'physicalDistancing?': PhysicalDistancingSchema.describe(
    'Physical distancing measures implemented by the hotel during COVID-19.',
  ),
}).describe('Health and safety measures implemented by the hotel during COVID-19.')

export type HealthAndSafety = typeof HealthAndSafetySchema.infer

export const HousekeepingSchema = type({
  'dailyHousekeeping?': type('boolean').describe(
    "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
  ),
  'dailyHousekeepingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Daily housekeeping exception.'),
  'housekeepingAvailable?': type('boolean').describe(
    "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
  ),
  'housekeepingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Housekeeping available exception.'),
  'turndownService?': type('boolean').describe(
    'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
  ),
  'turndownServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Turndown service exception.'),
}).describe('Conveniences provided in guest units to facilitate an easier, more comfortable stay.')

export type Housekeeping = typeof HousekeepingSchema.infer

export const LodgingMetadataSchema = type({
  'updateTime?': type('string').describe(
    'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
  ),
}).describe('Metadata for the Lodging.')

export type LodgingMetadata = typeof LodgingMetadataSchema.infer

export const ParkingSchema = type({
  'electricCarChargingStations?': type('boolean').describe(
    'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
  ),
  'electricCarChargingStationsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Electric car charging stations exception.'),
  'freeParking?': type('boolean').describe(
    'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
  ),
  'freeParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free parking exception.'),
  'freeSelfParking?': type('boolean').describe(
    'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
  ),
  'freeSelfParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free self parking exception.'),
  'freeValetParking?': type('boolean').describe(
    'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
  ),
  'freeValetParkingException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free valet parking exception.'),
  'parkingAvailable?': type('boolean').describe(
    'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
  ),
  'parkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Parking available exception.'),
  'selfParkingAvailable?': type('boolean').describe(
    'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
  ),
  'selfParkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Self parking available exception.'),
  'valetParkingAvailable?': type('boolean').describe(
    'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
  ),
  'valetParkingAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Valet parking available exception.'),
}).describe('Parking options at the property.')

export type Parking = typeof ParkingSchema.infer

export const PetsSchema = type({
  'catsAllowed?': type('boolean').describe(
    'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
  ),
  'catsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cats allowed exception.'),
  'dogsAllowed?': type('boolean').describe(
    'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
  ),
  'dogsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dogs allowed exception.'),
  'petsAllowed?': type('boolean').describe(
    'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
  ),
  'petsAllowedException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pets allowed exception.'),
  'petsAllowedFree?': type('boolean').describe(
    'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
  ),
  'petsAllowedFreeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pets allowed free exception.'),
}).describe('Policies regarding guest-owned animals.')

export type Pets = typeof PetsSchema.infer

export const PaymentOptionsSchema = type({
  'cash?': type('boolean').describe('Cash. The hotel accepts payment by paper/coin currency.'),
  'cashException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cash exception.'),
  'cheque?': type('boolean').describe(
    "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
  ),
  'chequeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cheque exception.'),
  'creditCard?': type('boolean').describe(
    'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
  ),
  'creditCardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Credit card exception.'),
  'debitCard?': type('boolean').describe(
    "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
  ),
  'debitCardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Debit card exception.'),
  'mobileNfc?': type('boolean').describe(
    "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
  ),
  'mobileNfcException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mobile nfc exception.'),
}).describe('Forms of payment accepted at the property.')

export type PaymentOptions = typeof PaymentOptionsSchema.infer

export const PoliciesSchema = type({
  'allInclusiveAvailable?': type('boolean').describe(
    'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
  ),
  'allInclusiveAvailableException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('All inclusive available exception.'),
  'allInclusiveOnly?': type('boolean').describe(
    'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
  ),
  'allInclusiveOnlyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('All inclusive only exception.'),
  'checkinTime?': TimeOfDaySchema.describe(
    'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
  ),
  'checkinTimeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Check-in time exception.'),
  'checkoutTime?': TimeOfDaySchema.describe(
    "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
  ),
  'checkoutTimeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Check-out time exception.'),
  'kidsStayFree?': type('boolean').describe(
    "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
  ),
  'kidsStayFreeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Kids stay free exception.'),
  'maxChildAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
  ),
  'maxChildAgeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max child age exception.'),
  'maxKidsStayFreeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
  ),
  'maxKidsStayFreeCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Max kids stay free count exception.'),
  'paymentOptions?': PaymentOptionsSchema.describe('Forms of payment accepted at the property.'),
  'smokeFreeProperty?': type('boolean').describe(
    'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
  ),
  'smokeFreePropertyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Smoke free property exception.'),
}).describe('Property rules that impact guests.')

export type Policies = typeof PoliciesSchema.infer

export const PoolsSchema = type({
  'adultPool?': type('boolean').describe(
    'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
  ),
  'adultPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Adult pool exception.'),
  'hotTub?': type('boolean').describe(
    'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
  ),
  'hotTubException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hot tub exception.'),
  'indoorPool?': type('boolean').describe(
    'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
  ),
  'indoorPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor pool exception.'),
  'indoorPoolsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indoor pools count. The sum of all indoor pools at the hotel.'),
  'indoorPoolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indoor pools count exception.'),
  'lazyRiver?': type('boolean').describe(
    'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
  ),
  'lazyRiverException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lazy river exception.'),
  'lifeguard?': type('boolean').describe(
    "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
  ),
  'lifeguardException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Lifeguard exception.'),
  'outdoorPool?': type('boolean').describe(
    'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
  ),
  'outdoorPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor pool exception.'),
  'outdoorPoolsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Outdoor pools count. The sum of all outdoor pools at the hotel.'),
  'outdoorPoolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Outdoor pools count exception.'),
  'pool?': type('boolean').describe(
    'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
  ),
  'poolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pool exception.'),
  'poolsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Pools count. The sum of all pools at the hotel.',
  ),
  'poolsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Pools count exception.'),
  'wadingPool?': type('boolean').describe(
    'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
  ),
  'wadingPoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wading pool exception.'),
  'waterPark?': type('boolean').describe(
    'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
  ),
  'waterParkException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Water park exception.'),
  'waterslide?': type('boolean').describe(
    'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
  ),
  'waterslideException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Waterslide exception.'),
  'wavePool?': type('boolean').describe(
    "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
  ),
  'wavePoolException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wave pool exception.'),
}).describe('Swimming pool or recreational water facilities available at the hotel.')

export type Pools = typeof PoolsSchema.infer

export const PropertySchema = type({
  'builtYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Built year. The year that construction of the property was completed.',
  ),
  'builtYearException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Built year exception.'),
  'floorsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
  ),
  'floorsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Floors count exception.'),
  'lastRenovatedYear?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
  ),
  'lastRenovatedYearException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Last renovated year exception.'),
  'roomsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
  ),
  'roomsCountException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Rooms count exception.'),
}).describe(
  "General factual information about the property's physical structure and important dates.",
)

export type Property = typeof PropertySchema.infer

export const LanguagesSpokenSchema = type({
  'arabicSpoken?': type('boolean').describe('Arabic. At least one staff member speaks Arabic.'),
  'arabicSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Arabic exception.'),
  'cantoneseSpoken?': type('boolean').describe(
    'Cantonese. At least one staff member speaks Cantonese.',
  ),
  'cantoneseSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Cantonese exception.'),
  'dutchSpoken?': type('boolean').describe('Dutch. At least one staff member speaks Dutch.'),
  'dutchSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Dutch exception.'),
  'englishSpoken?': type('boolean').describe('English. At least one staff member speaks English.'),
  'englishSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('English exception.'),
  'filipinoSpoken?': type('boolean').describe(
    'Filipino. At least one staff member speaks Filipino.',
  ),
  'filipinoSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Filipino exception.'),
  'frenchSpoken?': type('boolean').describe('French. At least one staff member speaks French.'),
  'frenchSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('French exception.'),
  'germanSpoken?': type('boolean').describe('German. At least one staff member speaks German.'),
  'germanSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('German exception.'),
  'hindiSpoken?': type('boolean').describe('Hindi. At least one staff member speaks Hindi.'),
  'hindiSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Hindi exception.'),
  'indonesianSpoken?': type('boolean').describe(
    'Indonesian. At least one staff member speaks Indonesian.',
  ),
  'indonesianSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Indonesian exception.'),
  'italianSpoken?': type('boolean').describe('Italian. At least one staff member speaks Italian.'),
  'italianSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Italian exception.'),
  'japaneseSpoken?': type('boolean').describe(
    'Japanese. At least one staff member speaks Japanese.',
  ),
  'japaneseSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Japanese exception.'),
  'koreanSpoken?': type('boolean').describe('Korean. At least one staff member speaks Korean.'),
  'koreanSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Korean exception.'),
  'mandarinSpoken?': type('boolean').describe(
    'Mandarin. At least one staff member speaks Mandarin.',
  ),
  'mandarinSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Mandarin exception.'),
  'portugueseSpoken?': type('boolean').describe(
    'Portuguese. At least one staff member speaks Portuguese.',
  ),
  'portugueseSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Portuguese exception.'),
  'russianSpoken?': type('boolean').describe('Russian. At least one staff member speaks Russian.'),
  'russianSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Russian exception.'),
  'spanishSpoken?': type('boolean').describe('Spanish. At least one staff member speaks Spanish.'),
  'spanishSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Spanish exception.'),
  'vietnameseSpoken?': type('boolean').describe(
    'Vietnamese. At least one staff member speaks Vietnamese.',
  ),
  'vietnameseSpokenException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Vietnamese exception.'),
}).describe('Languages spoken by at least one staff member.')

export type LanguagesSpoken = typeof LanguagesSpokenSchema.infer

export const ServicesSchema = type({
  'baggageStorage?': type('boolean').describe(
    'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
  ),
  'baggageStorageException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Baggage storage exception.'),
  'concierge?': type('boolean').describe(
    'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
  ),
  'conciergeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Concierge exception.'),
  'convenienceStore?': type('boolean').describe(
    'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
  ),
  'convenienceStoreException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Convenience store exception.'),
  'currencyExchange?': type('boolean').describe(
    "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
  ),
  'currencyExchangeException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Currency exchange exception.'),
  'elevator?': type('boolean').describe(
    'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
  ),
  'elevatorException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Elevator exception.'),
  'frontDesk?': type('boolean').describe(
    'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
  ),
  'frontDeskException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Front desk exception.'),
  'fullServiceLaundry?': type('boolean').describe(
    'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
  ),
  'fullServiceLaundryException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Full service laundry exception.'),
  'giftShop?': type('boolean').describe(
    'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
  ),
  'giftShopException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Gift shop exception.'),
  'languagesSpoken?': LanguagesSpokenSchema.describe(
    'Languages spoken by at least one staff member.',
  ),
  'selfServiceLaundry?': type('boolean').describe(
    'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
  ),
  'selfServiceLaundryException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Self service laundry exception.'),
  'socialHour?': type('boolean').describe(
    'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
  ),
  'socialHourException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Social hour exception.'),
  'twentyFourHourFrontDesk?': type('boolean').describe(
    '24hr front desk. Front desk is staffed 24 hours a day.',
  ),
  'twentyFourHourFrontDeskException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('24hr front desk exception.'),
  'wakeUpCalls?': type('boolean').describe(
    'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
  ),
  'wakeUpCallsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Wake up calls exception.'),
}).describe(
  'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
)

export type Services = typeof ServicesSchema.infer

export const TransportationSchema = type({
  'airportShuttle?': type('boolean').describe(
    "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
  ),
  'airportShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Airport shuttle exception.'),
  'carRentalOnProperty?': type('boolean').describe(
    'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
  ),
  'carRentalOnPropertyException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Car rental on property exception.'),
  'freeAirportShuttle?': type('boolean').describe(
    'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
  ),
  'freeAirportShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free airport shuttle exception.'),
  'freePrivateCarService?': type('boolean').describe(
    'Free private car service. Private chauffeured car service is free to guests.',
  ),
  'freePrivateCarServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free private car service exception.'),
  'localShuttle?': type('boolean').describe(
    'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
  ),
  'localShuttleException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Local shuttle exception.'),
  'privateCarService?': type('boolean').describe(
    'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
  ),
  'privateCarServiceException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Private car service exception.'),
  'transfer?': type('boolean').describe(
    'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
  ),
  'transferException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Transfer exception.'),
}).describe('Vehicles or vehicular services facilitated or owned by the property.')

export type Transportation = typeof TransportationSchema.infer

export const WellnessSchema = type({
  'doctorOnCall?': type('boolean').describe(
    'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
  ),
  'doctorOnCallException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Doctor on call exception.'),
  'ellipticalMachine?': type('boolean').describe(
    'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'ellipticalMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Elliptical machine exception.'),
  'fitnessCenter?': type('boolean').describe(
    'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
  ),
  'fitnessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Fitness center exception.'),
  'freeFitnessCenter?': type('boolean').describe(
    'Free fitness center. Guests may use the fitness center for free.',
  ),
  'freeFitnessCenterException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free fitness center exception.'),
  'freeWeights?': type('boolean').describe(
    'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'freeWeightsException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Free weights exception.'),
  'massage?': type('boolean').describe(
    "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
  ),
  'massageException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Massage exception.'),
  'salon?': type('boolean').describe(
    'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
  ),
  'salonException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Salon exception.'),
  'sauna?': type('boolean').describe(
    'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
  ),
  'saunaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Sauna exception.'),
  'spa?': type('boolean').describe(
    'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
  ),
  'spaException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Spa exception.'),
  'treadmill?': type('boolean').describe(
    'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
  ),
  'treadmillException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Treadmill exception.'),
  'weightMachine?': type('boolean').describe(
    'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
  ),
  'weightMachineException?': type(
    "'EXCEPTION_UNSPECIFIED' | 'UNDER_CONSTRUCTION' | 'DEPENDENT_ON_SEASON' | 'DEPENDENT_ON_DAY_OF_WEEK'",
  ).describe('Weight machine exception.'),
}).describe('Guest facilities at the property to promote or maintain health, beauty, and fitness.')

export type Wellness = typeof WellnessSchema.infer

export const LodgingSchema = type({
  'accessibility?': AccessibilitySchema.describe(
    'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  ),
  'activities?': ActivitiesSchema.describe('Amenities and features related to leisure and play.'),
  'allUnits?': GuestUnitFeaturesSchema.describe(
    'All units on the property have at least these attributes.',
  ),
  'business?': BusinessSchema.describe(
    'Features of the property of specific interest to the business traveler.',
  ),
  'commonLivingArea?': LivingAreaSchema.describe(
    'Features of the shared living areas available in this Lodging.',
  ),
  'connectivity?': ConnectivitySchema.describe(
    'The ways in which the property provides guests with the ability to access the internet.',
  ),
  'families?': FamiliesSchema.describe('Services and amenities for families and young guests.'),
  'foodAndDrink?': FoodAndDrinkSchema.describe(
    'Meals, snacks, and beverages available at the property.',
  ),
  'guestUnits?': type(GuestUnitTypeSchema)
    .array()
    .describe('Individual GuestUnitTypes that are available in this Lodging.'),
  'healthAndSafety?': HealthAndSafetySchema.describe(
    'Health and safety measures implemented by the hotel during COVID-19.',
  ),
  'housekeeping?': HousekeepingSchema.describe(
    'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  ),
  'metadata?': LodgingMetadataSchema.describe('Required. Metadata for the lodging.'),
  'name?': type('string').describe(
    'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
  ),
  'parking?': ParkingSchema.describe('Parking options at the property.'),
  'pets?': PetsSchema.describe('Policies regarding guest-owned animals.'),
  'policies?': PoliciesSchema.describe('Property rules that impact guests.'),
  'pools?': PoolsSchema.describe(
    'Swimming pool or recreational water facilities available at the hotel.',
  ),
  'property?': PropertySchema.describe(
    "General factual information about the property's physical structure and important dates.",
  ),
  'services?': ServicesSchema.describe(
    'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  ),
  'someUnits?': GuestUnitFeaturesSchema.describe(
    'Some units on the property have as much as these attributes.',
  ),
  'transportation?': TransportationSchema.describe(
    'Vehicles or vehicular services facilitated or owned by the property.',
  ),
  'wellness?': WellnessSchema.describe(
    'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  ),
}).describe('Lodging of a location that provides accomodations.')

export type Lodging = typeof LodgingSchema.infer

export const GetGoogleUpdatedLodgingResponseSchema = type({
  'diffMask?': type('string').describe(
    'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
  ),
  'lodging?': LodgingSchema.describe('Required. The Google updated Lodging.'),
}).describe('Response message for LodgingService.GetGoogleUpdatedLodging')

export type GetGoogleUpdatedLodgingResponse = typeof GetGoogleUpdatedLodgingResponseSchema.infer

export const GoogleLocationSchema = type({
  'location?': LocationSchema.describe(
    'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
  ),
  'name?': type('string').describe(
    'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
  ),
  'requestAdminRightsUrl?': type('string').describe(
    'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
  ),
}).describe(
  'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
)

export type GoogleLocation = typeof GoogleLocationSchema.infer

export const GoogleUpdatedLocationSchema = type({
  'diffMask?': type('string').describe('The fields that Google updated.'),
  'location?': LocationSchema.describe('The Google-updated version of this location.'),
}).describe('Represents a location that was modified by Google.')

export type GoogleUpdatedLocation = typeof GoogleUpdatedLocationSchema.infer

export const InsuranceNetworkSchema = type({
  'networkId?': type('string').describe(
    'Required. The id of this insurance network generated by Google.',
  ),
  'networkNames?': type({ '[string]': 'string' }).describe(
    'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
  ),
  'payerNames?': type({ '[string]': 'string' }).describe(
    'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
  ),
  'state?': type(
    "'NETWORK_STATE_UNSPECIFIED' | 'ACCEPTED' | 'PENDING_ADD' | 'PENDING_DELETE' | 'NOT_ACCEPTED'",
  ).describe('Output only. The state of this insurance network.'),
}).describe('A single insurance network. Next id: 5')

export type InsuranceNetwork = typeof InsuranceNetworkSchema.infer

export const HealthProviderAttributesSchema = type({
  'insuranceNetworks?': type(InsuranceNetworkSchema)
    .array()
    .describe('Optional. A list of insurance networks accpected by this location.'),
  'name?': type('string').describe(
    'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
  ),
}).describe('The Health provider attributes linked with this location.')

export type HealthProviderAttributes = typeof HealthProviderAttributesSchema.infer

export const TargetLocationSchema = type({
  'locationAddress?': type('string').describe(
    'The address of the location to which the user is invited.',
  ),
  'locationName?': type('string').describe(
    'The name of the location to which the user is invited.',
  ),
}).describe('Represents a target location for a pending invitation.')

export type TargetLocation = typeof TargetLocationSchema.infer

export const InvitationSchema = type({
  'name?': type('string').describe('The resource name for the invitation.'),
  'role?': type(
    "'ADMIN_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
  ).describe('The invited role on the account.'),
  'targetAccount?': AccountSchema.describe(
    'The sparsely populated account this invitation is for.',
  ),
  'targetLocation?': TargetLocationSchema.describe('The target location this invitation is for.'),
}).describe('Output only. Represents a pending invitation.')

export type Invitation = typeof InvitationSchema.infer

export const ListAccountAdminsResponseSchema = type({
  'admins?': type(AdminSchema).array().describe('A collection of Admin instances.'),
}).describe('Response message for AccessControl.ListAccountAdmins.')

export type ListAccountAdminsResponse = typeof ListAccountAdminsResponseSchema.infer

export const ListAccountsResponseSchema = type({
  'accounts?': type(AccountSchema)
    .array()
    .describe(
      'A collection of accounts to which the user has access. The personal account of the user doing the query will always be the first item of the result, unless it is filtered out.',
    ),
  'nextPageToken?': type('string').describe(
    'If the number of accounts exceeds the requested page size, this field is populated with a token to fetch the next page of accounts on a subsequent call to `accounts.list`. If there are no more accounts, this field is not present in the response.',
  ),
}).describe('Response message for Accounts.ListAccounts.')

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const ListAnswersResponseSchema = type({
  'answers?': type(AnswerSchema).array().describe('The requested answers.'),
  'nextPageToken?': type('string').describe(
    'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of answers posted for this question across all pages.',
  ),
}).describe('Response message for QuestionsAndAnswers.ListAnswers')

export type ListAnswersResponse = typeof ListAnswersResponseSchema.infer

export const ListAttributeMetadataResponseSchema = type({
  'attributes?': type(AttributeMetadataSchema)
    .array()
    .describe('A collection of attribute metadata for the available attributes.'),
  'nextPageToken?': type('string').describe(
    'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
  ),
}).describe('Response message for Locations.ListAttributeMetadata.')

export type ListAttributeMetadataResponse = typeof ListAttributeMetadataResponseSchema.infer

export const ListBusinessCategoriesResponseSchema = type({
  'categories?': type(CategorySchema)
    .array()
    .describe(
      "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
    ),
  'nextPageToken?': type('string').describe(
    'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
  ),
  'totalCategoryCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of categories for the request parameters.'),
})

export type ListBusinessCategoriesResponse = typeof ListBusinessCategoriesResponseSchema.infer

export const MediaItemDataRefSchema = type({
  'resourceName?': type('string').describe(
    'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
  ),
}).describe(
  'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
)

export type MediaItemDataRef = typeof MediaItemDataRefSchema.infer

export const MediaInsightsSchema = type({
  'viewCount?': type('string').describe(
    'Output only. The number of times the media item has been viewed.',
  ),
}).describe('Insights and statistics for the media item.')

export type MediaInsights = typeof MediaInsightsSchema.infer

export const LocationAssociationSchema = type({
  'category?': type(
    "'CATEGORY_UNSPECIFIED' | 'COVER' | 'PROFILE' | 'LOGO' | 'EXTERIOR' | 'INTERIOR' | 'PRODUCT' | 'AT_WORK' | 'FOOD_AND_DRINK' | 'MENU' | 'COMMON_AREA' | 'ROOMS' | 'TEAMS' | 'ADDITIONAL'",
  ).describe('The category that this location photo belongs to.'),
  'priceListItemId?': type('string').describe(
    'The ID of a price list item that this location photo is associated with.',
  ),
}).describe('How the media item is associated with its location.')

export type LocationAssociation = typeof LocationAssociationSchema.infer

export const MediaItemSchema = type({
  'attribution?': AttributionSchema.describe(
    'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
  ),
  'createTime?': type('string').describe('Output only. Creation time of this media item.'),
  'dataRef?': MediaItemDataRefSchema.describe(
    'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
  ),
  'description?': type('string').describe(
    'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
  ),
  'dimensions?': DimensionsSchema.describe(
    'Output only. The dimensions (width and height) in pixels.',
  ),
  'googleUrl?': type('string').describe(
    'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
  ),
  'insights?': MediaInsightsSchema.describe('Output only. Statistics for this media item.'),
  'locationAssociation?': LocationAssociationSchema.describe(
    'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
  ),
  'mediaFormat?': type("'MEDIA_FORMAT_UNSPECIFIED' | 'PHOTO' | 'VIDEO'").describe(
    'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
  ),
  'name?': type('string').describe(
    'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
  ),
  'sourceUrl?': type('string').describe(
    'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
  ),
  'thumbnailUrl?': type('string').describe(
    'Output only. Where provided, the URL of a thumbnail image for this media item.',
  ),
}).describe('A single media item.')

export type MediaItem = typeof MediaItemSchema.infer

export const ListCustomerMediaItemsResponseSchema = type({
  'mediaItems?': type(MediaItemSchema).array().describe('The returned list of media items.'),
  'nextPageToken?': type('string').describe(
    'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
  ),
  'totalMediaItemCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
  ),
}).describe('Response message for Media.ListCustomerMediaItems.')

export type ListCustomerMediaItemsResponse = typeof ListCustomerMediaItemsResponseSchema.infer

export const ListInsuranceNetworksResponseSchema = type({
  'networks?': type(InsuranceNetworkSchema)
    .array()
    .describe('A list of insurance networks that are supported by Google.'),
  'nextPageToken?': type('string').describe(
    'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
  ),
}).describe('Response message for InsuranceNetworkService.ListInsuranceNetworks')

export type ListInsuranceNetworksResponse = typeof ListInsuranceNetworksResponseSchema.infer

export const ListInvitationsResponseSchema = type({
  'invitations?': type(InvitationSchema)
    .array()
    .describe(
      'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
    ),
}).describe('Response message for AccessControl.ListInvitations.')

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const TimeIntervalSchema = type({
  'endDate?': DateSchema.describe('The end date of this period.'),
  'endTime?': TimeOfDaySchema.describe('The end time of this period.'),
  'startDate?': DateSchema.describe('The start date of this period.'),
  'startTime?': TimeOfDaySchema.describe('The start time of this period.'),
}).describe('An interval of time, inclusive. It must contain all fields to be valid.')

export type TimeInterval = typeof TimeIntervalSchema.infer

export const LocalPostEventSchema = type({
  'schedule?': TimeIntervalSchema.describe('Event start and end date/time.'),
  'title?': type('string').describe('Name of the event.'),
}).describe('All the information pertaining to an event featured in a local post.')

export type LocalPostEvent = typeof LocalPostEventSchema.infer

export const LocalPostOfferSchema = type({
  'couponCode?': type('string').describe('Optional. Offer code that is usable in store or online.'),
  'redeemOnlineUrl?': type('string').describe('Optional. Online link to redeem offer.'),
  'termsConditions?': type('string').describe('Optional. Offer terms and conditions.'),
}).describe('Specific fields for offer posts.')

export type LocalPostOffer = typeof LocalPostOfferSchema.infer

export const LocalPostSchema = type({
  'alertType?': type("'ALERT_TYPE_UNSPECIFIED' | 'COVID_19'").describe(
    'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
  ),
  'callToAction?': CallToActionSchema.describe(
    'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
  ),
  'createTime?': type('string').describe('Output only. Time of the creation of the post.'),
  'event?': LocalPostEventSchema.describe(
    'Event information. Required for topic types `EVENT` and `OFFER`.',
  ),
  'languageCode?': type('string').describe('The language of the local post.'),
  'media?': type(MediaItemSchema)
    .array()
    .describe(
      'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
    ),
  'name?': type('string').describe(
    'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
  ),
  'offer?': LocalPostOfferSchema.describe(
    'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
  ),
  'searchUrl?': type('string').describe(
    'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
  ),
  'state?': type("'LOCAL_POST_STATE_UNSPECIFIED' | 'REJECTED' | 'LIVE' | 'PROCESSING'").describe(
    'Output only. The state of the post, indicating what part of its lifecycle it is in.',
  ),
  'summary?': type('string').describe('Description/body of the local post.'),
  'topicType?': type(
    "'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED' | 'STANDARD' | 'EVENT' | 'OFFER' | 'ALERT'",
  ).describe('Required. The topic type of the post: standard, event, offer, or alert.'),
  'updateTime?': type('string').describe(
    'Output only. Time of the last modification of the post made by the user.',
  ),
}).describe(
  'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
)

export type LocalPost = typeof LocalPostSchema.infer

export const ListLocalPostsResponseSchema = type({
  'localPosts?': type(LocalPostSchema).array().describe('The returned list of local posts.'),
  'nextPageToken?': type('string').describe(
    'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
  ),
}).describe('Response message for ListLocalPosts')

export type ListLocalPostsResponse = typeof ListLocalPostsResponseSchema.infer

export const ListLocationAdminsResponseSchema = type({
  'admins?': type(AdminSchema).array().describe('A collection of Admin instances.'),
}).describe('Response message for AccessControl.ListLocationAdmins.')

export type ListLocationAdminsResponse = typeof ListLocationAdminsResponseSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema).array().describe('The locations.'),
  'nextPageToken?': type('string').describe(
    'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The approximate number of Locations in the list irrespective of pagination.',
  ),
}).describe('Response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const ListMediaItemsResponseSchema = type({
  'mediaItems?': type(MediaItemSchema).array().describe('The returned list of media items.'),
  'nextPageToken?': type('string').describe(
    'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
  ),
  'totalMediaItemCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of media items for this location, irrespective of pagination.'),
}).describe('Response message for Media.ListMediaItems.')

export type ListMediaItemsResponse = typeof ListMediaItemsResponseSchema.infer

export const QuestionSchema = type({
  'author?': AuthorSchema.describe('Output only. The author of the question.'),
  'createTime?': type('string').describe(
    'Output only. The timestamp for when the question was written.',
  ),
  'name?': type('string').describe(
    'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
  ),
  'text?': type('string').describe(
    'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
  ),
  'topAnswers?': type(AnswerSchema)
    .array()
    .describe(
      'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
    ),
  'totalAnswerCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. The total number of answers posted for this question.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp for when the question was last modified.',
  ),
  'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of upvotes for the question.',
  ),
}).describe('Represents a single question and some of its answers.')

export type Question = typeof QuestionSchema.infer

export const ListQuestionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
  ),
  'questions?': type(QuestionSchema).array().describe('The requested questions,'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of questions posted for this location across all pages.',
  ),
}).describe('Response message for QuestionsAndAnswers.ListQuestions')

export type ListQuestionsResponse = typeof ListQuestionsResponseSchema.infer

export const ListRecommendedGoogleLocationsResponseSchema = type({
  'googleLocations?': type(GoogleLocationSchema)
    .array()
    .describe(
      'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
    ),
  'nextPageToken?': type('string').describe(
    'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
  ),
}).describe(
  'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
)

export type ListRecommendedGoogleLocationsResponse =
  typeof ListRecommendedGoogleLocationsResponseSchema.infer

export const ListReviewsResponseSchema = type({
  'averageRating?': type('number').describe(
    'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
  ),
  'nextPageToken?': type('string').describe(
    'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
  ),
  'reviews?': type(ReviewSchema).array().describe('The reviews.'),
  'totalReviewCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of reviews for this location.'),
}).describe('Response message for Reviews.ListReviews.')

export type ListReviewsResponse = typeof ListReviewsResponseSchema.infer

export const ListVerificationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
  ),
  'verifications?': type(VerificationSchema).array().describe('List of the verifications.'),
}).describe('Response message for Verifications.ListVerifications.')

export type ListVerificationsResponse = typeof ListVerificationsResponseSchema.infer

export const MetricValueSchema = type({
  'dimensionalValues?': type(DimensionalMetricValueSchema)
    .array()
    .describe('Dimensional values for this metric.'),
  'metric?': type(
    "'METRIC_UNSPECIFIED' | 'ALL' | 'QUERIES_DIRECT' | 'QUERIES_INDIRECT' | 'QUERIES_CHAIN' | 'VIEWS_MAPS' | 'VIEWS_SEARCH' | 'ACTIONS_WEBSITE' | 'ACTIONS_PHONE' | 'ACTIONS_DRIVING_DIRECTIONS' | 'PHOTOS_VIEWS_MERCHANT' | 'PHOTOS_VIEWS_CUSTOMERS' | 'PHOTOS_COUNT_MERCHANT' | 'PHOTOS_COUNT_CUSTOMERS' | 'LOCAL_POST_VIEWS_SEARCH' | 'LOCAL_POST_ACTIONS_CALL_TO_ACTION'",
  ).describe('The metric for which the value applies.'),
  'totalValue?': DimensionalMetricValueSchema.describe(
    'The total aggregated value for this metric. Set for the AGGREGATED_TOTAL option.',
  ),
}).describe('A value for a single Metric from a starting time.')

export type MetricValue = typeof MetricValueSchema.infer

export const LocalPostMetricsSchema = type({
  'localPostName?': 'string',
  'metricValues?': type(MetricValueSchema)
    .array()
    .describe('A list of values for the requested metrics.'),
}).describe('All the metrics requested for a Local Post.')

export type LocalPostMetrics = typeof LocalPostMetricsSchema.infer

export const RegionCountSchema = type({
  'count?': type('string').describe('Number of driving-direction requests from this region.'),
  'label?': type('string').describe('Human-readable label for the region.'),
  'latlng?': LatLngSchema.describe('Center of region.'),
}).describe('A region with its associated request count.')

export type RegionCount = typeof RegionCountSchema.infer

export const TopDirectionSourcesSchema = type({
  'dayCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of days data is aggregated over.',
  ),
  'regionCounts?': type(RegionCountSchema)
    .array()
    .describe('Regions sorted in descending order by count.'),
}).describe('Top regions where driving-direction requests originated from.')

export type TopDirectionSources = typeof TopDirectionSourcesSchema.infer

export const LocationDrivingDirectionMetricsSchema = type({
  'locationName?': type('string').describe(
    'The location resource name this metric value belongs to.',
  ),
  'timeZone?': type('string').describe(
    "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
  ),
  'topDirectionSources?': type(TopDirectionSourcesSchema)
    .array()
    .describe(
      'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
    ),
}).describe(
  'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
)

export type LocationDrivingDirectionMetrics = typeof LocationDrivingDirectionMetricsSchema.infer

export const LocationMetricsSchema = type({
  'locationName?': type('string').describe('The location resource name these values belong to.'),
  'metricValues?': type(MetricValueSchema)
    .array()
    .describe('A list of values for the requested metrics.'),
  'timeZone?': type('string').describe('IANA timezone for the location.'),
}).describe(
  'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
)

export type LocationMetrics = typeof LocationMetricsSchema.infer

export const NotificationsSchema = type({
  'name?': type('string').describe('Output only. The notifications resource name.'),
  'notificationTypes?': type(
    "'NOTIFICATION_TYPE_UNSPECIFIED' | 'GOOGLE_UPDATE' | 'NEW_REVIEW' | 'UPDATED_REVIEW' | 'NEW_CUSTOMER_MEDIA' | 'NEW_QUESTION' | 'UPDATED_QUESTION' | 'NEW_ANSWER' | 'UPDATED_ANSWER' | 'UPDATED_LOCATION_STATE'",
  )
    .array()
    .describe(
      'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
    ),
  'topicName?': type('string').describe(
    'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
  ),
}).describe(
  'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
)

export type Notifications = typeof NotificationsSchema.infer

export const PhoneInputSchema = type({
  'phoneNumber?': type('string').describe(
    'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
  ),
}).describe('Input for PHONE_CALL/SMS verification.')

export type PhoneInput = typeof PhoneInputSchema.infer

export const ReportGoogleLocationRequestSchema = type({
  'locationGroupName?': type('string').describe(
    'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
  ),
  'reportReasonBadLocation?': type(
    "'BAD_LOCATION_REASON_UNSPECIFIED' | 'NOT_A_LOCATION' | 'PERMANENTLY_CLOSED' | 'DOES_NOT_EXIST' | 'SPAM' | 'NOT_A_BUSINESS' | 'MOVED' | 'DUPLICATE'",
  ).describe(
    'The reason for which the user is reporting this location when the issue is with the location itself.',
  ),
  'reportReasonBadRecommendation?': type(
    "'BAD_RECOMMENDATION_REASON_UNSPECIFIED' | 'NOT_A_STORE_FRONT' | 'NOT_PART_OF_SUGGESTED_CHAIN' | 'IRRELEVANT'",
  ).describe(
    'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
  ),
  'reportReasonElaboration?': type('string').describe(
    'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
  ),
  'reportReasonLanguageCode?': type('string').describe(
    'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
  ),
}).describe('Request message for reporting a GoogleLocation.')

export type ReportGoogleLocationRequest = typeof ReportGoogleLocationRequestSchema.infer

export const ReportLocalPostInsightsRequestSchema = type({
  'basicRequest?': BasicMetricsRequestSchema.describe(
    'A request to include basic metric insights in the report. This request applies to all posts requested.',
  ),
  'localPostNames?': type('string[]').describe(
    'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
  ),
}).describe('Request message for Insights.ReportLocalPostInsights')

export type ReportLocalPostInsightsRequest = typeof ReportLocalPostInsightsRequestSchema.infer

export const ReportLocalPostInsightsResponseSchema = type({
  'localPostMetrics?': type(LocalPostMetricsSchema)
    .array()
    .describe('One entry per requested post corresponding to this location.'),
  'name?': 'string',
  'timeZone?': type('string').describe(
    "Time zone (IANA timezone IDs, eg, 'Europe/London') of the location.",
  ),
}).describe('Response message for Insights.ReportLocalPostInsights')

export type ReportLocalPostInsightsResponse = typeof ReportLocalPostInsightsResponseSchema.infer

export const ReportLocationInsightsRequestSchema = type({
  'basicRequest?': BasicMetricsRequestSchema.describe(
    'A request to include basic metric insights in the report.',
  ),
  'drivingDirectionsRequest?': DrivingDirectionMetricsRequestSchema.describe(
    'A request to include insights about driving-direction requests in the report.',
  ),
  'locationNames?': type('string[]').describe(
    'A collection of locations to fetch insights for, specified by their names.',
  ),
}).describe('Request message for Insights.ReportLocationInsights.')

export type ReportLocationInsightsRequest = typeof ReportLocationInsightsRequestSchema.infer

export const ReportLocationInsightsResponseSchema = type({
  'locationDrivingDirectionMetrics?': type(LocationDrivingDirectionMetricsSchema)
    .array()
    .describe('A collection of values for driving direction-related metrics.'),
  'locationMetrics?': type(LocationMetricsSchema)
    .array()
    .describe('A collection of metric values by location.'),
}).describe('Response message for `Insights.ReportLocationInsights`.')

export type ReportLocationInsightsResponse = typeof ReportLocationInsightsResponseSchema.infer

export const SearchChainsResponseSchema = type({
  'chains?': type(ChainSchema)
    .array()
    .describe(
      'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
    ),
}).describe('Response message for Locations.SearchChains.')

export type SearchChainsResponse = typeof SearchChainsResponseSchema.infer

export const SearchGoogleLocationsRequestSchema = type({
  'location?': LocationSchema.describe(
    'Location to search for. If provided, will find locations which match the provided location details.',
  ),
  'query?': type('string').describe(
    'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
  ),
  'resultCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
  ),
}).describe('Request message for GoogleLocations.SearchGoogleLocations.')

export type SearchGoogleLocationsRequest = typeof SearchGoogleLocationsRequestSchema.infer

export const SearchGoogleLocationsResponseSchema = type({
  'googleLocations?': type(GoogleLocationSchema)
    .array()
    .describe(
      'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
    ),
}).describe('Response message for GoogleLocations.SearchGoogleLocations.')

export type SearchGoogleLocationsResponse = typeof SearchGoogleLocationsResponseSchema.infer

export const StructuredServiceItemSchema = type({
  'description?': type('string').describe(
    'Optional. Description of structured service item. The character limit is 300.',
  ),
  'serviceTypeId?': type('string').describe(
    'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
  ),
}).describe('Represents a structured service offered by the merchant. For eg: toilet_installation.')

export type StructuredServiceItem = typeof StructuredServiceItemSchema.infer

export const ServiceItemSchema = type({
  'freeFormServiceItem?': FreeFormServiceItemSchema.describe(
    'This field will be set case of free-form services data.',
  ),
  'isOffered?': type('boolean').describe(
    'Optional. This field decides whether or not the input service is offered by the merchant.',
  ),
  'price?': MoneySchema.describe(
    'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price.',
  ),
  'structuredServiceItem?': StructuredServiceItemSchema.describe(
    'This field will be set case of structured services data.',
  ),
}).describe(
  'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
)

export type ServiceItem = typeof ServiceItemSchema.infer

export const ServiceListSchema = type({
  'name?': type('string').describe(
    'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
  ),
  'serviceItems?': type(ServiceItemSchema)
    .array()
    .describe(
      'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
    ),
}).describe('A service list containing one or more service items.')

export type ServiceList = typeof ServiceListSchema.infer

export const StartUploadMediaItemDataRequestSchema = type({}).describe(
  'Request message for Media.StartUploadMediaItemData.',
)

export type StartUploadMediaItemDataRequest = typeof StartUploadMediaItemDataRequestSchema.infer

export const TransferLocationRequestSchema = type({
  'toAccount?': type('string').describe(
    'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
  ),
}).describe('Request message for Locations.TransferLocation.')

export type TransferLocationRequest = typeof TransferLocationRequestSchema.infer

export const UpsertAnswerRequestSchema = type({
  'answer?': AnswerSchema.describe('The new answer.'),
}).describe('Request message for QuestionsAndAnswers.UpsertAnswer')

export type UpsertAnswerRequest = typeof UpsertAnswerRequestSchema.infer

export const VerifyLocationRequestSchema = type({
  'addressInput?': AddressInputSchema.describe('The input for ADDRESS method.'),
  'context?': ServiceBusinessContextSchema.describe(
    'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
  ),
  'emailInput?': EmailInputSchema.describe('The input for EMAIL method.'),
  'languageCode?': type('string').describe(
    'The BCP 47 language code representing the language that is to be used for the verification process.',
  ),
  'method?': type(
    "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO'",
  ).describe('Verification method.'),
  'phoneInput?': PhoneInputSchema.describe('The input for PHONE_CALL/SMS method'),
}).describe('Request message for Verifications.VerifyLocation.')

export type VerifyLocationRequest = typeof VerifyLocationRequestSchema.infer

export const VerifyLocationResponseSchema = type({
  'verification?': VerificationSchema.describe('The created verification request.'),
}).describe('Response message for Verifications.VerifyLocation.')

export type VerifyLocationResponse = typeof VerifyLocationResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV4AccountsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'name?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountsResponseSchema['~standard'] },
})

export const postV4AccountsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'primaryOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV4AttributesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'categoryId?': 'string',
      'country?': 'string',
      'languageCode?': 'string',
      'name?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAttributeMetadataResponseSchema['~standard'] },
})

export const getV4CategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'regionCode?': 'string',
      'searchTerm?': 'string',
      'view?': "'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListBusinessCategoriesResponseSchema['~standard'] },
})

export const getV4CategoriesBatchGetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'categoryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'languageCode?': 'string',
      'regionCode?': 'string',
      'view?': "'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': BatchGetBusinessCategoriesResponseSchema['~standard'] },
})

export const getV4ChainsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'chainDisplayName?': 'string',
      'resultCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchChainsResponseSchema['~standard'] },
})

export const postV4GoogleLocationsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchGoogleLocationsRequestSchema['~standard'] },
  response: { '~standard': SearchGoogleLocationsResponseSchema['~standard'] },
})

export const getV4NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChainSchema['~standard'] },
})

export const putV4NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': NotificationsSchema['~standard'] },
  response: { '~standard': NotificationsSchema['~standard'] },
})

export const deleteV4NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV4NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': QuestionSchema['~standard'] },
  response: { '~standard': QuestionSchema['~standard'] },
})

export const postV4NameLocalPostsReportInsightsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportLocalPostInsightsRequestSchema['~standard'] },
  response: { '~standard': ReportLocalPostInsightsResponseSchema['~standard'] },
})

export const postV4NameLocationsBatchGetHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchGetLocationsRequestSchema['~standard'] },
  response: { '~standard': BatchGetLocationsResponseSchema['~standard'] },
})

export const postV4NameLocationsBatchGetReviewsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchGetReviewsRequestSchema['~standard'] },
  response: { '~standard': BatchGetReviewsResponseSchema['~standard'] },
})

export const postV4NameLocationsReportInsightsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportLocationInsightsRequestSchema['~standard'] },
  response: { '~standard': ReportLocationInsightsResponseSchema['~standard'] },
})

export const putV4NameReplyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReviewReplySchema['~standard'] },
  response: { '~standard': ReviewReplySchema['~standard'] },
})

export const deleteV4NameReplyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameAcceptHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AcceptInvitationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameAssociateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AssociateLocationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameClearAssociationHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClearLocationAssociationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameCompleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CompleteVerificationRequestSchema['~standard'] },
  response: { '~standard': CompleteVerificationResponseSchema['~standard'] },
})

export const postV4NameDeclineHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeclineInvitationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameFetchVerificationOptionsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FetchVerificationOptionsRequestSchema['~standard'] },
  response: { '~standard': FetchVerificationOptionsResponseSchema['~standard'] },
})

export const postV4NameFindMatchesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FindMatchingLocationsRequestSchema['~standard'] },
  response: { '~standard': FindMatchingLocationsResponseSchema['~standard'] },
})

export const postV4NameGenerateAccountNumberHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenerateAccountNumberRequestSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV4NameGetGoogleUpdatedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGoogleUpdatedLodgingResponseSchema['~standard'] },
})

export const getV4NameGoogleUpdatedHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleUpdatedLocationSchema['~standard'] },
})

export const getV4NameRecommendGoogleLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRecommendedGoogleLocationsResponseSchema['~standard'] },
})

export const postV4NameReportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportGoogleLocationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4NameTransferHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferLocationRequestSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postV4NameVerifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VerifyLocationRequestSchema['~standard'] },
  response: { '~standard': VerifyLocationResponseSchema['~standard'] },
})

export const getV4ParentAdminsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationAdminsResponseSchema['~standard'] },
})

export const postV4ParentAdminsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdminSchema['~standard'] },
  response: { '~standard': AdminSchema['~standard'] },
})

export const getV4ParentAnswersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnswersResponseSchema['~standard'] },
})

export const deleteV4ParentAnswersDeleteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV4ParentAnswersUpsertHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpsertAnswerRequestSchema['~standard'] },
  response: { '~standard': AnswerSchema['~standard'] },
})

export const getV4ParentInsuranceNetworksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInsuranceNetworksResponseSchema['~standard'] },
})

export const getV4ParentInvitationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'targetType?': "'ALL' | 'ACCOUNTS_ONLY' | 'LOCATIONS_ONLY'",
    })['~standard'],
  },
  response: { '~standard': ListInvitationsResponseSchema['~standard'] },
})

export const getV4ParentLocalPostsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocalPostsResponseSchema['~standard'] },
})

export const postV4ParentLocalPostsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LocalPostSchema['~standard'] },
  response: { '~standard': LocalPostSchema['~standard'] },
})

export const getV4ParentLocationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'languageCode?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const postV4ParentLocationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': LocationSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const getV4ParentMediaHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMediaItemsResponseSchema['~standard'] },
})

export const postV4ParentMediaHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': MediaItemSchema['~standard'] },
  response: { '~standard': MediaItemSchema['~standard'] },
})

export const getV4ParentMediaCustomersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomerMediaItemsResponseSchema['~standard'] },
})

export const postV4ParentMediaStartUploadHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StartUploadMediaItemDataRequestSchema['~standard'] },
  response: { '~standard': MediaItemDataRefSchema['~standard'] },
})

export const getV4ParentQuestionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'answersPerQuestion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListQuestionsResponseSchema['~standard'] },
})

export const postV4ParentQuestionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QuestionSchema['~standard'] },
  response: { '~standard': QuestionSchema['~standard'] },
})

export const getV4ParentReviewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReviewsResponseSchema['~standard'] },
})

export const getV4ParentVerificationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVerificationsResponseSchema['~standard'] },
})
