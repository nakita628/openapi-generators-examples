import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for AccessControl.AcceptInvitation.'),
)

export type AcceptInvitationRequest = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const AccessibilitySchema = v.pipe(
  v.partial(
    v.object({
      mobilityAccessible: v.pipe(
        v.boolean(),
        v.description(
          'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
        ),
      ),
      mobilityAccessibleElevator: v.pipe(
        v.boolean(),
        v.description(
          'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
        ),
      ),
      mobilityAccessibleElevatorException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility accessible elevator exception.'),
      ),
      mobilityAccessibleException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility accessible exception.'),
      ),
      mobilityAccessibleParking: v.pipe(
        v.boolean(),
        v.description(
          'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
        ),
      ),
      mobilityAccessibleParkingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility accessible parking exception.'),
      ),
      mobilityAccessiblePool: v.pipe(
        v.boolean(),
        v.description(
          'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
        ),
      ),
      mobilityAccessiblePoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility accessible pool exception.'),
      ),
    }),
  ),
  v.description(
    'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  ),
)

export type Accessibility = v.InferOutput<typeof AccessibilitySchema>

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
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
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
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const OrganizationInfoSchema = v.pipe(
  v.partial(
    v.object({
      phoneNumber: v.pipe(v.string(), v.description('The contact number for the organization.')),
      postalAddress: v.pipe(
        PostalAddressSchema,
        v.description('The postal address for the account.'),
      ),
      registeredDomain: v.pipe(v.string(), v.description('The registered domain for the account.')),
    }),
  ),
  v.description('Additional Info stored for an organization.'),
)

export type OrganizationInfo = v.InferOutput<typeof OrganizationInfoSchema>

export const AccountStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist([
          'ACCOUNT_STATUS_UNSPECIFIED',
          'VERIFIED',
          'UNVERIFIED',
          'VERIFICATION_REQUESTED',
        ]),
        v.description(
          'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates status of the account, such as whether the account has been verified by Google.',
  ),
)

export type AccountState = v.InferOutput<typeof AccountStateSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description(
          'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
        ),
      ),
      accountNumber: v.pipe(v.string(), v.description('Account reference number if provisioned.')),
      name: v.pipe(
        v.string(),
        v.description('The resource name, in the format `accounts/{account_id}`.'),
      ),
      organizationInfo: v.pipe(
        OrganizationInfoSchema,
        v.description(
          'Additional info for an organization. This is populated only for an organization account.',
        ),
      ),
      permissionLevel: v.pipe(
        v.picklist(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']),
        v.description(
          'Output only. Specifies the PermissionLevel the caller has for this account.',
        ),
      ),
      role: v.pipe(
        v.picklist([
          'ACCOUNT_ROLE_UNSPECIFIED',
          'OWNER',
          'CO_OWNER',
          'MANAGER',
          'COMMUNITY_MANAGER',
        ]),
        v.description('Output only. Specifies the AccountRole the caller has for this account.'),
      ),
      state: v.pipe(
        AccountStateSchema,
        v.description('Output only. Indicates the AccountState of this account.'),
      ),
      type: v.pipe(
        v.picklist([
          'ACCOUNT_TYPE_UNSPECIFIED',
          'PERSONAL',
          'LOCATION_GROUP',
          'USER_GROUP',
          'ORGANIZATION',
        ]),
        v.description('Output only. Specifies the AccountType of this account.'),
      ),
    }),
  ),
  v.description(
    "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
  ),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      beachAccess: v.pipe(
        v.boolean(),
        v.description(
          "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
        ),
      ),
      beachAccessException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Beach access exception.'),
      ),
      beachFront: v.pipe(
        v.boolean(),
        v.description(
          'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
        ),
      ),
      beachFrontException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Beach front exception.'),
      ),
      bicycleRental: v.pipe(
        v.boolean(),
        v.description(
          'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
        ),
      ),
      bicycleRentalException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bicycle rental exception.'),
      ),
      boutiqueStores: v.pipe(
        v.boolean(),
        v.description(
          'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
        ),
      ),
      boutiqueStoresException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Boutique stores exception.'),
      ),
      casino: v.pipe(
        v.boolean(),
        v.description(
          'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
        ),
      ),
      casinoException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Casino exception.'),
      ),
      freeBicycleRental: v.pipe(
        v.boolean(),
        v.description(
          'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
        ),
      ),
      freeBicycleRentalException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free bicycle rental exception.'),
      ),
      freeWatercraftRental: v.pipe(
        v.boolean(),
        v.description(
          'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
        ),
      ),
      freeWatercraftRentalException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free Watercraft rental exception.'),
      ),
      gameRoom: v.pipe(
        v.boolean(),
        v.description(
          'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
        ),
      ),
      gameRoomException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Game room exception.'),
      ),
      golf: v.pipe(
        v.boolean(),
        v.description(
          'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
        ),
      ),
      golfException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Golf exception.'),
      ),
      horsebackRiding: v.pipe(
        v.boolean(),
        v.description(
          'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
        ),
      ),
      horsebackRidingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Horseback riding exception.'),
      ),
      nightclub: v.pipe(
        v.boolean(),
        v.description(
          'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
        ),
      ),
      nightclubException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Nightclub exception.'),
      ),
      privateBeach: v.pipe(
        v.boolean(),
        v.description(
          'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
        ),
      ),
      privateBeachException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Private beach exception.'),
      ),
      scuba: v.pipe(
        v.boolean(),
        v.description(
          'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
        ),
      ),
      scubaException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Scuba exception.'),
      ),
      snorkeling: v.pipe(
        v.boolean(),
        v.description(
          'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
        ),
      ),
      snorkelingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Snorkeling exception.'),
      ),
      tennis: v.pipe(
        v.boolean(),
        v.description(
          'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
        ),
      ),
      tennisException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Tennis exception.'),
      ),
      waterSkiing: v.pipe(
        v.boolean(),
        v.description(
          'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
        ),
      ),
      waterSkiingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Water skiing exception.'),
      ),
      watercraftRental: v.pipe(
        v.boolean(),
        v.description(
          'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
        ),
      ),
      watercraftRentalException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Watercraft rental exception.'),
      ),
    }),
  ),
  v.description('Amenities and features related to leisure and play.'),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const AdWordsLocationExtensionsSchema = v.pipe(
  v.partial(
    v.object({
      adPhone: v.pipe(
        v.string(),
        v.description(
          "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
        ),
      ),
    }),
  ),
  v.description('Additional information that is surfaced in AdWords.'),
)

export type AdWordsLocationExtensions = v.InferOutput<typeof AdWordsLocationExtensionsSchema>

export const AddressInputSchema = v.pipe(
  v.partial(
    v.object({
      mailerContactName: v.pipe(
        v.string(),
        v.description('Contact name the mail should be sent to.'),
      ),
    }),
  ),
  v.description('Input for ADDRESS verification.'),
)

export type AddressInput = v.InferOutput<typeof AddressInputSchema>

export const AddressVerificationDataSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description('Address that a postcard can be sent to.'),
      ),
      businessName: v.pipe(v.string(), v.description("Merchant's business name.")),
    }),
  ),
  v.description('Display data for verifications through postcard.'),
)

export type AddressVerificationData = v.InferOutput<typeof AddressVerificationDataSchema>

export const AdminSchema = v.pipe(
  v.partial(
    v.object({
      adminName: v.pipe(
        v.string(),
        v.description(
          "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
        ),
      ),
      pendingInvitation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
        ),
      ),
      role: v.pipe(
        v.picklist(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER']),
        v.description(
          'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
        ),
      ),
    }),
  ),
  v.description('An administrator of an Account or a Location.'),
)

export type Admin = v.InferOutput<typeof AdminSchema>

export const AuthorSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the user')),
      profilePhotoUrl: v.pipe(v.string(), v.description('The profile photo URL of the user.')),
      type: v.pipe(
        v.picklist(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT']),
        v.description('The type of user the author is.'),
      ),
    }),
  ),
  v.description('Represents the author of a question or answer'),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const AnswerSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(AuthorSchema, v.description('Output only. The author of the answer.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the answer was written.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the answer was last modified.'),
      ),
      upvoteCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of upvotes for the answer.'),
      ),
    }),
  ),
  v.description('Represents an answer to a question'),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const AssociateLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      placeId: v.pipe(
        v.string(),
        v.description('The association to establish. If not set, it indicates no match.'),
      ),
    }),
  ),
  v.description('Request message for Locations.AssociateLocationRequest.'),
)

export type AssociateLocationRequest = v.InferOutput<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      setValues: v.pipe(v.array(v.string()), v.description('Enum values that are set.')),
      unsetValues: v.pipe(v.array(v.string()), v.description('Enum values that are unset.')),
    }),
  ),
  v.description(
    'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  ),
)

export type RepeatedEnumAttributeValue = v.InferOutput<typeof RepeatedEnumAttributeValueSchema>

export const UrlAttributeValueSchema = v.pipe(
  v.partial(v.object({ url: v.pipe(v.string(), v.description('The URL.')) })),
  v.description('Values for an attribute with a `value_type` of URL.'),
)

export type UrlAttributeValue = v.InferOutput<typeof UrlAttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      attributeId: v.pipe(
        v.string(),
        v.description('The ID of the attribute. Attribute IDs are provided by Google.'),
      ),
      repeatedEnumValue: v.pipe(
        RepeatedEnumAttributeValueSchema,
        v.description(
          'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
        ),
      ),
      urlValues: v.pipe(
        v.array(UrlAttributeValueSchema),
        v.description(
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
        ),
      ),
      valueType: v.pipe(
        v.picklist(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM']),
        v.description(
          'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
        ),
      ),
      values: v.pipe(
        v.array(v.any()),
        v.description(
          'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
        ),
      ),
    }),
  ),
  v.description(
    'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeValueMetadataSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
        ),
      ),
      value: v.pipe(v.any(), v.description('The attribute value.')),
    }),
  ),
  v.description('Metadata for supported attribute values.'),
)

export type AttributeValueMetadata = v.InferOutput<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      attributeId: v.pipe(v.string(), v.description('The ID of the attribute.')),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The localized display name for the attribute, if available; otherwise, the English display name.',
        ),
      ),
      groupDisplayName: v.pipe(
        v.string(),
        v.description(
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
        ),
      ),
      isDeprecated: v.pipe(
        v.boolean(),
        v.description(
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
        ),
      ),
      isRepeatable: v.pipe(
        v.boolean(),
        v.description(
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
        ),
      ),
      valueMetadata: v.pipe(
        v.array(AttributeValueMetadataSchema),
        v.description(
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
        ),
      ),
      valueType: v.pipe(
        v.picklist(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM']),
        v.description(
          'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  ),
)

export type AttributeMetadata = v.InferOutput<typeof AttributeMetadataSchema>

export const AttributionSchema = v.pipe(
  v.partial(
    v.object({
      profileName: v.pipe(
        v.string(),
        v.description('The user name to attribute the media item to.'),
      ),
      profilePhotoUrl: v.pipe(
        v.string(),
        v.description("URL of the attributed user's profile photo thumbnail."),
      ),
      profileUrl: v.pipe(
        v.string(),
        v.description("The URL of the attributed user's Google Maps profile page."),
      ),
      takedownUrl: v.pipe(
        v.string(),
        v.description(
          'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
        ),
      ),
    }),
  ),
  v.description(
    "Attribution information for customer media items, such as the contributor's name and profile picture.",
  ),
)

export type Attribution = v.InferOutput<typeof AttributionSchema>

export const MetricRequestSchema = v.pipe(
  v.partial(
    v.object({
      metric: v.pipe(
        v.picklist([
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
        ]),
        v.description('The requested metric.'),
      ),
      options: v.pipe(
        v.array(
          v.picklist([
            'METRIC_OPTION_UNSPECIFIED',
            'AGGREGATED_TOTAL',
            'AGGREGATED_DAILY',
            'BREAKDOWN_DAY_OF_WEEK',
            'BREAKDOWN_HOUR_OF_DAY',
          ]),
        ),
        v.description('How the values should appear when returned.'),
      ),
    }),
  ),
  v.description(
    'A request to return values for one metric and the options for how those values should be returned.',
  ),
)

export type MetricRequest = v.InferOutput<typeof MetricRequestSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Epoch timestamp for the end of the range (exclusive).'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Epoch timestamp for the start of the range (inclusive).'),
      ),
    }),
  ),
  v.description(
    'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
  ),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const BasicMetricsRequestSchema = v.pipe(
  v.partial(
    v.object({
      metricRequests: v.pipe(
        v.array(MetricRequestSchema),
        v.description(
          'A collection of metrics to return values for including the options for how the data should be returned.',
        ),
      ),
      timeRange: v.pipe(
        TimeRangeSchema,
        v.description(
          'The range to gather metrics for. The maximum range is 18 months from the request date. In some cases, the data may still be missing for days close to the request date. Missing data will be specified in the `metricValues` in the response.',
        ),
      ),
    }),
  ),
  v.description('A request for basic metric insights.'),
)

export type BasicMetricsRequest = v.InferOutput<typeof BasicMetricsRequestSchema>

export const MoreHoursTypeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable English display name for the hours type.'),
        v.metadata({ readOnly: true }),
      ),
      hoursTypeId: v.pipe(
        v.string(),
        v.description('Output only. A stable ID provided by Google for this hours type.'),
        v.metadata({ readOnly: true }),
      ),
      localizedDisplayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable localized display name for the hours type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('More hours types that a business can offers, in addition to its regular hours.'),
)

export type MoreHoursType = v.InferOutput<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The human-readable display name for the service type.'),
        v.metadata({ readOnly: true }),
      ),
      serviceTypeId: v.pipe(
        v.string(),
        v.description('Output only. A stable ID (provided by Google) for this service type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A message describing a service type that the business offers.'),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description(
          '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
        ),
      ),
      moreHoursTypes: v.pipe(
        v.array(MoreHoursTypeSchema),
        v.description(
          'Output only. More hours types that are available for this business category.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceTypes: v.pipe(
        v.array(ServiceTypeSchema),
        v.description(
          '@OutputOnly. A list of all the service types that are available for this business category.',
        ),
      ),
    }),
  ),
  v.description(
    'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
  ),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const BatchGetBusinessCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.array(CategorySchema),
        v.description(
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
        ),
      ),
    }),
  ),
  v.description('Response message for BusinessCategories.BatchGetBusinessCategories.'),
)

export type BatchGetBusinessCategoriesResponse = v.InferOutput<
  typeof BatchGetBusinessCategoriesResponseSchema
>

export const BatchGetLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      locationNames: v.pipe(
        v.array(v.string()),
        v.description('A collection of locations to fetch, specified by their names.'),
      ),
    }),
  ),
  v.description('Request message for Locations.BatchGetLocations.'),
)

export type BatchGetLocationsRequest = v.InferOutput<typeof BatchGetLocationsRequestSchema>

export const LatLngSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
      ),
    }),
  ),
  v.description(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
  ),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const LocationKeySchema = v.pipe(
  v.partial(
    v.object({
      explicitNoPlaceId: v.pipe(
        v.boolean(),
        v.description(
          'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
        ),
      ),
      placeId: v.pipe(
        v.string(),
        v.description(
          'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
        ),
      ),
      plusPageId: v.pipe(
        v.string(),
        v.description(
          'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
        ),
      ),
    }),
  ),
  v.description('Alternate/surrogate key references for a location.'),
)

export type LocationKey = v.InferOutput<typeof LocationKeySchema>

export const LocationStateSchema = v.pipe(
  v.partial(
    v.object({
      canDelete: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the location can be deleted using the Google My Business API.',
        ),
      ),
      canHaveFoodMenus: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing is eligible for food menu.'),
        v.metadata({ readOnly: true }),
      ),
      canModifyServiceList: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the listing can modify a ServiceList.'),
        v.metadata({ readOnly: true }),
      ),
      canOperateHealthData: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can operate on Health data.'),
        v.metadata({ readOnly: true }),
      ),
      canOperateLodgingData: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can operate on Lodging data.'),
        v.metadata({ readOnly: true }),
      ),
      canUpdate: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location can be updated.'),
      ),
      hasPendingEdits: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
        ),
      ),
      hasPendingVerification: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the location has pending verification requests.',
        ),
      ),
      isDisabled: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location is disabled.'),
      ),
      isDisconnected: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
        ),
      ),
      isDuplicate: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the location is a duplicate of another location.',
        ),
      ),
      isGoogleUpdated: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the place ID associated with this location has updates.',
        ),
      ),
      isLocalPostApiDisabled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
        ),
      ),
      isPendingReview: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the review of the location is pending.'),
      ),
      isPublished: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location is published.'),
      ),
      isSuspended: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
        ),
      ),
      isVerified: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location is verified.'),
      ),
      needsReverification: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the location requires reverification.'),
      ),
    }),
  ),
  v.description(
    'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
  ),
)

export type LocationState = v.InferOutput<typeof LocationStateSchema>

export const DuplicateSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        v.picklist(['ACCESS_UNSPECIFIED', 'ACCESS_UNKNOWN', 'ALLOWED', 'INSUFFICIENT']),
        v.description('Indicates whether the user has access to the location it duplicates.'),
      ),
      locationName: v.pipe(
        v.string(),
        v.description(
          'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
        ),
      ),
      placeId: v.pipe(
        v.string(),
        v.description('The place ID of the location that this duplicates.'),
      ),
    }),
  ),
  v.description('Information about the location that this location duplicates.'),
)

export type Duplicate = v.InferOutput<typeof DuplicateSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      duplicate: v.pipe(
        DuplicateSchema,
        v.description(
          'Information about the location that this location duplicates. Only present when `location_state.is_duplicate` is true. Deprecated: We are no longer supporting detailed information for duplicates.',
        ),
      ),
      mapsUrl: v.pipe(v.string(), v.description('A link to the location on Maps.')),
      newReviewUrl: v.pipe(
        v.string(),
        v.description(
          'A link to the page on Google Search where a customer can leave a review for the location.',
        ),
      ),
    }),
  ),
  v.description('Additional non-user-editable information about the location.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const TimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      closeDay: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Indicates the day of the week this period ends on.'),
      ),
      closeTime: v.pipe(
        v.string(),
        v.description(
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
        ),
      ),
      openDay: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Indicates the day of the week this period starts on.'),
      ),
      openTime: v.pipe(
        v.string(),
        v.description(
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  ),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const MoreHoursSchema = v.pipe(
  v.partial(
    v.object({
      hoursTypeId: v.pipe(
        v.string(),
        v.description(
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
        ),
      ),
      periods: v.pipe(
        v.array(TimePeriodSchema),
        v.description(
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
        ),
      ),
    }),
  ),
  v.description('The time periods during which a location is open for certain types of business.'),
)

export type MoreHours = v.InferOutput<typeof MoreHoursSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const OpenInfoSchema = v.pipe(
  v.partial(
    v.object({
      canReopen: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether this business is eligible for re-open.'),
      ),
      openingDate: v.pipe(
        DateSchema,
        v.description(
          'The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'OPEN_FOR_BUSINESS_UNSPECIFIED',
          'OPEN',
          'CLOSED_PERMANENTLY',
          'CLOSED_TEMPORARILY',
        ]),
        v.description(
          'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
        ),
      ),
    }),
  ),
  v.description('Information related to the opening state of the business.'),
)

export type OpenInfo = v.InferOutput<typeof OpenInfoSchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the price list, section, or item.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. Display name for the price list, section, or item.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
        ),
      ),
    }),
  ),
  v.description('Label to be used when displaying the price list, section, or item.'),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.description(
          'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
        ),
      ),
      labels: v.pipe(
        v.array(LabelSchema),
        v.description(
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
        ),
      ),
      price: v.pipe(MoneySchema, v.description('Optional. Price of the item.')),
    }),
  ),
  v.description(
    'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
  ),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const SectionSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(ItemSchema),
        v.description('Items that are contained within this section of the price list.'),
      ),
      labels: v.pipe(
        v.array(LabelSchema),
        v.description(
          'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
        ),
      ),
      sectionId: v.pipe(
        v.string(),
        v.description(
          'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
        ),
      ),
      sectionType: v.pipe(
        v.picklist(['SECTION_TYPE_UNSPECIFIED', 'FOOD', 'SERVICES']),
        v.description('Optional. Type of the current price list section. Default value is FOOD.'),
      ),
    }),
  ),
  v.description('A section of the price list containing one or more items.'),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const PriceListSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.array(LabelSchema),
        v.description('Required. Language-tagged labels for the price list.'),
      ),
      priceListId: v.pipe(
        v.string(),
        v.description(
          'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
        ),
      ),
      sections: v.pipe(
        v.array(SectionSchema),
        v.description(
          'Required. Sections for this price list. Each price list must contain at least one section.',
        ),
      ),
      sourceUrl: v.pipe(
        v.string(),
        v.description(
          'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
        ),
      ),
    }),
  ),
  v.description(
    'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
  ),
)

export type PriceList = v.InferOutput<typeof PriceListSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the location in your own voice, not editable by anyone else.',
        ),
      ),
    }),
  ),
  v.description("All information pertaining to the location's profile."),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const BusinessHoursSchema = v.pipe(
  v.partial(
    v.object({
      periods: v.pipe(
        v.array(TimePeriodSchema),
        v.description(
          'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  ),
)

export type BusinessHours = v.InferOutput<typeof BusinessHoursSchema>

export const RelationshipDataSchema = v.pipe(
  v.partial(
    v.object({
      parentChain: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Chain that this location is member of. How to find Chain ID',
        ),
      ),
    }),
  ),
  v.description('Information of all parent and children locations related to this one.'),
)

export type RelationshipData = v.InferOutput<typeof RelationshipDataSchema>

export const PlaceInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The localized name of the place. For example, `Scottsdale, AZ`.'),
      ),
      placeId: v.pipe(
        v.string(),
        v.description(
          'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
        ),
      ),
    }),
  ),
  v.description("Defines an area that's represented by a place ID."),
)

export type PlaceInfo = v.InferOutput<typeof PlaceInfoSchema>

export const PlacesSchema = v.pipe(
  v.partial(
    v.object({
      placeInfos: v.pipe(
        v.array(PlaceInfoSchema),
        v.description('The areas represented by place IDs. Limited to a maximum of 20 places.'),
      ),
    }),
  ),
  v.description('Defines the union of areas represented by a set of places.'),
)

export type Places = v.InferOutput<typeof PlacesSchema>

export const PointRadiusSchema = v.pipe(
  v.partial(
    v.object({
      latlng: v.pipe(
        LatLngSchema,
        v.description(
          'The latitude/longitude that specifies the center of an area defined by the radius.',
        ),
      ),
      radiusKm: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The distance in kilometers of the area around the point.'),
      ),
    }),
  ),
  v.description('A radius around a particular point (latitude/longitude).'),
)

export type PointRadius = v.InferOutput<typeof PointRadiusSchema>

export const ServiceAreaBusinessSchema = v.pipe(
  v.partial(
    v.object({
      businessType: v.pipe(
        v.picklist([
          'BUSINESS_TYPE_UNSPECIFIED',
          'CUSTOMER_LOCATION_ONLY',
          'CUSTOMER_AND_BUSINESS_LOCATION',
        ]),
        v.description('Indicates the type of the service area business.'),
      ),
      places: v.pipe(
        PlacesSchema,
        v.description('The area that this business serves defined through a set of places.'),
      ),
      radius: v.pipe(
        PointRadiusSchema,
        v.description('Output only. The area that this business serves centered around a point.'),
      ),
    }),
  ),
  v.description(
    "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  ),
)

export type ServiceAreaBusiness = v.InferOutput<typeof ServiceAreaBusinessSchema>

export const SpecialHourPeriodSchema = v.pipe(
  v.partial(
    v.object({
      closeTime: v.pipe(
        v.string(),
        v.description(
          'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
        ),
      ),
      endDate: v.pipe(
        DateSchema,
        v.description(
          'The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
        ),
      ),
      isClosed: v.pipe(
        v.boolean(),
        v.description(
          'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
        ),
      ),
      openTime: v.pipe(
        v.string(),
        v.description(
          'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description('The calendar date this special hour period starts on.'),
      ),
    }),
  ),
  v.description(
    "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  ),
)

export type SpecialHourPeriod = v.InferOutput<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = v.pipe(
  v.partial(
    v.object({
      specialHourPeriods: v.pipe(
        v.array(SpecialHourPeriodSchema),
        v.description("A list of exceptions to the business's regular hours."),
      ),
    }),
  ),
  v.description(
    "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  ),
)

export type SpecialHours = v.InferOutput<typeof SpecialHoursSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      adWordsLocationExtensions: v.pipe(
        AdWordsLocationExtensionsSchema,
        v.description('Additional information that is surfaced in AdWords.'),
      ),
      additionalCategories: v.pipe(
        v.array(CategorySchema),
        v.description(
          "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
        ),
      ),
      additionalPhones: v.pipe(
        v.array(v.string()),
        v.description(
          'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
        ),
      ),
      address: v.pipe(
        PostalAddressSchema,
        v.description(
          'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
        ),
      ),
      attributes: v.pipe(v.array(AttributeSchema), v.description('Attributes for this location.')),
      labels: v.pipe(
        v.array(v.string()),
        v.description(
          'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description('The language of the location. Set during creation and not updateable.'),
      ),
      latlng: v.pipe(
        LatLngSchema,
        v.description(
          'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
        ),
      ),
      locationKey: v.pipe(
        LocationKeySchema,
        v.description(
          'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
        ),
      ),
      locationName: v.pipe(
        v.string(),
        v.description(
          'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
        ),
      ),
      locationState: v.pipe(
        LocationStateSchema,
        v.description(
          'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
        ),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description('Output Only. Additional non-user-editable information.'),
      ),
      moreHours: v.pipe(
        v.array(MoreHoursSchema),
        v.description("More hours for a business's different departments or specific customers."),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
        ),
      ),
      openInfo: v.pipe(
        OpenInfoSchema,
        v.description('A flag that indicates whether the location is currently open for business.'),
      ),
      priceLists: v.pipe(
        v.array(PriceListSchema),
        v.description('Price list information for this location.'),
      ),
      primaryCategory: v.pipe(
        CategorySchema,
        v.description('Category that best describes the core business this location engages in.'),
      ),
      primaryPhone: v.pipe(
        v.string(),
        v.description(
          'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
        ),
      ),
      profile: v.pipe(
        ProfileSchema,
        v.description(
          'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
        ),
      ),
      regularHours: v.pipe(BusinessHoursSchema, v.description('Operating hours for the business.')),
      relationshipData: v.pipe(
        RelationshipDataSchema,
        v.description('All locations and chain related to this one.'),
      ),
      serviceArea: v.pipe(
        ServiceAreaBusinessSchema,
        v.description(
          "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
        ),
      ),
      specialHours: v.pipe(
        SpecialHoursSchema,
        v.description(
          'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
        ),
      ),
      storeCode: v.pipe(
        v.string(),
        v.description(
          'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
        ),
      ),
      websiteUrl: v.pipe(
        v.string(),
        v.description(
          'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
        ),
      ),
    }),
  ),
  v.description(
    'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const BatchGetLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(v.array(LocationSchema), v.description('A collection of locations.')),
    }),
  ),
  v.description('Response message for Locations.BatchGetLocations.'),
)

export type BatchGetLocationsResponse = v.InferOutput<typeof BatchGetLocationsResponseSchema>

export const BatchGetReviewsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ignoreRatingOnlyReviews: v.pipe(
        v.boolean(),
        v.description('Whether to ignore rating-only reviews.'),
      ),
      locationNames: v.pipe(
        v.array(v.string()),
        v.description('A collection of locations to fetch reviews for, specified by their names.'),
      ),
      orderBy: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('How many reviews to fetch per page. The default value is 200.'),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description('If specified, it fetches the next page of reviews.'),
      ),
    }),
  ),
  v.description('Request message for Reviews.BatchGetReviews.'),
)

export type BatchGetReviewsRequest = v.InferOutput<typeof BatchGetReviewsRequestSchema>

export const ReviewReplySchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(
        v.string(),
        v.description(
          'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the reply was last modified.'),
      ),
    }),
  ),
  v.description("Represents the location owner/manager's reply to a review."),
)

export type ReviewReply = v.InferOutput<typeof ReviewReplySchema>

export const ReviewerSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
        ),
      ),
      isAnonymous: v.pipe(
        v.boolean(),
        v.description('Indicates whether the reviewer has opted to remain anonymous.'),
      ),
      profilePhotoUrl: v.pipe(
        v.string(),
        v.description(
          'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
        ),
      ),
    }),
  ),
  v.description('Represents the author of the review.'),
)

export type Reviewer = v.InferOutput<typeof ReviewerSchema>

export const ReviewSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(
        v.string(),
        v.description('The body of the review as plain text with markups.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('The timestamp for when the review was written.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
        ),
      ),
      reviewId: v.pipe(v.string(), v.description('The encrypted unique identifier.')),
      reviewReply: v.pipe(
        ReviewReplySchema,
        v.description("The owner/manager of this location's reply to this review."),
      ),
      reviewer: v.pipe(ReviewerSchema, v.description('The author of the review.')),
      starRating: v.pipe(
        v.picklist(['STAR_RATING_UNSPECIFIED', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE']),
        v.description('The star rating of the review.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('The timestamp for when the review was last modified.'),
      ),
    }),
  ),
  v.description('Output only. Represents a review for a location.'),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const LocationReviewSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Location resource name.')),
      review: v.pipe(ReviewSchema, v.description('A review for the location.')),
    }),
  ),
  v.description('Represents a review with location information.'),
)

export type LocationReview = v.InferOutput<typeof LocationReviewSchema>

export const BatchGetReviewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locationReviews: v.pipe(
        v.array(LocationReviewSchema),
        v.description('Reviews with location information.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
        ),
      ),
    }),
  ),
  v.description('Response message for Reviews.BatchGetReviews.'),
)

export type BatchGetReviewsResponse = v.InferOutput<typeof BatchGetReviewsResponseSchema>

export const BusinessSchema = v.pipe(
  v.partial(
    v.object({
      businessCenter: v.pipe(
        v.boolean(),
        v.description(
          'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
        ),
      ),
      businessCenterException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Business center exception.'),
      ),
      meetingRooms: v.pipe(
        v.boolean(),
        v.description(
          'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
        ),
      ),
      meetingRoomsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Meeting rooms count. The number of meeting rooms at the property.'),
      ),
      meetingRoomsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Meeting rooms count exception.'),
      ),
      meetingRoomsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Meeting rooms exception.'),
      ),
    }),
  ),
  v.description('Features of the property of specific interest to the business traveler.'),
)

export type Business = v.InferOutput<typeof BusinessSchema>

export const CallToActionSchema = v.pipe(
  v.partial(
    v.object({
      actionType: v.pipe(
        v.picklist([
          'ACTION_TYPE_UNSPECIFIED',
          'BOOK',
          'ORDER',
          'SHOP',
          'LEARN_MORE',
          'SIGN_UP',
          'GET_OFFER',
          'CALL',
        ]),
        v.description('The type of action that will be performed.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
        ),
      ),
    }),
  ),
  v.description('An action that is performed when the user clicks through the post'),
)

export type CallToAction = v.InferOutput<typeof CallToActionSchema>

export const CaloriesFactSchema = v.pipe(
  v.partial(
    v.object({
      lowerAmount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Lower amount of calories'),
      ),
      unit: v.pipe(
        v.picklist(['ENERGY_UNIT_UNSPECIFIED', 'CALORIE', 'JOULE']),
        v.description('Required. Unit of the given calories information.'),
      ),
      upperAmount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Upper amount of calories'),
      ),
    }),
  ),
  v.description(
    'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  ),
)

export type CaloriesFact = v.InferOutput<typeof CaloriesFactSchema>

export const ChainNameSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name for this chain.')),
      languageCode: v.pipe(v.string(), v.description('The BCP 47 code of language of the name.')),
    }),
  ),
  v.description('Name to be used when displaying the chain.'),
)

export type ChainName = v.InferOutput<typeof ChainNameSchema>

export const ChainUrlSchema = v.pipe(
  v.partial(v.object({ url: v.pipe(v.string(), v.description('The url for this chain.')) })),
  v.description('Url to be used when displaying the chain.'),
)

export type ChainUrl = v.InferOutput<typeof ChainUrlSchema>

export const ChainSchema = v.pipe(
  v.partial(
    v.object({
      chainNames: v.pipe(v.array(ChainNameSchema), v.description('Names of the chain.')),
      locationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of locations that are part of this chain.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("The chain's resource name, in the format `chains/{chain_place_id}`."),
      ),
      websites: v.pipe(v.array(ChainUrlSchema), v.description('Websites of the chain.')),
    }),
  ),
  v.description("A chain is a brand that your business's locations can be affiliated with."),
)

export type Chain = v.InferOutput<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for Locations.ClearLocationAssociationRequest.'),
)

export type ClearLocationAssociationRequest = v.InferOutput<
  typeof ClearLocationAssociationRequestSchema
>

export const CompleteVerificationRequestSchema = v.pipe(
  v.partial(
    v.object({
      pin: v.pipe(
        v.string(),
        v.description('PIN code received by the merchant to complete the verification.'),
      ),
    }),
  ),
  v.description('Request message for Verifications.CompleteVerificationAction.'),
)

export type CompleteVerificationRequest = v.InferOutput<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('The timestamp when the verification is requested.'),
      ),
      method: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
        ]),
        v.description('The method of the verification.'),
      ),
      name: v.pipe(v.string(), v.description('Resource name of the verification.')),
      state: v.pipe(
        v.picklist(['VERIFICATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED']),
        v.description('The state of the verification.'),
      ),
    }),
  ),
  v.description('A verification represents a verification attempt on a location.'),
)

export type Verification = v.InferOutput<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      verification: v.pipe(VerificationSchema, v.description('The completed verification.')),
    }),
  ),
  v.description('Response message for Verifications.CompleteVerificationAction.'),
)

export type CompleteVerificationResponse = v.InferOutput<typeof CompleteVerificationResponseSchema>

export const ConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      freeWifi: v.pipe(
        v.boolean(),
        v.description('Free wifi. The hotel offers guests wifi for free.'),
      ),
      freeWifiException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free wifi exception.'),
      ),
      publicAreaWifiAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
        ),
      ),
      publicAreaWifiAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Public area wifi available exception.'),
      ),
      publicInternetTerminal: v.pipe(
        v.boolean(),
        v.description(
          'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
        ),
      ),
      publicInternetTerminalException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Public internet terminal exception.'),
      ),
      wifiAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
        ),
      ),
      wifiAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Wifi available exception.'),
      ),
    }),
  ),
  v.description(
    'The ways in which the property provides guests with the ability to access the internet.',
  ),
)

export type Connectivity = v.InferOutput<typeof ConnectivitySchema>

export const DeclineInvitationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for AccessControl.DeclineInvitation.'),
)

export type DeclineInvitationRequest = v.InferOutput<typeof DeclineInvitationRequestSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const TimeDimensionSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description(
          'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
        ),
      ),
      timeOfDay: v.pipe(
        TimeOfDaySchema,
        v.description(
          'The hour of the day (0 to 23) this value corresponds to. Set for BREAKDOWN_HOUR_OF_DAY option.',
        ),
      ),
      timeRange: v.pipe(
        TimeRangeSchema,
        v.description(
          'The range of time this value covers. Set for AGGREGATED_TOTAL and AGGREGATED_DAILY options.',
        ),
      ),
    }),
  ),
  v.description('The dimension for which data is divided over.'),
)

export type TimeDimension = v.InferOutput<typeof TimeDimensionSchema>

export const DimensionalMetricValueSchema = v.pipe(
  v.partial(
    v.object({
      metricOption: v.pipe(
        v.picklist([
          'METRIC_OPTION_UNSPECIFIED',
          'AGGREGATED_TOTAL',
          'AGGREGATED_DAILY',
          'BREAKDOWN_DAY_OF_WEEK',
          'BREAKDOWN_HOUR_OF_DAY',
        ]),
        v.description('The option that requested this dimensional value.'),
      ),
      timeDimension: v.pipe(TimeDimensionSchema, v.description('The dimension for the value.')),
      value: v.pipe(
        v.string(),
        v.description('The value. If no value is set, then the requested data is missing.'),
      ),
    }),
  ),
  v.description('A value for a single metric with a given time dimension.'),
)

export type DimensionalMetricValue = v.InferOutput<typeof DimensionalMetricValueSchema>

export const DimensionsSchema = v.pipe(
  v.partial(
    v.object({
      heightPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the media item, in pixels.'),
      ),
      widthPixels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the media item, in pixels.'),
      ),
    }),
  ),
  v.description('Dimensions of the media item.'),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const DrivingDirectionMetricsRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
        ),
      ),
      numDays: v.pipe(
        v.picklist(['SEVEN', 'THIRTY', 'NINETY']),
        v.description(
          'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
        ),
      ),
    }),
  ),
  v.description('A request for driving direction insights.'),
)

export type DrivingDirectionMetricsRequest = v.InferOutput<
  typeof DrivingDirectionMetricsRequestSchema
>

export const EmailInputSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
        ),
      ),
    }),
  ),
  v.description('Input for EMAIL verification.'),
)

export type EmailInput = v.InferOutput<typeof EmailInputSchema>

export const EmailVerificationDataSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(
        v.string(),
        v.description('Domain name in the email address. e.g. "gmail.com" in foo@gmail.com'),
      ),
      isUserNameEditable: v.pipe(
        v.boolean(),
        v.description('Whether client is allowed to provide a different user name.'),
      ),
      userName: v.pipe(
        v.string(),
        v.description('User name in the email address. e.g. "foo" in foo@gmail.com'),
      ),
    }),
  ),
  v.description('Display data for verifications through email.'),
)

export type EmailVerificationData = v.InferOutput<typeof EmailVerificationDataSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnhancedCleaningSchema = v.pipe(
  v.partial(
    v.object({
      commercialGradeDisinfectantCleaning: v.pipe(
        v.boolean(),
        v.description('Commercial-grade disinfectant used to clean the property.'),
      ),
      commercialGradeDisinfectantCleaningException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Commercial grade disinfectant cleaning exception.'),
      ),
      commonAreasEnhancedCleaning: v.pipe(
        v.boolean(),
        v.description('Enhanced cleaning of common areas.'),
      ),
      commonAreasEnhancedCleaningException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Common areas enhanced cleaning exception.'),
      ),
      employeesTrainedCleaningProcedures: v.pipe(
        v.boolean(),
        v.description('Employees trained in COVID-19 cleaning procedures.'),
      ),
      employeesTrainedCleaningProceduresException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Employees trained cleaning procedures exception.'),
      ),
      employeesTrainedThoroughHandWashing: v.pipe(
        v.boolean(),
        v.description('Employees trained in thorough hand-washing.'),
      ),
      employeesTrainedThoroughHandWashingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Employees trained thorough hand washing exception.'),
      ),
      employeesWearProtectiveEquipment: v.pipe(
        v.boolean(),
        v.description('Employees wear masks, face shields, and/or gloves.'),
      ),
      employeesWearProtectiveEquipmentException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Employees wear protective equipment exception.'),
      ),
      guestRoomsEnhancedCleaning: v.pipe(
        v.boolean(),
        v.description('Enhanced cleaning of guest rooms.'),
      ),
      guestRoomsEnhancedCleaningException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Guest rooms enhanced cleaning exception.'),
      ),
    }),
  ),
  v.description('Enhanced cleaning measures implemented by the hotel during COVID-19.'),
)

export type EnhancedCleaning = v.InferOutput<typeof EnhancedCleaningSchema>

export const FamiliesSchema = v.pipe(
  v.partial(
    v.object({
      babysitting: v.pipe(
        v.boolean(),
        v.description(
          'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
        ),
      ),
      babysittingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Babysitting exception.'),
      ),
      kidsActivities: v.pipe(
        v.boolean(),
        v.description(
          'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
        ),
      ),
      kidsActivitiesException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Kids activities exception.'),
      ),
      kidsClub: v.pipe(
        v.boolean(),
        v.description(
          'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
        ),
      ),
      kidsClubException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Kids club exception.'),
      ),
    }),
  ),
  v.description('Services and amenities for families and young guests.'),
)

export type Families = v.InferOutput<typeof FamiliesSchema>

export const ServiceBusinessContextSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        PostalAddressSchema,
        v.description(
          'The verification address of the location. It is used to either enable more verification options or send a postcard.',
        ),
      ),
    }),
  ),
  v.description('Additional data for service business verification.'),
)

export type ServiceBusinessContext = v.InferOutput<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        ServiceBusinessContextSchema,
        v.description(
          'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
        ),
      ),
    }),
  ),
  v.description('Request message for Verifications.FetchVerificationOptions.'),
)

export type FetchVerificationOptionsRequest = v.InferOutput<
  typeof FetchVerificationOptionsRequestSchema
>

export const PhoneVerificationDataSchema = v.pipe(
  v.partial(
    v.object({
      phoneNumber: v.pipe(v.string(), v.description('Phone number that the PIN will be sent to.')),
    }),
  ),
  v.description('Display Data for verifications through phone, e.g. phone call, sms.'),
)

export type PhoneVerificationData = v.InferOutput<typeof PhoneVerificationDataSchema>

export const VerificationOptionSchema = v.pipe(
  v.partial(
    v.object({
      addressData: v.pipe(
        AddressVerificationDataSchema,
        v.description('Set only if the method is MAIL.'),
      ),
      emailData: v.pipe(
        EmailVerificationDataSchema,
        v.description('Set only if the method is EMAIL.'),
      ),
      phoneData: v.pipe(
        PhoneVerificationDataSchema,
        v.description('Set only if the method is PHONE_CALL or SMS.'),
      ),
      verificationMethod: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
        ]),
        v.description('Method to verify the location.'),
      ),
    }),
  ),
  v.description(
    'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  ),
)

export type VerificationOption = v.InferOutput<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        v.array(VerificationOptionSchema),
        v.description('The available verification options.'),
      ),
    }),
  ),
  v.description('Response message for Verifications.FetchVerificationOptions.'),
)

export type FetchVerificationOptionsResponse = v.InferOutput<
  typeof FetchVerificationOptionsResponseSchema
>

export const FindMatchingLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description('The preferred language for the matching location (in BCP-47 format).'),
      ),
      maxCacheDuration: v.pipe(
        v.string(),
        v.description('Deprecated. This field is ignored for all requests.'),
      ),
      numResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        ),
      ),
    }),
  ),
  v.description('Request message for Locations.FindMatchingLocations.'),
)

export type FindMatchingLocationsRequest = v.InferOutput<typeof FindMatchingLocationsRequestSchema>

export const MatchedLocationSchema = v.pipe(
  v.partial(
    v.object({
      isExactMatch: v.pipe(v.boolean(), v.description('Is this an exact match?')),
      location: v.pipe(
        LocationSchema,
        v.description(
          'The sparsely populated location that is a potential match. Unpopulated fields include, but may not be limited to: name (the matched location cannot be retrieved via `GetLocation` nor `BatchGetLocations`); `store_code`; `service_area` coverage area details; `labels`; `ad_words_location_extensions`; `photos`',
        ),
      ),
    }),
  ),
  v.description('Represents a possible match to a location.'),
)

export type MatchedLocation = v.InferOutput<typeof MatchedLocationSchema>

export const FindMatchingLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      matchTime: v.pipe(
        v.string(),
        v.description('When the matching algorithm was last executed for this location.'),
      ),
      matchedLocations: v.pipe(
        v.array(MatchedLocationSchema),
        v.description(
          'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.FindMatchingLocations.'),
)

export type FindMatchingLocationsResponse = v.InferOutput<
  typeof FindMatchingLocationsResponseSchema
>

export const FollowersMetadataSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('Total number of followers for the location.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
        ),
      ),
    }),
  ),
  v.description('Follower metadata for a location.'),
)

export type FollowersMetadata = v.InferOutput<typeof FollowersMetadataSchema>

export const FoodAndDrinkSchema = v.pipe(
  v.partial(
    v.object({
      bar: v.pipe(
        v.boolean(),
        v.description(
          "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
        ),
      ),
      barException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bar exception.'),
      ),
      breakfastAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
        ),
      ),
      breakfastAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Breakfast available exception.'),
      ),
      breakfastBuffet: v.pipe(
        v.boolean(),
        v.description(
          'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
        ),
      ),
      breakfastBuffetException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Breakfast buffet exception.'),
      ),
      buffet: v.pipe(
        v.boolean(),
        v.description(
          'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
        ),
      ),
      buffetException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Buffet exception.'),
      ),
      dinnerBuffet: v.pipe(
        v.boolean(),
        v.description(
          'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
        ),
      ),
      dinnerBuffetException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dinner buffet exception.'),
      ),
      freeBreakfast: v.pipe(
        v.boolean(),
        v.description(
          'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
        ),
      ),
      freeBreakfastException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free breakfast exception.'),
      ),
      restaurant: v.pipe(
        v.boolean(),
        v.description(
          'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
        ),
      ),
      restaurantException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Restaurant exception.'),
      ),
      restaurantsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Restaurants count. The number of restaurants at the hotel.'),
      ),
      restaurantsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Restaurants count exception.'),
      ),
      roomService: v.pipe(
        v.boolean(),
        v.description(
          "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
        ),
      ),
      roomServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Room service exception.'),
      ),
      tableService: v.pipe(
        v.boolean(),
        v.description(
          "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
        ),
      ),
      tableServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Table service exception.'),
      ),
      twentyFourHourRoomService: v.pipe(
        v.boolean(),
        v.description('24hr room service. Room service is available 24 hours a day.'),
      ),
      twentyFourHourRoomServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('24hr room service exception.'),
      ),
      vendingMachine: v.pipe(
        v.boolean(),
        v.description(
          'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
        ),
      ),
      vendingMachineException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Vending machine exception.'),
      ),
    }),
  ),
  v.description('Meals, snacks, and beverages available at the property.'),
)

export type FoodAndDrink = v.InferOutput<typeof FoodAndDrinkSchema>

export const MenuLabelSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional. Supplementary information of the component.'),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name of the component.')),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
        ),
      ),
    }),
  ),
  v.description('Label to be used when displaying the menu and its various sub-components.'),
)

export type MenuLabel = v.InferOutput<typeof MenuLabelSchema>

export const IngredientSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
        ),
      ),
    }),
  ),
  v.description('This message denotes an ingredient information of a food dish.'),
)

export type Ingredient = v.InferOutput<typeof IngredientSchema>

export const NutritionFactSchema = v.pipe(
  v.partial(
    v.object({
      lowerAmount: v.pipe(v.number(), v.description('Required. Lower amount of nutrition')),
      unit: v.pipe(
        v.picklist(['MASS_UNIT_UNSPECIFIED', 'GRAM', 'MILLIGRAM']),
        v.description('Required. Unit of the given nutrition information.'),
      ),
      upperAmount: v.pipe(v.number(), v.description('Optional. Upper amount of nutrition')),
    }),
  ),
  v.description(
    'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  ),
)

export type NutritionFact = v.InferOutput<typeof NutritionFactSchema>

export const NutritionFactsSchema = v.pipe(
  v.partial(
    v.object({
      calories: v.pipe(CaloriesFactSchema, v.description('Optional. Calories of the dish.')),
      cholesterol: v.pipe(
        NutritionFactSchema,
        v.description('Optional. Cholesterol information for a given food dish.'),
      ),
      protein: v.pipe(
        NutritionFactSchema,
        v.description('Optional. Protein information for a given food dish.'),
      ),
      sodium: v.pipe(
        NutritionFactSchema,
        v.description('Optional. Sodium information for a given food dish.'),
      ),
      totalCarbohydrate: v.pipe(
        NutritionFactSchema,
        v.description('Optional. Carbohydrate information for a given food dish.'),
      ),
      totalFat: v.pipe(
        NutritionFactSchema,
        v.description('Optional. Fat information for a given food dish.'),
      ),
    }),
  ),
  v.description('This message represents nutrition facts for a food dish.'),
)

export type NutritionFacts = v.InferOutput<typeof NutritionFactsSchema>

export const PortionSizeSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Number of the portion.'),
      ),
      unit: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. The repeated name_info field is for the unit in multiple languages.',
        ),
      ),
    }),
  ),
  v.description('Serving portion size of a food dish.'),
)

export type PortionSize = v.InferOutput<typeof PortionSizeSchema>

export const FoodMenuItemAttributesSchema = v.pipe(
  v.partial(
    v.object({
      allergen: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
        ),
      ),
      dietaryRestriction: v.pipe(
        v.array(
          v.picklist([
            'DIETARY_RESTRICTION_UNSPECIFIED',
            'HALAL',
            'KOSHER',
            'ORGANIC',
            'VEGAN',
            'VEGETARIAN',
          ]),
        ),
        v.description(
          'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
        ),
      ),
      ingredients: v.pipe(
        v.array(IngredientSchema),
        v.description('Optional. Ingredients of the food dish option.'),
      ),
      mediaKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
        ),
      ),
      nutritionFacts: v.pipe(
        NutritionFactsSchema,
        v.description(
          'Optional. Nutrition facts of the food dish option. It is highly recommended to provide this field.',
        ),
      ),
      portionSize: v.pipe(
        PortionSizeSchema,
        v.description(
          'Optional. Size of the order, represented in units of items. (e.g. 4 "skewers", 6 "pieces")',
        ),
      ),
      preparationMethods: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('Optional. Methods on how the food dish option is prepared.'),
      ),
      price: v.pipe(MoneySchema, v.description('Required. Price of the food dish.')),
      servesNumPeople: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Number of people can be served by this food dish option.'),
      ),
      spiciness: v.pipe(
        v.picklist(['SPICINESS_UNSPECIFIED', 'MILD', 'MEDIUM', 'HOT']),
        v.description('Optional. Spiciness level of the food dish.'),
      ),
    }),
  ),
  v.description('Attributes of a food item/dish.'),
)

export type FoodMenuItemAttributes = v.InferOutput<typeof FoodMenuItemAttributesSchema>

export const FoodMenuItemOptionSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        FoodMenuItemAttributesSchema,
        v.description(
          'Required. Detailed attributes of the item option. Individual unspecified attributes will be inherited from the item-level attibutes as the base.',
        ),
      ),
      labels: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
        ),
      ),
    }),
  ),
  v.description('Option of an Item. It requires an explicit user selection.'),
)

export type FoodMenuItemOption = v.InferOutput<typeof FoodMenuItemOptionSchema>

export const FoodMenuItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        FoodMenuItemAttributesSchema,
        v.description(
          'Required. Detailed attributes of the item. When item options are specified, this is considered as the base attributes and populate to each options.',
        ),
      ),
      labels: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
        ),
      ),
      options: v.pipe(
        v.array(FoodMenuItemOptionSchema),
        v.description(
          'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
        ),
      ),
    }),
  ),
  v.description(
    'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
  ),
)

export type FoodMenuItem = v.InferOutput<typeof FoodMenuItemSchema>

export const FoodMenuSectionSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(FoodMenuItemSchema),
        v.description('Required. Items of the section. Each Section must have at least an item.'),
      ),
      labels: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
        ),
      ),
    }),
  ),
  v.description('Section of a menu. It can contain multiple items/dishes.'),
)

export type FoodMenuSection = v.InferOutput<typeof FoodMenuSectionSchema>

export const FoodMenuSchema = v.pipe(
  v.partial(
    v.object({
      cuisines: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
        ),
      ),
      labels: v.pipe(
        v.array(MenuLabelSchema),
        v.description(
          'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
        ),
      ),
      sections: v.pipe(
        v.array(FoodMenuSectionSchema),
        v.description('Required. Sections of the menu.'),
      ),
      sourceUrl: v.pipe(
        v.string(),
        v.description('Optional. Source URL of menu if there is a webpage to go to.'),
      ),
    }),
  ),
  v.description('Menu of a business that serves food dishes.'),
)

export type FoodMenu = v.InferOutput<typeof FoodMenuSchema>

export const FoodMenusSchema = v.pipe(
  v.partial(
    v.object({
      menus: v.pipe(
        v.array(FoodMenuSchema),
        v.description('Optional. A collection of food menus.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
        ),
      ),
    }),
  ),
  v.description('Menus of a business that serve food dishes.'),
)

export type FoodMenus = v.InferOutput<typeof FoodMenusSchema>

export const FreeFormServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description(
          'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
        ),
      ),
      label: v.pipe(
        LabelSchema,
        v.description(
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  ),
)

export type FreeFormServiceItem = v.InferOutput<typeof FreeFormServiceItemSchema>

export const GenerateAccountNumberRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for Accounts.GenerateAccountNumber.'),
)

export type GenerateAccountNumberRequest = v.InferOutput<typeof GenerateAccountNumberRequestSchema>

export const LivingAreaAccessibilitySchema = v.pipe(
  v.partial(
    v.object({
      adaCompliantUnit: v.pipe(
        v.boolean(),
        v.description(
          'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
        ),
      ),
      adaCompliantUnitException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('ADA compliant unit exception.'),
      ),
      hearingAccessibleDoorbell: v.pipe(
        v.boolean(),
        v.description(
          'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
        ),
      ),
      hearingAccessibleDoorbellException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hearing-accessible doorbell exception.'),
      ),
      hearingAccessibleFireAlarm: v.pipe(
        v.boolean(),
        v.description(
          'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
        ),
      ),
      hearingAccessibleFireAlarmException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hearing-accessible fire alarm exception.'),
      ),
      hearingAccessibleUnit: v.pipe(
        v.boolean(),
        v.description(
          'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
        ),
      ),
      hearingAccessibleUnitException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hearing-accessible unit exception.'),
      ),
      mobilityAccessibleBathtub: v.pipe(
        v.boolean(),
        v.description(
          'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
        ),
      ),
      mobilityAccessibleBathtubException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility-accessible bathtub exception.'),
      ),
      mobilityAccessibleShower: v.pipe(
        v.boolean(),
        v.description(
          'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
        ),
      ),
      mobilityAccessibleShowerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility-accessible shower exception.'),
      ),
      mobilityAccessibleToilet: v.pipe(
        v.boolean(),
        v.description(
          'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
        ),
      ),
      mobilityAccessibleToiletException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility-accessible toilet exception.'),
      ),
      mobilityAccessibleUnit: v.pipe(
        v.boolean(),
        v.description(
          'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
        ),
      ),
      mobilityAccessibleUnitException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobility-accessible unit exception.'),
      ),
    }),
  ),
  v.description('Accessibility features of the living area.'),
)

export type LivingAreaAccessibility = v.InferOutput<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = v.pipe(
  v.partial(
    v.object({
      coffeeMaker: v.pipe(
        v.boolean(),
        v.description(
          'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
        ),
      ),
      coffeeMakerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Coffee maker exception.'),
      ),
      cookware: v.pipe(
        v.boolean(),
        v.description(
          'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
        ),
      ),
      cookwareException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cookware exception.'),
      ),
      dishwasher: v.pipe(
        v.boolean(),
        v.description(
          'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
        ),
      ),
      dishwasherException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dishwasher exception.'),
      ),
      indoorGrill: v.pipe(
        v.boolean(),
        v.description(
          'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
        ),
      ),
      indoorGrillException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Indoor grill exception.'),
      ),
      kettle: v.pipe(
        v.boolean(),
        v.description(
          'Kettle. A covered container with a handle and a spout used for boiling water.',
        ),
      ),
      kettleException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Kettle exception.'),
      ),
      kitchenAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
        ),
      ),
      kitchenAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Kitchen available exception.'),
      ),
      microwave: v.pipe(
        v.boolean(),
        v.description(
          'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
        ),
      ),
      microwaveException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Microwave exception.'),
      ),
      minibar: v.pipe(
        v.boolean(),
        v.description(
          'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
        ),
      ),
      minibarException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Minibar exception.'),
      ),
      outdoorGrill: v.pipe(
        v.boolean(),
        v.description(
          'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
        ),
      ),
      outdoorGrillException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Outdoor grill exception.'),
      ),
      oven: v.pipe(
        v.boolean(),
        v.description(
          'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
        ),
      ),
      ovenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Oven exception.'),
      ),
      refrigerator: v.pipe(
        v.boolean(),
        v.description(
          'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
        ),
      ),
      refrigeratorException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Refrigerator exception.'),
      ),
      sink: v.pipe(
        v.boolean(),
        v.description(
          'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
        ),
      ),
      sinkException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Sink exception.'),
      ),
      snackbar: v.pipe(
        v.boolean(),
        v.description(
          'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
        ),
      ),
      snackbarException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Snackbar exception.'),
      ),
      stove: v.pipe(
        v.boolean(),
        v.description(
          'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
        ),
      ),
      stoveException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Stove exception.'),
      ),
      teaStation: v.pipe(
        v.boolean(),
        v.description(
          'Tea station. A small area with the supplies needed to heat water and make tea.',
        ),
      ),
      teaStationException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Tea station exception.'),
      ),
      toaster: v.pipe(
        v.boolean(),
        v.description(
          'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
        ),
      ),
      toasterException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Toaster exception.'),
      ),
    }),
  ),
  v.description('Information about eating features in the living area.'),
)

export type LivingAreaEating = v.InferOutput<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = v.pipe(
  v.partial(
    v.object({
      airConditioning: v.pipe(
        v.boolean(),
        v.description(
          'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
        ),
      ),
      airConditioningException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Air conditioning exception.'),
      ),
      bathtub: v.pipe(
        v.boolean(),
        v.description(
          'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
        ),
      ),
      bathtubException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bathtub exception.'),
      ),
      bidet: v.pipe(
        v.boolean(),
        v.description(
          'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
        ),
      ),
      bidetException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bidet exception.'),
      ),
      dryer: v.pipe(
        v.boolean(),
        v.description('Dryer. An electrical machine designed to dry clothing.'),
      ),
      dryerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dryer exception.'),
      ),
      electronicRoomKey: v.pipe(
        v.boolean(),
        v.description(
          'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
        ),
      ),
      electronicRoomKeyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Electronic room key exception.'),
      ),
      fireplace: v.pipe(
        v.boolean(),
        v.description(
          'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
        ),
      ),
      fireplaceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Fireplace exception.'),
      ),
      hairdryer: v.pipe(
        v.boolean(),
        v.description(
          "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
        ),
      ),
      hairdryerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hairdryer exception.'),
      ),
      heating: v.pipe(
        v.boolean(),
        v.description(
          'Heating. An electrical machine used to warm the temperature of the guestroom.',
        ),
      ),
      heatingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Heating exception.'),
      ),
      inunitSafe: v.pipe(
        v.boolean(),
        v.description(
          'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
        ),
      ),
      inunitSafeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('In-unit safe exception.'),
      ),
      inunitWifiAvailable: v.pipe(
        v.boolean(),
        v.description(
          'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
        ),
      ),
      inunitWifiAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('In-unit Wifi available exception.'),
      ),
      ironingEquipment: v.pipe(
        v.boolean(),
        v.description(
          'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
        ),
      ),
      ironingEquipmentException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Ironing equipment exception.'),
      ),
      payPerViewMovies: v.pipe(
        v.boolean(),
        v.description(
          'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
        ),
      ),
      payPerViewMoviesException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pay per view movies exception.'),
      ),
      privateBathroom: v.pipe(
        v.boolean(),
        v.description(
          'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
        ),
      ),
      privateBathroomException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Private bathroom exception.'),
      ),
      shower: v.pipe(
        v.boolean(),
        v.description(
          "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
        ),
      ),
      showerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Shower exception.'),
      ),
      toilet: v.pipe(
        v.boolean(),
        v.description(
          'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
        ),
      ),
      toiletException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Toilet exception.'),
      ),
      tv: v.pipe(v.boolean(), v.description('TV. A television is available in the guestroom.')),
      tvCasting: v.pipe(
        v.boolean(),
        v.description(
          "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
        ),
      ),
      tvCastingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('TV exception.'),
      ),
      tvException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('TV exception.'),
      ),
      tvStreaming: v.pipe(
        v.boolean(),
        v.description(
          'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
        ),
      ),
      tvStreamingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('TV streaming exception.'),
      ),
      universalPowerAdapters: v.pipe(
        v.boolean(),
        v.description(
          'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
        ),
      ),
      universalPowerAdaptersException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Universal power adapters exception.'),
      ),
      washer: v.pipe(
        v.boolean(),
        v.description(
          'Washer. An electrical machine connected to a running water source designed to launder clothing.',
        ),
      ),
      washerException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Washer exception.'),
      ),
    }),
  ),
  v.description('Features in the living area.'),
)

export type LivingAreaFeatures = v.InferOutput<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = v.pipe(
  v.partial(
    v.object({
      balcony: v.pipe(
        v.boolean(),
        v.description(
          'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
        ),
      ),
      balconyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Balcony exception.'),
      ),
      livingAreaSqMeters: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
        ),
      ),
      livingAreaSqMetersException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Living area sq meters exception.'),
      ),
      loft: v.pipe(
        v.boolean(),
        v.description(
          'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
        ),
      ),
      loftException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Loft exception.'),
      ),
      nonSmoking: v.pipe(
        v.boolean(),
        v.description(
          'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
        ),
      ),
      nonSmokingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Non smoking exception.'),
      ),
      patio: v.pipe(
        v.boolean(),
        v.description(
          'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
        ),
      ),
      patioException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Patio exception.'),
      ),
      stairs: v.pipe(
        v.boolean(),
        v.description(
          'Stairs. There are steps leading from one level or story to another in the unit.',
        ),
      ),
      stairsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Stairs exception.'),
      ),
    }),
  ),
  v.description('Information about the layout of the living area.'),
)

export type LivingAreaLayout = v.InferOutput<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = v.pipe(
  v.partial(
    v.object({
      bedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
        ),
      ),
      bedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Beds count exception.'),
      ),
      bunkBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
        ),
      ),
      bunkBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bunk beds count exception.'),
      ),
      cribsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
        ),
      ),
      cribsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cribs count exception.'),
      ),
      doubleBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
        ),
      ),
      doubleBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Double beds count exception.'),
      ),
      featherPillows: v.pipe(
        v.boolean(),
        v.description(
          'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
        ),
      ),
      featherPillowsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Feather pillows exception.'),
      ),
      hypoallergenicBedding: v.pipe(
        v.boolean(),
        v.description(
          'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
        ),
      ),
      hypoallergenicBeddingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hypoallergenic bedding exception.'),
      ),
      kingBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
        ),
      ),
      kingBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('King beds count exception.'),
      ),
      memoryFoamPillows: v.pipe(
        v.boolean(),
        v.description(
          'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
        ),
      ),
      memoryFoamPillowsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Memory foam pillows exception.'),
      ),
      otherBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
        ),
      ),
      otherBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Other beds count exception.'),
      ),
      queenBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
        ),
      ),
      queenBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Queen beds count exception.'),
      ),
      rollAwayBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
        ),
      ),
      rollAwayBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Roll away beds count exception.'),
      ),
      singleOrTwinBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
        ),
      ),
      singleOrTwinBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Single or twin beds count exception.'),
      ),
      sofaBedsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
        ),
      ),
      sofaBedsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Sofa beds count exception.'),
      ),
      syntheticPillows: v.pipe(
        v.boolean(),
        v.description(
          'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
        ),
      ),
      syntheticPillowsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Synthetic pillows exception.'),
      ),
    }),
  ),
  v.description('Information about sleeping features in the living area.'),
)

export type LivingAreaSleeping = v.InferOutput<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = v.pipe(
  v.partial(
    v.object({
      accessibility: v.pipe(
        LivingAreaAccessibilitySchema,
        v.description('Accessibility features of the living area.'),
      ),
      eating: v.pipe(
        LivingAreaEatingSchema,
        v.description('Information about eating features in the living area.'),
      ),
      features: v.pipe(LivingAreaFeaturesSchema, v.description('Features in the living area.')),
      layout: v.pipe(
        LivingAreaLayoutSchema,
        v.description('Information about the layout of the living area.'),
      ),
      sleeping: v.pipe(
        LivingAreaSleepingSchema,
        v.description('Information about sleeping features in the living area.'),
      ),
    }),
  ),
  v.description(
    'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
  ),
)

export type LivingArea = v.InferOutput<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = v.pipe(
  v.partial(
    v.object({
      beachView: v.pipe(
        v.boolean(),
        v.description(
          'Beach view. A guestroom that features a window through which guests can see the beach.',
        ),
      ),
      beachViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Beach view exception.'),
      ),
      cityView: v.pipe(
        v.boolean(),
        v.description(
          'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
        ),
      ),
      cityViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('City view exception.'),
      ),
      gardenView: v.pipe(
        v.boolean(),
        v.description(
          'Garden view. A guestroom that features a window through which guests can see a garden.',
        ),
      ),
      gardenViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Garden view exception.'),
      ),
      lakeView: v.pipe(v.boolean(), v.description('Lake view.')),
      lakeViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Lake view exception.'),
      ),
      landmarkView: v.pipe(
        v.boolean(),
        v.description(
          'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
        ),
      ),
      landmarkViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Landmark view exception.'),
      ),
      oceanView: v.pipe(
        v.boolean(),
        v.description(
          'Ocean view. A guestroom that features a window through which guests can see the ocean.',
        ),
      ),
      oceanViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Ocean view exception.'),
      ),
      poolView: v.pipe(
        v.boolean(),
        v.description(
          "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
        ),
      ),
      poolViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pool view exception.'),
      ),
      valleyView: v.pipe(
        v.boolean(),
        v.description(
          'Valley view. A guestroom that features a window through which guests can see over a valley.',
        ),
      ),
      valleyViewException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Valley view exception.'),
      ),
    }),
  ),
  v.description('Views available from the guest unit itself.'),
)

export type ViewsFromUnit = v.InferOutput<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = v.pipe(
  v.partial(
    v.object({
      bungalowOrVilla: v.pipe(
        v.boolean(),
        v.description(
          'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
        ),
      ),
      bungalowOrVillaException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Bungalow or villa exception.'),
      ),
      connectingUnitAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
        ),
      ),
      connectingUnitAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Connecting unit available exception.'),
      ),
      executiveFloor: v.pipe(
        v.boolean(),
        v.description(
          "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
        ),
      ),
      executiveFloorException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Executive floor exception.'),
      ),
      maxAdultOccupantsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
        ),
      ),
      maxAdultOccupantsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Max adult occupants count exception.'),
      ),
      maxChildOccupantsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max child occupants count. The total number of children allowed to stay overnight in the room.',
        ),
      ),
      maxChildOccupantsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Max child occupants count exception.'),
      ),
      maxOccupantsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
        ),
      ),
      maxOccupantsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Max occupants count exception.'),
      ),
      privateHome: v.pipe(
        v.boolean(),
        v.description(
          "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
        ),
      ),
      privateHomeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Private home exception.'),
      ),
      suite: v.pipe(
        v.boolean(),
        v.description(
          'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
        ),
      ),
      suiteException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Suite exception.'),
      ),
      tier: v.pipe(
        v.picklist(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT']),
        v.description(
          'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
        ),
      ),
      tierException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Tier exception.'),
      ),
      totalLivingAreas: v.pipe(
        LivingAreaSchema,
        v.description('Features available in the living areas in the guest unit.'),
      ),
      views: v.pipe(
        ViewsFromUnitSchema,
        v.description('Views available from the guest unit itself.'),
      ),
    }),
  ),
  v.description('Features and available amenities in the guest unit.'),
)

export type GuestUnitFeatures = v.InferOutput<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = v.pipe(
  v.partial(
    v.object({
      codes: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
        ),
      ),
      features: v.pipe(
        GuestUnitFeaturesSchema,
        v.description('Features and available amenities of the GuestUnitType.'),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
        ),
      ),
    }),
  ),
  v.description('A specific type of unit primarily defined by its features.'),
)

export type GuestUnitType = v.InferOutput<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = v.pipe(
  v.partial(
    v.object({
      diningAreasAdditionalSanitation: v.pipe(
        v.boolean(),
        v.description('Additional sanitation in dining areas.'),
      ),
      diningAreasAdditionalSanitationException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dining areas additional sanitation exception.'),
      ),
      disposableFlatware: v.pipe(v.boolean(), v.description('Disposable flatware.')),
      disposableFlatwareException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Disposable flatware exception.'),
      ),
      foodPreparationAndServingAdditionalSafety: v.pipe(
        v.boolean(),
        v.description('Additional safety measures during food prep and serving.'),
      ),
      foodPreparationAndServingAdditionalSafetyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Food preparation and serving additional safety exception.'),
      ),
      individualPackagedMeals: v.pipe(v.boolean(), v.description('Individually-packaged meals.')),
      individualPackagedMealsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Individual packaged meals exception.'),
      ),
      singleUseFoodMenus: v.pipe(v.boolean(), v.description('Single-use menus.')),
      singleUseFoodMenusException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Single use food menus exception.'),
      ),
    }),
  ),
  v.description('Increased food safety measures implemented by the hotel during COVID-19.'),
)

export type IncreasedFoodSafety = v.InferOutput<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = v.pipe(
  v.partial(
    v.object({
      contactlessCheckinCheckout: v.pipe(
        v.boolean(),
        v.description('No-contact check-in and check-out.'),
      ),
      contactlessCheckinCheckoutException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Contactless check-in check-out exception.'),
      ),
      digitalGuestRoomKeys: v.pipe(
        v.boolean(),
        v.description('Keyless mobile entry to guest rooms.'),
      ),
      digitalGuestRoomKeysException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Digital guest room keys exception.'),
      ),
      housekeepingScheduledRequestOnly: v.pipe(
        v.boolean(),
        v.description('Housekeeping scheduled by request only.'),
      ),
      housekeepingScheduledRequestOnlyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Housekeeping scheduled request only exception.'),
      ),
      noHighTouchItemsCommonAreas: v.pipe(
        v.boolean(),
        v.description('High-touch items, such as magazines, removed from common areas.'),
      ),
      noHighTouchItemsCommonAreasException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('No high touch items common areas exception.'),
      ),
      noHighTouchItemsGuestRooms: v.pipe(
        v.boolean(),
        v.description('High-touch items, such as decorative pillows, removed from guest rooms.'),
      ),
      noHighTouchItemsGuestRoomsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('No high touch items guest rooms exception.'),
      ),
      plasticKeycardsDisinfected: v.pipe(
        v.boolean(),
        v.description('Plastic key cards are disinfected or discarded.'),
      ),
      plasticKeycardsDisinfectedException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Plastic keycards disinfected exception.'),
      ),
      roomBookingsBuffer: v.pipe(
        v.boolean(),
        v.description('Buffer maintained between room bookings.'),
      ),
      roomBookingsBufferException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Room bookings buffer exception.'),
      ),
    }),
  ),
  v.description('Minimized contact measures implemented by the hotel during COVID-19.'),
)

export type MinimizedContact = v.InferOutput<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = v.pipe(
  v.partial(
    v.object({
      commonAreasOfferSanitizingItems: v.pipe(
        v.boolean(),
        v.description('Hand-sanitizer and/or sanitizing wipes are offered in common areas.'),
      ),
      commonAreasOfferSanitizingItemsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Common areas offer sanitizing items exception.'),
      ),
      faceMaskRequired: v.pipe(v.boolean(), v.description('Masks required on the property.')),
      faceMaskRequiredException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Face mask required exception.'),
      ),
      guestRoomHygieneKitsAvailable: v.pipe(
        v.boolean(),
        v.description(
          'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
        ),
      ),
      guestRoomHygieneKitsAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Guest room hygiene kits available exception.'),
      ),
      protectiveEquipmentAvailable: v.pipe(
        v.boolean(),
        v.description('Masks and/or gloves available for guests.'),
      ),
      protectiveEquipmentAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Protective equipment available exception.'),
      ),
    }),
  ),
  v.description('Personal protection measures implemented by the hotel during COVID-19.'),
)

export type PersonalProtection = v.InferOutput<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = v.pipe(
  v.partial(
    v.object({
      commonAreasPhysicalDistancingArranged: v.pipe(
        v.boolean(),
        v.description('Common areas arranged to maintain physical distancing.'),
      ),
      commonAreasPhysicalDistancingArrangedException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Common areas physical distancing arranged exception.'),
      ),
      physicalDistancingRequired: v.pipe(
        v.boolean(),
        v.description('Physical distancing required.'),
      ),
      physicalDistancingRequiredException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Physical distancing required exception.'),
      ),
      safetyDividers: v.pipe(
        v.boolean(),
        v.description('Safety dividers at front desk and other locations.'),
      ),
      safetyDividersException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Safety dividers exception.'),
      ),
      sharedAreasLimitedOccupancy: v.pipe(
        v.boolean(),
        v.description('Guest occupancy limited within shared facilities.'),
      ),
      sharedAreasLimitedOccupancyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Shared areas limited occupancy exception.'),
      ),
      wellnessAreasHavePrivateSpaces: v.pipe(
        v.boolean(),
        v.description('Private spaces designated in spa and wellness areas.'),
      ),
      wellnessAreasHavePrivateSpacesException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Wellness areas have private spaces exception.'),
      ),
    }),
  ),
  v.description('Physical distancing measures implemented by the hotel during COVID-19.'),
)

export type PhysicalDistancing = v.InferOutput<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = v.pipe(
  v.partial(
    v.object({
      enhancedCleaning: v.pipe(
        EnhancedCleaningSchema,
        v.description('Enhanced cleaning measures implemented by the hotel during COVID-19.'),
      ),
      increasedFoodSafety: v.pipe(
        IncreasedFoodSafetySchema,
        v.description('Increased food safety measures implemented by the hotel during COVID-19.'),
      ),
      minimizedContact: v.pipe(
        MinimizedContactSchema,
        v.description('Minimized contact measures implemented by the hotel during COVID-19.'),
      ),
      personalProtection: v.pipe(
        PersonalProtectionSchema,
        v.description('Personal protection measures implemented by the hotel during COVID-19.'),
      ),
      physicalDistancing: v.pipe(
        PhysicalDistancingSchema,
        v.description('Physical distancing measures implemented by the hotel during COVID-19.'),
      ),
    }),
  ),
  v.description('Health and safety measures implemented by the hotel during COVID-19.'),
)

export type HealthAndSafety = v.InferOutput<typeof HealthAndSafetySchema>

export const HousekeepingSchema = v.pipe(
  v.partial(
    v.object({
      dailyHousekeeping: v.pipe(
        v.boolean(),
        v.description(
          "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
        ),
      ),
      dailyHousekeepingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Daily housekeeping exception.'),
      ),
      housekeepingAvailable: v.pipe(
        v.boolean(),
        v.description(
          "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
        ),
      ),
      housekeepingAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Housekeeping available exception.'),
      ),
      turndownService: v.pipe(
        v.boolean(),
        v.description(
          'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
        ),
      ),
      turndownServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Turndown service exception.'),
      ),
    }),
  ),
  v.description(
    'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  ),
)

export type Housekeeping = v.InferOutput<typeof HousekeepingSchema>

export const LodgingMetadataSchema = v.pipe(
  v.partial(
    v.object({
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
        ),
      ),
    }),
  ),
  v.description('Metadata for the Lodging.'),
)

export type LodgingMetadata = v.InferOutput<typeof LodgingMetadataSchema>

export const ParkingSchema = v.pipe(
  v.partial(
    v.object({
      electricCarChargingStations: v.pipe(
        v.boolean(),
        v.description(
          'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
        ),
      ),
      electricCarChargingStationsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Electric car charging stations exception.'),
      ),
      freeParking: v.pipe(
        v.boolean(),
        v.description(
          'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
        ),
      ),
      freeParkingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free parking exception.'),
      ),
      freeSelfParking: v.pipe(
        v.boolean(),
        v.description(
          'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
        ),
      ),
      freeSelfParkingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free self parking exception.'),
      ),
      freeValetParking: v.pipe(
        v.boolean(),
        v.description(
          'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
        ),
      ),
      freeValetParkingException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free valet parking exception.'),
      ),
      parkingAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
        ),
      ),
      parkingAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Parking available exception.'),
      ),
      selfParkingAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
        ),
      ),
      selfParkingAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Self parking available exception.'),
      ),
      valetParkingAvailable: v.pipe(
        v.boolean(),
        v.description(
          'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
        ),
      ),
      valetParkingAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Valet parking available exception.'),
      ),
    }),
  ),
  v.description('Parking options at the property.'),
)

export type Parking = v.InferOutput<typeof ParkingSchema>

export const PetsSchema = v.pipe(
  v.partial(
    v.object({
      catsAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
        ),
      ),
      catsAllowedException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cats allowed exception.'),
      ),
      dogsAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
        ),
      ),
      dogsAllowedException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dogs allowed exception.'),
      ),
      petsAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
        ),
      ),
      petsAllowedException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pets allowed exception.'),
      ),
      petsAllowedFree: v.pipe(
        v.boolean(),
        v.description(
          'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
        ),
      ),
      petsAllowedFreeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pets allowed free exception.'),
      ),
    }),
  ),
  v.description('Policies regarding guest-owned animals.'),
)

export type Pets = v.InferOutput<typeof PetsSchema>

export const PaymentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      cash: v.pipe(
        v.boolean(),
        v.description('Cash. The hotel accepts payment by paper/coin currency.'),
      ),
      cashException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cash exception.'),
      ),
      cheque: v.pipe(
        v.boolean(),
        v.description(
          "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
        ),
      ),
      chequeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cheque exception.'),
      ),
      creditCard: v.pipe(
        v.boolean(),
        v.description(
          'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
        ),
      ),
      creditCardException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Credit card exception.'),
      ),
      debitCard: v.pipe(
        v.boolean(),
        v.description(
          "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
        ),
      ),
      debitCardException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Debit card exception.'),
      ),
      mobileNfc: v.pipe(
        v.boolean(),
        v.description(
          "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
        ),
      ),
      mobileNfcException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mobile nfc exception.'),
      ),
    }),
  ),
  v.description('Forms of payment accepted at the property.'),
)

export type PaymentOptions = v.InferOutput<typeof PaymentOptionsSchema>

export const PoliciesSchema = v.pipe(
  v.partial(
    v.object({
      allInclusiveAvailable: v.pipe(
        v.boolean(),
        v.description(
          'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
        ),
      ),
      allInclusiveAvailableException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('All inclusive available exception.'),
      ),
      allInclusiveOnly: v.pipe(
        v.boolean(),
        v.description(
          'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
        ),
      ),
      allInclusiveOnlyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('All inclusive only exception.'),
      ),
      checkinTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
        ),
      ),
      checkinTimeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Check-in time exception.'),
      ),
      checkoutTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
        ),
      ),
      checkoutTimeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Check-out time exception.'),
      ),
      kidsStayFree: v.pipe(
        v.boolean(),
        v.description(
          "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
        ),
      ),
      kidsStayFreeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Kids stay free exception.'),
      ),
      maxChildAge: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
        ),
      ),
      maxChildAgeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Max child age exception.'),
      ),
      maxKidsStayFreeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
        ),
      ),
      maxKidsStayFreeCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Max kids stay free count exception.'),
      ),
      paymentOptions: v.pipe(
        PaymentOptionsSchema,
        v.description('Forms of payment accepted at the property.'),
      ),
      smokeFreeProperty: v.pipe(
        v.boolean(),
        v.description(
          'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
        ),
      ),
      smokeFreePropertyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Smoke free property exception.'),
      ),
    }),
  ),
  v.description('Property rules that impact guests.'),
)

export type Policies = v.InferOutput<typeof PoliciesSchema>

export const PoolsSchema = v.pipe(
  v.partial(
    v.object({
      adultPool: v.pipe(
        v.boolean(),
        v.description(
          'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
        ),
      ),
      adultPoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Adult pool exception.'),
      ),
      hotTub: v.pipe(
        v.boolean(),
        v.description(
          'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
        ),
      ),
      hotTubException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hot tub exception.'),
      ),
      indoorPool: v.pipe(
        v.boolean(),
        v.description(
          'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
        ),
      ),
      indoorPoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Indoor pool exception.'),
      ),
      indoorPoolsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Indoor pools count. The sum of all indoor pools at the hotel.'),
      ),
      indoorPoolsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Indoor pools count exception.'),
      ),
      lazyRiver: v.pipe(
        v.boolean(),
        v.description(
          'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
        ),
      ),
      lazyRiverException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Lazy river exception.'),
      ),
      lifeguard: v.pipe(
        v.boolean(),
        v.description(
          "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
        ),
      ),
      lifeguardException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Lifeguard exception.'),
      ),
      outdoorPool: v.pipe(
        v.boolean(),
        v.description(
          'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
        ),
      ),
      outdoorPoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Outdoor pool exception.'),
      ),
      outdoorPoolsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Outdoor pools count. The sum of all outdoor pools at the hotel.'),
      ),
      outdoorPoolsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Outdoor pools count exception.'),
      ),
      pool: v.pipe(
        v.boolean(),
        v.description(
          'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
        ),
      ),
      poolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pool exception.'),
      ),
      poolsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Pools count. The sum of all pools at the hotel.'),
      ),
      poolsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Pools count exception.'),
      ),
      wadingPool: v.pipe(
        v.boolean(),
        v.description(
          'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
        ),
      ),
      wadingPoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Wading pool exception.'),
      ),
      waterPark: v.pipe(
        v.boolean(),
        v.description(
          'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
        ),
      ),
      waterParkException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Water park exception.'),
      ),
      waterslide: v.pipe(
        v.boolean(),
        v.description(
          'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
        ),
      ),
      waterslideException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Waterslide exception.'),
      ),
      wavePool: v.pipe(
        v.boolean(),
        v.description(
          "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
        ),
      ),
      wavePoolException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Wave pool exception.'),
      ),
    }),
  ),
  v.description('Swimming pool or recreational water facilities available at the hotel.'),
)

export type Pools = v.InferOutput<typeof PoolsSchema>

export const PropertySchema = v.pipe(
  v.partial(
    v.object({
      builtYear: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Built year. The year that construction of the property was completed.'),
      ),
      builtYearException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Built year exception.'),
      ),
      floorsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
        ),
      ),
      floorsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Floors count exception.'),
      ),
      lastRenovatedYear: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
        ),
      ),
      lastRenovatedYearException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Last renovated year exception.'),
      ),
      roomsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
        ),
      ),
      roomsCountException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Rooms count exception.'),
      ),
    }),
  ),
  v.description(
    "General factual information about the property's physical structure and important dates.",
  ),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const LanguagesSpokenSchema = v.pipe(
  v.partial(
    v.object({
      arabicSpoken: v.pipe(
        v.boolean(),
        v.description('Arabic. At least one staff member speaks Arabic.'),
      ),
      arabicSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Arabic exception.'),
      ),
      cantoneseSpoken: v.pipe(
        v.boolean(),
        v.description('Cantonese. At least one staff member speaks Cantonese.'),
      ),
      cantoneseSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Cantonese exception.'),
      ),
      dutchSpoken: v.pipe(
        v.boolean(),
        v.description('Dutch. At least one staff member speaks Dutch.'),
      ),
      dutchSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Dutch exception.'),
      ),
      englishSpoken: v.pipe(
        v.boolean(),
        v.description('English. At least one staff member speaks English.'),
      ),
      englishSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('English exception.'),
      ),
      filipinoSpoken: v.pipe(
        v.boolean(),
        v.description('Filipino. At least one staff member speaks Filipino.'),
      ),
      filipinoSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Filipino exception.'),
      ),
      frenchSpoken: v.pipe(
        v.boolean(),
        v.description('French. At least one staff member speaks French.'),
      ),
      frenchSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('French exception.'),
      ),
      germanSpoken: v.pipe(
        v.boolean(),
        v.description('German. At least one staff member speaks German.'),
      ),
      germanSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('German exception.'),
      ),
      hindiSpoken: v.pipe(
        v.boolean(),
        v.description('Hindi. At least one staff member speaks Hindi.'),
      ),
      hindiSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Hindi exception.'),
      ),
      indonesianSpoken: v.pipe(
        v.boolean(),
        v.description('Indonesian. At least one staff member speaks Indonesian.'),
      ),
      indonesianSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Indonesian exception.'),
      ),
      italianSpoken: v.pipe(
        v.boolean(),
        v.description('Italian. At least one staff member speaks Italian.'),
      ),
      italianSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Italian exception.'),
      ),
      japaneseSpoken: v.pipe(
        v.boolean(),
        v.description('Japanese. At least one staff member speaks Japanese.'),
      ),
      japaneseSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Japanese exception.'),
      ),
      koreanSpoken: v.pipe(
        v.boolean(),
        v.description('Korean. At least one staff member speaks Korean.'),
      ),
      koreanSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Korean exception.'),
      ),
      mandarinSpoken: v.pipe(
        v.boolean(),
        v.description('Mandarin. At least one staff member speaks Mandarin.'),
      ),
      mandarinSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Mandarin exception.'),
      ),
      portugueseSpoken: v.pipe(
        v.boolean(),
        v.description('Portuguese. At least one staff member speaks Portuguese.'),
      ),
      portugueseSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Portuguese exception.'),
      ),
      russianSpoken: v.pipe(
        v.boolean(),
        v.description('Russian. At least one staff member speaks Russian.'),
      ),
      russianSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Russian exception.'),
      ),
      spanishSpoken: v.pipe(
        v.boolean(),
        v.description('Spanish. At least one staff member speaks Spanish.'),
      ),
      spanishSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Spanish exception.'),
      ),
      vietnameseSpoken: v.pipe(
        v.boolean(),
        v.description('Vietnamese. At least one staff member speaks Vietnamese.'),
      ),
      vietnameseSpokenException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Vietnamese exception.'),
      ),
    }),
  ),
  v.description('Languages spoken by at least one staff member.'),
)

export type LanguagesSpoken = v.InferOutput<typeof LanguagesSpokenSchema>

export const ServicesSchema = v.pipe(
  v.partial(
    v.object({
      baggageStorage: v.pipe(
        v.boolean(),
        v.description(
          'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
        ),
      ),
      baggageStorageException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Baggage storage exception.'),
      ),
      concierge: v.pipe(
        v.boolean(),
        v.description(
          'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
        ),
      ),
      conciergeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Concierge exception.'),
      ),
      convenienceStore: v.pipe(
        v.boolean(),
        v.description(
          'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
        ),
      ),
      convenienceStoreException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Convenience store exception.'),
      ),
      currencyExchange: v.pipe(
        v.boolean(),
        v.description(
          "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
        ),
      ),
      currencyExchangeException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Currency exchange exception.'),
      ),
      elevator: v.pipe(
        v.boolean(),
        v.description(
          'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
        ),
      ),
      elevatorException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Elevator exception.'),
      ),
      frontDesk: v.pipe(
        v.boolean(),
        v.description(
          'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
        ),
      ),
      frontDeskException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Front desk exception.'),
      ),
      fullServiceLaundry: v.pipe(
        v.boolean(),
        v.description(
          'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
        ),
      ),
      fullServiceLaundryException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Full service laundry exception.'),
      ),
      giftShop: v.pipe(
        v.boolean(),
        v.description(
          'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
        ),
      ),
      giftShopException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Gift shop exception.'),
      ),
      languagesSpoken: v.pipe(
        LanguagesSpokenSchema,
        v.description('Languages spoken by at least one staff member.'),
      ),
      selfServiceLaundry: v.pipe(
        v.boolean(),
        v.description(
          'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
        ),
      ),
      selfServiceLaundryException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Self service laundry exception.'),
      ),
      socialHour: v.pipe(
        v.boolean(),
        v.description(
          'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
        ),
      ),
      socialHourException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Social hour exception.'),
      ),
      twentyFourHourFrontDesk: v.pipe(
        v.boolean(),
        v.description('24hr front desk. Front desk is staffed 24 hours a day.'),
      ),
      twentyFourHourFrontDeskException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('24hr front desk exception.'),
      ),
      wakeUpCalls: v.pipe(
        v.boolean(),
        v.description(
          'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
        ),
      ),
      wakeUpCallsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Wake up calls exception.'),
      ),
    }),
  ),
  v.description(
    'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  ),
)

export type Services = v.InferOutput<typeof ServicesSchema>

export const TransportationSchema = v.pipe(
  v.partial(
    v.object({
      airportShuttle: v.pipe(
        v.boolean(),
        v.description(
          "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
        ),
      ),
      airportShuttleException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Airport shuttle exception.'),
      ),
      carRentalOnProperty: v.pipe(
        v.boolean(),
        v.description(
          'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
        ),
      ),
      carRentalOnPropertyException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Car rental on property exception.'),
      ),
      freeAirportShuttle: v.pipe(
        v.boolean(),
        v.description(
          'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
        ),
      ),
      freeAirportShuttleException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free airport shuttle exception.'),
      ),
      freePrivateCarService: v.pipe(
        v.boolean(),
        v.description(
          'Free private car service. Private chauffeured car service is free to guests.',
        ),
      ),
      freePrivateCarServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free private car service exception.'),
      ),
      localShuttle: v.pipe(
        v.boolean(),
        v.description(
          'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
        ),
      ),
      localShuttleException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Local shuttle exception.'),
      ),
      privateCarService: v.pipe(
        v.boolean(),
        v.description(
          'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
        ),
      ),
      privateCarServiceException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Private car service exception.'),
      ),
      transfer: v.pipe(
        v.boolean(),
        v.description(
          'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
        ),
      ),
      transferException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Transfer exception.'),
      ),
    }),
  ),
  v.description('Vehicles or vehicular services facilitated or owned by the property.'),
)

export type Transportation = v.InferOutput<typeof TransportationSchema>

export const WellnessSchema = v.pipe(
  v.partial(
    v.object({
      doctorOnCall: v.pipe(
        v.boolean(),
        v.description(
          'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
        ),
      ),
      doctorOnCallException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Doctor on call exception.'),
      ),
      ellipticalMachine: v.pipe(
        v.boolean(),
        v.description(
          'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
        ),
      ),
      ellipticalMachineException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Elliptical machine exception.'),
      ),
      fitnessCenter: v.pipe(
        v.boolean(),
        v.description(
          'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
        ),
      ),
      fitnessCenterException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Fitness center exception.'),
      ),
      freeFitnessCenter: v.pipe(
        v.boolean(),
        v.description('Free fitness center. Guests may use the fitness center for free.'),
      ),
      freeFitnessCenterException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free fitness center exception.'),
      ),
      freeWeights: v.pipe(
        v.boolean(),
        v.description(
          'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
        ),
      ),
      freeWeightsException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Free weights exception.'),
      ),
      massage: v.pipe(
        v.boolean(),
        v.description(
          "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
        ),
      ),
      massageException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Massage exception.'),
      ),
      salon: v.pipe(
        v.boolean(),
        v.description(
          'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
        ),
      ),
      salonException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Salon exception.'),
      ),
      sauna: v.pipe(
        v.boolean(),
        v.description(
          'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
        ),
      ),
      saunaException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Sauna exception.'),
      ),
      spa: v.pipe(
        v.boolean(),
        v.description(
          'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
        ),
      ),
      spaException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Spa exception.'),
      ),
      treadmill: v.pipe(
        v.boolean(),
        v.description(
          'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
        ),
      ),
      treadmillException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Treadmill exception.'),
      ),
      weightMachine: v.pipe(
        v.boolean(),
        v.description(
          'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
        ),
      ),
      weightMachineException: v.pipe(
        v.picklist([
          'EXCEPTION_UNSPECIFIED',
          'UNDER_CONSTRUCTION',
          'DEPENDENT_ON_SEASON',
          'DEPENDENT_ON_DAY_OF_WEEK',
        ]),
        v.description('Weight machine exception.'),
      ),
    }),
  ),
  v.description(
    'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  ),
)

export type Wellness = v.InferOutput<typeof WellnessSchema>

export const LodgingSchema = v.pipe(
  v.partial(
    v.object({
      accessibility: v.pipe(
        AccessibilitySchema,
        v.description(
          'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
        ),
      ),
      activities: v.pipe(
        ActivitiesSchema,
        v.description('Amenities and features related to leisure and play.'),
      ),
      allUnits: v.pipe(
        GuestUnitFeaturesSchema,
        v.description('All units on the property have at least these attributes.'),
      ),
      business: v.pipe(
        BusinessSchema,
        v.description('Features of the property of specific interest to the business traveler.'),
      ),
      commonLivingArea: v.pipe(
        LivingAreaSchema,
        v.description('Features of the shared living areas available in this Lodging.'),
      ),
      connectivity: v.pipe(
        ConnectivitySchema,
        v.description(
          'The ways in which the property provides guests with the ability to access the internet.',
        ),
      ),
      families: v.pipe(
        FamiliesSchema,
        v.description('Services and amenities for families and young guests.'),
      ),
      foodAndDrink: v.pipe(
        FoodAndDrinkSchema,
        v.description('Meals, snacks, and beverages available at the property.'),
      ),
      guestUnits: v.pipe(
        v.array(GuestUnitTypeSchema),
        v.description('Individual GuestUnitTypes that are available in this Lodging.'),
      ),
      healthAndSafety: v.pipe(
        HealthAndSafetySchema,
        v.description('Health and safety measures implemented by the hotel during COVID-19.'),
      ),
      housekeeping: v.pipe(
        HousekeepingSchema,
        v.description(
          'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
        ),
      ),
      metadata: v.pipe(LodgingMetadataSchema, v.description('Required. Metadata for the lodging.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
        ),
      ),
      parking: v.pipe(ParkingSchema, v.description('Parking options at the property.')),
      pets: v.pipe(PetsSchema, v.description('Policies regarding guest-owned animals.')),
      policies: v.pipe(PoliciesSchema, v.description('Property rules that impact guests.')),
      pools: v.pipe(
        PoolsSchema,
        v.description('Swimming pool or recreational water facilities available at the hotel.'),
      ),
      property: v.pipe(
        PropertySchema,
        v.description(
          "General factual information about the property's physical structure and important dates.",
        ),
      ),
      services: v.pipe(
        ServicesSchema,
        v.description(
          'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
        ),
      ),
      someUnits: v.pipe(
        GuestUnitFeaturesSchema,
        v.description('Some units on the property have as much as these attributes.'),
      ),
      transportation: v.pipe(
        TransportationSchema,
        v.description('Vehicles or vehicular services facilitated or owned by the property.'),
      ),
      wellness: v.pipe(
        WellnessSchema,
        v.description(
          'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
        ),
      ),
    }),
  ),
  v.description('Lodging of a location that provides accomodations.'),
)

export type Lodging = v.InferOutput<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = v.pipe(
  v.partial(
    v.object({
      diffMask: v.pipe(
        v.string(),
        v.description(
          'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
        ),
      ),
      lodging: v.pipe(LodgingSchema, v.description('Required. The Google updated Lodging.')),
    }),
  ),
  v.description('Response message for LodgingService.GetGoogleUpdatedLodging'),
)

export type GetGoogleUpdatedLodgingResponse = v.InferOutput<
  typeof GetGoogleUpdatedLodgingResponseSchema
>

export const GoogleLocationSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description(
          'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
        ),
      ),
      requestAdminRightsUrl: v.pipe(
        v.string(),
        v.description(
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  ),
)

export type GoogleLocation = v.InferOutput<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = v.pipe(
  v.partial(
    v.object({
      diffMask: v.pipe(v.string(), v.description('The fields that Google updated.')),
      location: v.pipe(
        LocationSchema,
        v.description('The Google-updated version of this location.'),
      ),
    }),
  ),
  v.description('Represents a location that was modified by Google.'),
)

export type GoogleUpdatedLocation = v.InferOutput<typeof GoogleUpdatedLocationSchema>

export const InsuranceNetworkSchema = v.pipe(
  v.partial(
    v.object({
      networkId: v.pipe(
        v.string(),
        v.description('Required. The id of this insurance network generated by Google.'),
      ),
      networkNames: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        ),
        v.metadata({ readOnly: true }),
      ),
      payerNames: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'NETWORK_STATE_UNSPECIFIED',
          'ACCEPTED',
          'PENDING_ADD',
          'PENDING_DELETE',
          'NOT_ACCEPTED',
        ]),
        v.description('Output only. The state of this insurance network.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single insurance network. Next id: 5'),
)

export type InsuranceNetwork = v.InferOutput<typeof InsuranceNetworkSchema>

export const HealthProviderAttributesSchema = v.pipe(
  v.partial(
    v.object({
      insuranceNetworks: v.pipe(
        v.array(InsuranceNetworkSchema),
        v.description('Optional. A list of insurance networks accpected by this location.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
        ),
      ),
    }),
  ),
  v.description('The Health provider attributes linked with this location.'),
)

export type HealthProviderAttributes = v.InferOutput<typeof HealthProviderAttributesSchema>

export const TargetLocationSchema = v.pipe(
  v.partial(
    v.object({
      locationAddress: v.pipe(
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
      name: v.pipe(v.string(), v.description('The resource name for the invitation.')),
      role: v.pipe(
        v.picklist(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER']),
        v.description('The invited role on the account.'),
      ),
      targetAccount: v.pipe(
        AccountSchema,
        v.description('The sparsely populated account this invitation is for.'),
      ),
      targetLocation: v.pipe(
        TargetLocationSchema,
        v.description('The target location this invitation is for.'),
      ),
    }),
  ),
  v.description('Output only. Represents a pending invitation.'),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({
      admins: v.pipe(v.array(AdminSchema), v.description('A collection of Admin instances.')),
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

export const ListAnswersResponseSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(v.array(AnswerSchema), v.description('The requested answers.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of answers posted for this question across all pages.'),
      ),
    }),
  ),
  v.description('Response message for QuestionsAndAnswers.ListAnswers'),
)

export type ListAnswersResponse = v.InferOutput<typeof ListAnswersResponseSchema>

export const ListAttributeMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(AttributeMetadataSchema),
        v.description('A collection of attribute metadata for the available attributes.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.ListAttributeMetadata.'),
)

export type ListAttributeMetadataResponse = v.InferOutput<
  typeof ListAttributeMetadataResponseSchema
>

export const ListBusinessCategoriesResponseSchema = v.partial(
  v.object({
    categories: v.pipe(
      v.array(CategorySchema),
      v.description(
        "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
      ),
    ),
    totalCategoryCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of categories for the request parameters.'),
    ),
  }),
)

export type ListBusinessCategoriesResponse = v.InferOutput<
  typeof ListBusinessCategoriesResponseSchema
>

export const MediaItemDataRefSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(
        v.string(),
        v.description(
          'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
        ),
      ),
    }),
  ),
  v.description(
    'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
  ),
)

export type MediaItemDataRef = v.InferOutput<typeof MediaItemDataRefSchema>

export const MediaInsightsSchema = v.pipe(
  v.partial(
    v.object({
      viewCount: v.pipe(
        v.string(),
        v.description('Output only. The number of times the media item has been viewed.'),
      ),
    }),
  ),
  v.description('Insights and statistics for the media item.'),
)

export type MediaInsights = v.InferOutput<typeof MediaInsightsSchema>

export const LocationAssociationSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.picklist([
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
        ]),
        v.description('The category that this location photo belongs to.'),
      ),
      priceListItemId: v.pipe(
        v.string(),
        v.description('The ID of a price list item that this location photo is associated with.'),
      ),
    }),
  ),
  v.description('How the media item is associated with its location.'),
)

export type LocationAssociation = v.InferOutput<typeof LocationAssociationSchema>

export const MediaItemSchema = v.pipe(
  v.partial(
    v.object({
      attribution: v.pipe(
        AttributionSchema,
        v.description(
          'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Creation time of this media item.'),
      ),
      dataRef: v.pipe(
        MediaItemDataRefSchema,
        v.description(
          'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
        ),
      ),
      dimensions: v.pipe(
        DimensionsSchema,
        v.description('Output only. The dimensions (width and height) in pixels.'),
      ),
      googleUrl: v.pipe(
        v.string(),
        v.description(
          'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
        ),
      ),
      insights: v.pipe(
        MediaInsightsSchema,
        v.description('Output only. Statistics for this media item.'),
      ),
      locationAssociation: v.pipe(
        LocationAssociationSchema,
        v.description(
          'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
        ),
      ),
      mediaFormat: v.pipe(
        v.picklist(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO']),
        v.description(
          'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
        ),
      ),
      sourceUrl: v.pipe(
        v.string(),
        v.description(
          'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
        ),
      ),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description(
          'Output only. Where provided, the URL of a thumbnail image for this media item.',
        ),
      ),
    }),
  ),
  v.description('A single media item.'),
)

export type MediaItem = v.InferOutput<typeof MediaItemSchema>

export const ListCustomerMediaItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      mediaItems: v.pipe(
        v.array(MediaItemSchema),
        v.description('The returned list of media items.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
        ),
      ),
      totalMediaItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for Media.ListCustomerMediaItems.'),
)

export type ListCustomerMediaItemsResponse = v.InferOutput<
  typeof ListCustomerMediaItemsResponseSchema
>

export const ListInsuranceNetworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      networks: v.pipe(
        v.array(InsuranceNetworkSchema),
        v.description('A list of insurance networks that are supported by Google.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
        ),
      ),
    }),
  ),
  v.description('Response message for InsuranceNetworkService.ListInsuranceNetworks'),
)

export type ListInsuranceNetworksResponse = v.InferOutput<
  typeof ListInsuranceNetworksResponseSchema
>

export const ListInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      invitations: v.pipe(
        v.array(InvitationSchema),
        v.description(
          'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
        ),
      ),
    }),
  ),
  v.description('Response message for AccessControl.ListInvitations.'),
)

export type ListInvitationsResponse = v.InferOutput<typeof ListInvitationsResponseSchema>

export const TimeIntervalSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(DateSchema, v.description('The end date of this period.')),
      endTime: v.pipe(TimeOfDaySchema, v.description('The end time of this period.')),
      startDate: v.pipe(DateSchema, v.description('The start date of this period.')),
      startTime: v.pipe(TimeOfDaySchema, v.description('The start time of this period.')),
    }),
  ),
  v.description('An interval of time, inclusive. It must contain all fields to be valid.'),
)

export type TimeInterval = v.InferOutput<typeof TimeIntervalSchema>

export const LocalPostEventSchema = v.pipe(
  v.partial(
    v.object({
      schedule: v.pipe(TimeIntervalSchema, v.description('Event start and end date/time.')),
      title: v.pipe(v.string(), v.description('Name of the event.')),
    }),
  ),
  v.description('All the information pertaining to an event featured in a local post.'),
)

export type LocalPostEvent = v.InferOutput<typeof LocalPostEventSchema>

export const LocalPostOfferSchema = v.pipe(
  v.partial(
    v.object({
      couponCode: v.pipe(
        v.string(),
        v.description('Optional. Offer code that is usable in store or online.'),
      ),
      redeemOnlineUrl: v.pipe(v.string(), v.description('Optional. Online link to redeem offer.')),
      termsConditions: v.pipe(v.string(), v.description('Optional. Offer terms and conditions.')),
    }),
  ),
  v.description('Specific fields for offer posts.'),
)

export type LocalPostOffer = v.InferOutput<typeof LocalPostOfferSchema>

export const LocalPostSchema = v.pipe(
  v.partial(
    v.object({
      alertType: v.pipe(
        v.picklist(['ALERT_TYPE_UNSPECIFIED', 'COVID_19']),
        v.description(
          'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
        ),
      ),
      callToAction: v.pipe(
        CallToActionSchema,
        v.description(
          'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time of the creation of the post.'),
      ),
      event: v.pipe(
        LocalPostEventSchema,
        v.description('Event information. Required for topic types `EVENT` and `OFFER`.'),
      ),
      languageCode: v.pipe(v.string(), v.description('The language of the local post.')),
      media: v.pipe(
        v.array(MediaItemSchema),
        v.description(
          'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
        ),
      ),
      offer: v.pipe(
        LocalPostOfferSchema,
        v.description(
          'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
        ),
      ),
      searchUrl: v.pipe(
        v.string(),
        v.description(
          'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
        ),
      ),
      state: v.pipe(
        v.picklist(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING']),
        v.description(
          'Output only. The state of the post, indicating what part of its lifecycle it is in.',
        ),
      ),
      summary: v.pipe(v.string(), v.description('Description/body of the local post.')),
      topicType: v.pipe(
        v.picklist(['LOCAL_POST_TOPIC_TYPE_UNSPECIFIED', 'STANDARD', 'EVENT', 'OFFER', 'ALERT']),
        v.description('Required. The topic type of the post: standard, event, offer, or alert.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time of the last modification of the post made by the user.'),
      ),
    }),
  ),
  v.description(
    'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
  ),
)

export type LocalPost = v.InferOutput<typeof LocalPostSchema>

export const ListLocalPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      localPosts: v.pipe(
        v.array(LocalPostSchema),
        v.description('The returned list of local posts.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListLocalPosts'),
)

export type ListLocalPostsResponse = v.InferOutput<typeof ListLocalPostsResponseSchema>

export const ListLocationAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({
      admins: v.pipe(v.array(AdminSchema), v.description('A collection of Admin instances.')),
    }),
  ),
  v.description('Response message for AccessControl.ListLocationAdmins.'),
)

export type ListLocationAdminsResponse = v.InferOutput<typeof ListLocationAdminsResponseSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(v.array(LocationSchema), v.description('The locations.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The approximate number of Locations in the list irrespective of pagination.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ListMediaItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      mediaItems: v.pipe(
        v.array(MediaItemSchema),
        v.description('The returned list of media items.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
        ),
      ),
      totalMediaItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of media items for this location, irrespective of pagination.',
        ),
      ),
    }),
  ),
  v.description('Response message for Media.ListMediaItems.'),
)

export type ListMediaItemsResponse = v.InferOutput<typeof ListMediaItemsResponseSchema>

export const QuestionSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(AuthorSchema, v.description('Output only. The author of the question.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the question was written.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
      ),
      topAnswers: v.pipe(
        v.array(AnswerSchema),
        v.description(
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        ),
      ),
      totalAnswerCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The total number of answers posted for this question.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the question was last modified.'),
      ),
      upvoteCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of upvotes for the question.'),
      ),
    }),
  ),
  v.description('Represents a single question and some of its answers.'),
)

export type Question = v.InferOutput<typeof QuestionSchema>

export const ListQuestionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
        ),
      ),
      questions: v.pipe(v.array(QuestionSchema), v.description('The requested questions,')),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of questions posted for this location across all pages.'),
      ),
    }),
  ),
  v.description('Response message for QuestionsAndAnswers.ListQuestions'),
)

export type ListQuestionsResponse = v.InferOutput<typeof ListQuestionsResponseSchema>

export const ListRecommendedGoogleLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      googleLocations: v.pipe(
        v.array(GoogleLocationSchema),
        v.description(
          'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
  ),
)

export type ListRecommendedGoogleLocationsResponse = v.InferOutput<
  typeof ListRecommendedGoogleLocationsResponseSchema
>

export const ListReviewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      averageRating: v.pipe(
        v.number(),
        v.description(
          'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
        ),
      ),
      reviews: v.pipe(v.array(ReviewSchema), v.description('The reviews.')),
      totalReviewCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of reviews for this location.'),
      ),
    }),
  ),
  v.description('Response message for Reviews.ListReviews.'),
)

export type ListReviewsResponse = v.InferOutput<typeof ListReviewsResponseSchema>

export const ListVerificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
        ),
      ),
      verifications: v.pipe(
        v.array(VerificationSchema),
        v.description('List of the verifications.'),
      ),
    }),
  ),
  v.description('Response message for Verifications.ListVerifications.'),
)

export type ListVerificationsResponse = v.InferOutput<typeof ListVerificationsResponseSchema>

export const MetricValueSchema = v.pipe(
  v.partial(
    v.object({
      dimensionalValues: v.pipe(
        v.array(DimensionalMetricValueSchema),
        v.description('Dimensional values for this metric.'),
      ),
      metric: v.pipe(
        v.picklist([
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
        ]),
        v.description('The metric for which the value applies.'),
      ),
      totalValue: v.pipe(
        DimensionalMetricValueSchema,
        v.description(
          'The total aggregated value for this metric. Set for the AGGREGATED_TOTAL option.',
        ),
      ),
    }),
  ),
  v.description('A value for a single Metric from a starting time.'),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const LocalPostMetricsSchema = v.pipe(
  v.partial(
    v.object({
      localPostName: v.string(),
      metricValues: v.pipe(
        v.array(MetricValueSchema),
        v.description('A list of values for the requested metrics.'),
      ),
    }),
  ),
  v.description('All the metrics requested for a Local Post.'),
)

export type LocalPostMetrics = v.InferOutput<typeof LocalPostMetricsSchema>

export const RegionCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.description('Number of driving-direction requests from this region.'),
      ),
      label: v.pipe(v.string(), v.description('Human-readable label for the region.')),
      latlng: v.pipe(LatLngSchema, v.description('Center of region.')),
    }),
  ),
  v.description('A region with its associated request count.'),
)

export type RegionCount = v.InferOutput<typeof RegionCountSchema>

export const TopDirectionSourcesSchema = v.pipe(
  v.partial(
    v.object({
      dayCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of days data is aggregated over.'),
      ),
      regionCounts: v.pipe(
        v.array(RegionCountSchema),
        v.description('Regions sorted in descending order by count.'),
      ),
    }),
  ),
  v.description('Top regions where driving-direction requests originated from.'),
)

export type TopDirectionSources = v.InferOutput<typeof TopDirectionSourcesSchema>

export const LocationDrivingDirectionMetricsSchema = v.pipe(
  v.partial(
    v.object({
      locationName: v.pipe(
        v.string(),
        v.description('The location resource name this metric value belongs to.'),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
        ),
      ),
      topDirectionSources: v.pipe(
        v.array(TopDirectionSourcesSchema),
        v.description(
          'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
        ),
      ),
    }),
  ),
  v.description(
    'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
  ),
)

export type LocationDrivingDirectionMetrics = v.InferOutput<
  typeof LocationDrivingDirectionMetricsSchema
>

export const LocationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      locationName: v.pipe(
        v.string(),
        v.description('The location resource name these values belong to.'),
      ),
      metricValues: v.pipe(
        v.array(MetricValueSchema),
        v.description('A list of values for the requested metrics.'),
      ),
      timeZone: v.pipe(v.string(), v.description('IANA timezone for the location.')),
    }),
  ),
  v.description(
    'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
  ),
)

export type LocationMetrics = v.InferOutput<typeof LocationMetricsSchema>

export const NotificationsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Output only. The notifications resource name.')),
      notificationTypes: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
        ),
      ),
      topicName: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
        ),
      ),
    }),
  ),
  v.description(
    'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
  ),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const PhoneInputSchema = v.pipe(
  v.partial(
    v.object({
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
        ),
      ),
    }),
  ),
  v.description('Input for PHONE_CALL/SMS verification.'),
)

export type PhoneInput = v.InferOutput<typeof PhoneInputSchema>

export const ReportGoogleLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      locationGroupName: v.pipe(
        v.string(),
        v.description(
          'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
        ),
      ),
      reportReasonBadLocation: v.pipe(
        v.picklist([
          'BAD_LOCATION_REASON_UNSPECIFIED',
          'NOT_A_LOCATION',
          'PERMANENTLY_CLOSED',
          'DOES_NOT_EXIST',
          'SPAM',
          'NOT_A_BUSINESS',
          'MOVED',
          'DUPLICATE',
        ]),
        v.description(
          'The reason for which the user is reporting this location when the issue is with the location itself.',
        ),
      ),
      reportReasonBadRecommendation: v.pipe(
        v.picklist([
          'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
          'NOT_A_STORE_FRONT',
          'NOT_PART_OF_SUGGESTED_CHAIN',
          'IRRELEVANT',
        ]),
        v.description(
          'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
        ),
      ),
      reportReasonElaboration: v.pipe(
        v.string(),
        v.description(
          'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
        ),
      ),
      reportReasonLanguageCode: v.pipe(
        v.string(),
        v.description('Optional. The BCP 47 code of language used in `report_reason_elaboration`.'),
      ),
    }),
  ),
  v.description('Request message for reporting a GoogleLocation.'),
)

export type ReportGoogleLocationRequest = v.InferOutput<typeof ReportGoogleLocationRequestSchema>

export const ReportLocalPostInsightsRequestSchema = v.pipe(
  v.partial(
    v.object({
      basicRequest: v.pipe(
        BasicMetricsRequestSchema,
        v.description(
          'A request to include basic metric insights in the report. This request applies to all posts requested.',
        ),
      ),
      localPostNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
        ),
      ),
    }),
  ),
  v.description('Request message for Insights.ReportLocalPostInsights'),
)

export type ReportLocalPostInsightsRequest = v.InferOutput<
  typeof ReportLocalPostInsightsRequestSchema
>

export const ReportLocalPostInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      localPostMetrics: v.pipe(
        v.array(LocalPostMetricsSchema),
        v.description('One entry per requested post corresponding to this location.'),
      ),
      name: v.string(),
      timeZone: v.pipe(
        v.string(),
        v.description("Time zone (IANA timezone IDs, eg, 'Europe/London') of the location."),
      ),
    }),
  ),
  v.description('Response message for Insights.ReportLocalPostInsights'),
)

export type ReportLocalPostInsightsResponse = v.InferOutput<
  typeof ReportLocalPostInsightsResponseSchema
>

export const ReportLocationInsightsRequestSchema = v.pipe(
  v.partial(
    v.object({
      basicRequest: v.pipe(
        BasicMetricsRequestSchema,
        v.description('A request to include basic metric insights in the report.'),
      ),
      drivingDirectionsRequest: v.pipe(
        DrivingDirectionMetricsRequestSchema,
        v.description(
          'A request to include insights about driving-direction requests in the report.',
        ),
      ),
      locationNames: v.pipe(
        v.array(v.string()),
        v.description('A collection of locations to fetch insights for, specified by their names.'),
      ),
    }),
  ),
  v.description('Request message for Insights.ReportLocationInsights.'),
)

export type ReportLocationInsightsRequest = v.InferOutput<
  typeof ReportLocationInsightsRequestSchema
>

export const ReportLocationInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locationDrivingDirectionMetrics: v.pipe(
        v.array(LocationDrivingDirectionMetricsSchema),
        v.description('A collection of values for driving direction-related metrics.'),
      ),
      locationMetrics: v.pipe(
        v.array(LocationMetricsSchema),
        v.description('A collection of metric values by location.'),
      ),
    }),
  ),
  v.description('Response message for `Insights.ReportLocationInsights`.'),
)

export type ReportLocationInsightsResponse = v.InferOutput<
  typeof ReportLocationInsightsResponseSchema
>

export const SearchChainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      chains: v.pipe(
        v.array(ChainSchema),
        v.description(
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
        ),
      ),
    }),
  ),
  v.description('Response message for Locations.SearchChains.'),
)

export type SearchChainsResponse = v.InferOutput<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description(
          'Location to search for. If provided, will find locations which match the provided location details.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
        ),
      ),
      resultCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        ),
      ),
    }),
  ),
  v.description('Request message for GoogleLocations.SearchGoogleLocations.'),
)

export type SearchGoogleLocationsRequest = v.InferOutput<typeof SearchGoogleLocationsRequestSchema>

export const SearchGoogleLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      googleLocations: v.pipe(
        v.array(GoogleLocationSchema),
        v.description(
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
        ),
      ),
    }),
  ),
  v.description('Response message for GoogleLocations.SearchGoogleLocations.'),
)

export type SearchGoogleLocationsResponse = v.InferOutput<
  typeof SearchGoogleLocationsResponseSchema
>

export const StructuredServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of structured service item. The character limit is 300.',
        ),
      ),
      serviceTypeId: v.pipe(
        v.string(),
        v.description(
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  ),
)

export type StructuredServiceItem = v.InferOutput<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = v.pipe(
  v.partial(
    v.object({
      freeFormServiceItem: v.pipe(
        FreeFormServiceItemSchema,
        v.description('This field will be set case of free-form services data.'),
      ),
      isOffered: v.pipe(
        v.boolean(),
        v.description(
          'Optional. This field decides whether or not the input service is offered by the merchant.',
        ),
      ),
      price: v.pipe(
        MoneySchema,
        v.description(
          'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price.',
        ),
      ),
      structuredServiceItem: v.pipe(
        StructuredServiceItemSchema,
        v.description('This field will be set case of structured services data.'),
      ),
    }),
  ),
  v.description(
    'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  ),
)

export type ServiceItem = v.InferOutput<typeof ServiceItemSchema>

export const ServiceListSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
        ),
      ),
      serviceItems: v.pipe(
        v.array(ServiceItemSchema),
        v.description(
          'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
        ),
      ),
    }),
  ),
  v.description('A service list containing one or more service items.'),
)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const StartUploadMediaItemDataRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for Media.StartUploadMediaItemData.'),
)

export type StartUploadMediaItemDataRequest = v.InferOutput<
  typeof StartUploadMediaItemDataRequestSchema
>

export const TransferLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      toAccount: v.pipe(
        v.string(),
        v.description(
          'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
        ),
      ),
    }),
  ),
  v.description('Request message for Locations.TransferLocation.'),
)

export type TransferLocationRequest = v.InferOutput<typeof TransferLocationRequestSchema>

export const UpsertAnswerRequestSchema = v.pipe(
  v.partial(v.object({ answer: v.pipe(AnswerSchema, v.description('The new answer.')) })),
  v.description('Request message for QuestionsAndAnswers.UpsertAnswer'),
)

export type UpsertAnswerRequest = v.InferOutput<typeof UpsertAnswerRequestSchema>

export const VerifyLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      addressInput: v.pipe(AddressInputSchema, v.description('The input for ADDRESS method.')),
      context: v.pipe(
        ServiceBusinessContextSchema,
        v.description(
          'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
        ),
      ),
      emailInput: v.pipe(EmailInputSchema, v.description('The input for EMAIL method.')),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP 47 language code representing the language that is to be used for the verification process.',
        ),
      ),
      method: v.pipe(
        v.picklist([
          'VERIFICATION_METHOD_UNSPECIFIED',
          'ADDRESS',
          'EMAIL',
          'PHONE_CALL',
          'SMS',
          'AUTO',
        ]),
        v.description('Verification method.'),
      ),
      phoneInput: v.pipe(PhoneInputSchema, v.description('The input for PHONE_CALL/SMS method')),
    }),
  ),
  v.description('Request message for Verifications.VerifyLocation.'),
)

export type VerifyLocationRequest = v.InferOutput<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = v.pipe(
  v.partial(
    v.object({
      verification: v.pipe(VerificationSchema, v.description('The created verification request.')),
    }),
  ),
  v.description('Response message for Verifications.VerifyLocation.'),
)

export type VerifyLocationResponse = v.InferOutput<typeof VerifyLocationResponseSchema>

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

export const getV4AccountsHandler = defineHandler({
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
      name: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAccountsResponseSchema,
})

export const postV4AccountsHandler = defineHandler({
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
      primaryOwner: v.string(),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const getV4AttributesHandler = defineHandler({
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
      categoryId: v.string(),
      country: v.string(),
      languageCode: v.string(),
      name: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAttributeMetadataResponseSchema,
})

export const getV4CategoriesHandler = defineHandler({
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
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      regionCode: v.string(),
      searchTerm: v.string(),
      view: v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListBusinessCategoriesResponseSchema,
})

export const getV4CategoriesBatchGetHandler = defineHandler({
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
      categoryIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      languageCode: v.string(),
      regionCode: v.string(),
      view: v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: BatchGetBusinessCategoriesResponseSchema,
})

export const getV4ChainsSearchHandler = defineHandler({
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
      chainDisplayName: v.string(),
      resultCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SearchChainsResponseSchema,
})

export const postV4GoogleLocationsSearchHandler = defineHandler({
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
  json: SearchGoogleLocationsRequestSchema,
  response: SearchGoogleLocationsResponseSchema,
})

export const getV4NameHandler = defineHandler({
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
  response: ChainSchema,
})

export const putV4NameHandler = defineHandler({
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
  json: NotificationsSchema,
  response: NotificationsSchema,
})

export const deleteV4NameHandler = defineHandler({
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

export const patchV4NameHandler = defineHandler({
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
    }),
  ),
  json: QuestionSchema,
  response: QuestionSchema,
})

export const postV4NameLocalPostsReportInsightsHandler = defineHandler({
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
  json: ReportLocalPostInsightsRequestSchema,
  response: ReportLocalPostInsightsResponseSchema,
})

export const postV4NameLocationsBatchGetHandler = defineHandler({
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
  json: BatchGetLocationsRequestSchema,
  response: BatchGetLocationsResponseSchema,
})

export const postV4NameLocationsBatchGetReviewsHandler = defineHandler({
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
  json: BatchGetReviewsRequestSchema,
  response: BatchGetReviewsResponseSchema,
})

export const postV4NameLocationsReportInsightsHandler = defineHandler({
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
  json: ReportLocationInsightsRequestSchema,
  response: ReportLocationInsightsResponseSchema,
})

export const putV4NameReplyHandler = defineHandler({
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
  json: ReviewReplySchema,
  response: ReviewReplySchema,
})

export const deleteV4NameReplyHandler = defineHandler({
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

export const postV4NameAcceptHandler = defineHandler({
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

export const postV4NameAssociateHandler = defineHandler({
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
  json: AssociateLocationRequestSchema,
  response: EmptySchema,
})

export const postV4NameClearAssociationHandler = defineHandler({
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
  json: ClearLocationAssociationRequestSchema,
  response: EmptySchema,
})

export const postV4NameCompleteHandler = defineHandler({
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
  json: CompleteVerificationRequestSchema,
  response: CompleteVerificationResponseSchema,
})

export const postV4NameDeclineHandler = defineHandler({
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

export const postV4NameFetchVerificationOptionsHandler = defineHandler({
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
  json: FetchVerificationOptionsRequestSchema,
  response: FetchVerificationOptionsResponseSchema,
})

export const postV4NameFindMatchesHandler = defineHandler({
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
  json: FindMatchingLocationsRequestSchema,
  response: FindMatchingLocationsResponseSchema,
})

export const postV4NameGenerateAccountNumberHandler = defineHandler({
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
  json: GenerateAccountNumberRequestSchema,
  response: AccountSchema,
})

export const getV4NameGetGoogleUpdatedHandler = defineHandler({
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
      readMask: v.string(),
    }),
  ),
  response: GetGoogleUpdatedLodgingResponseSchema,
})

export const getV4NameGoogleUpdatedHandler = defineHandler({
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
  response: GoogleUpdatedLocationSchema,
})

export const getV4NameRecommendGoogleLocationsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRecommendedGoogleLocationsResponseSchema,
})

export const postV4NameReportHandler = defineHandler({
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
  json: ReportGoogleLocationRequestSchema,
  response: EmptySchema,
})

export const postV4NameTransferHandler = defineHandler({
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
  response: LocationSchema,
})

export const postV4NameVerifyHandler = defineHandler({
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
  json: VerifyLocationRequestSchema,
  response: VerifyLocationResponseSchema,
})

export const getV4ParentAdminsHandler = defineHandler({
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

export const postV4ParentAdminsHandler = defineHandler({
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

export const getV4ParentAnswersHandler = defineHandler({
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
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAnswersResponseSchema,
})

export const deleteV4ParentAnswersDeleteHandler = defineHandler({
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
  response: EmptySchema,
})

export const postV4ParentAnswersUpsertHandler = defineHandler({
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
  json: UpsertAnswerRequestSchema,
  response: AnswerSchema,
})

export const getV4ParentInsuranceNetworksHandler = defineHandler({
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
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInsuranceNetworksResponseSchema,
})

export const getV4ParentInvitationsHandler = defineHandler({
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
      targetType: v.picklist(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']),
    }),
  ),
  response: ListInvitationsResponseSchema,
})

export const getV4ParentLocalPostsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocalPostsResponseSchema,
})

export const postV4ParentLocalPostsHandler = defineHandler({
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
  json: LocalPostSchema,
  response: LocalPostSchema,
})

export const getV4ParentLocationsHandler = defineHandler({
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
      languageCode: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const postV4ParentLocationsHandler = defineHandler({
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
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: LocationSchema,
  response: LocationSchema,
})

export const getV4ParentMediaHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListMediaItemsResponseSchema,
})

export const postV4ParentMediaHandler = defineHandler({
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
  json: MediaItemSchema,
  response: MediaItemSchema,
})

export const getV4ParentMediaCustomersHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCustomerMediaItemsResponseSchema,
})

export const postV4ParentMediaStartUploadHandler = defineHandler({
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
  json: StartUploadMediaItemDataRequestSchema,
  response: MediaItemDataRefSchema,
})

export const getV4ParentQuestionsHandler = defineHandler({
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
      answersPerQuestion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListQuestionsResponseSchema,
})

export const postV4ParentQuestionsHandler = defineHandler({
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
  json: QuestionSchema,
  response: QuestionSchema,
})

export const getV4ParentReviewsHandler = defineHandler({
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
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReviewsResponseSchema,
})

export const getV4ParentVerificationsHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVerificationsResponseSchema,
})
