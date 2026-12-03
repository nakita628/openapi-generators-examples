import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptInvitationRequestSchema = z
  .object({})
  .meta({ description: 'Request message for AccessControl.AcceptInvitation.' })

export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequestSchema>

export const AccessibilitySchema = z
  .object({
    mobilityAccessible: z
      .boolean()
      .meta({
        description:
          'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
      })
      .exactOptional(),
    mobilityAccessibleElevator: z
      .boolean()
      .meta({
        description:
          'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
      })
      .exactOptional(),
    mobilityAccessibleElevatorException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility accessible elevator exception.' })
      .exactOptional(),
    mobilityAccessibleException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility accessible exception.' })
      .exactOptional(),
    mobilityAccessibleParking: z
      .boolean()
      .meta({
        description:
          'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
      })
      .exactOptional(),
    mobilityAccessibleParkingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility accessible parking exception.' })
      .exactOptional(),
    mobilityAccessiblePool: z
      .boolean()
      .meta({
        description:
          'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
      })
      .exactOptional(),
    mobilityAccessiblePoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility accessible pool exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  })

export type Accessibility = z.infer<typeof AccessibilitySchema>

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
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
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
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })

export type PostalAddress = z.infer<typeof PostalAddressSchema>

export const OrganizationInfoSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({ description: 'The contact number for the organization.' })
      .exactOptional(),
    postalAddress: PostalAddressSchema.meta({
      description: 'The postal address for the account.',
    }).exactOptional(),
    registeredDomain: z
      .string()
      .meta({ description: 'The registered domain for the account.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional Info stored for an organization.' })

export type OrganizationInfo = z.infer<typeof OrganizationInfoSchema>

export const AccountStateSchema = z
  .object({
    status: z
      .enum(['ACCOUNT_STATUS_UNSPECIFIED', 'VERIFIED', 'UNVERIFIED', 'VERIFICATION_REQUESTED'])
      .meta({
        description:
          'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates status of the account, such as whether the account has been verified by Google.',
  })

export type AccountState = z.infer<typeof AccountStateSchema>

export const AccountSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description:
          'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
      })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({ description: 'Account reference number if provisioned.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The resource name, in the format `accounts/{account_id}`.' })
      .exactOptional(),
    organizationInfo: OrganizationInfoSchema.meta({
      description:
        'Additional info for an organization. This is populated only for an organization account.',
    }).exactOptional(),
    permissionLevel: z
      .enum(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL'])
      .meta({
        description: 'Output only. Specifies the PermissionLevel the caller has for this account.',
      })
      .exactOptional(),
    role: z
      .enum(['ACCOUNT_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'])
      .meta({
        description: 'Output only. Specifies the AccountRole the caller has for this account.',
      })
      .exactOptional(),
    state: AccountStateSchema.meta({
      description: 'Output only. Indicates the AccountState of this account.',
    }).exactOptional(),
    type: z
      .enum([
        'ACCOUNT_TYPE_UNSPECIFIED',
        'PERSONAL',
        'LOCATION_GROUP',
        'USER_GROUP',
        'ORGANIZATION',
      ])
      .meta({ description: 'Output only. Specifies the AccountType of this account.' })
      .exactOptional(),
  })
  .meta({
    description:
      "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
  })

export type Account = z.infer<typeof AccountSchema>

export const ActivitiesSchema = z
  .object({
    beachAccess: z
      .boolean()
      .meta({
        description:
          "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
      })
      .exactOptional(),
    beachAccessException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Beach access exception.' })
      .exactOptional(),
    beachFront: z
      .boolean()
      .meta({
        description:
          'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
      })
      .exactOptional(),
    beachFrontException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Beach front exception.' })
      .exactOptional(),
    bicycleRental: z
      .boolean()
      .meta({
        description:
          'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
      })
      .exactOptional(),
    bicycleRentalException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bicycle rental exception.' })
      .exactOptional(),
    boutiqueStores: z
      .boolean()
      .meta({
        description:
          'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
      })
      .exactOptional(),
    boutiqueStoresException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Boutique stores exception.' })
      .exactOptional(),
    casino: z
      .boolean()
      .meta({
        description:
          'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
      })
      .exactOptional(),
    casinoException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Casino exception.' })
      .exactOptional(),
    freeBicycleRental: z
      .boolean()
      .meta({
        description:
          'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
      })
      .exactOptional(),
    freeBicycleRentalException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free bicycle rental exception.' })
      .exactOptional(),
    freeWatercraftRental: z
      .boolean()
      .meta({
        description:
          'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
      })
      .exactOptional(),
    freeWatercraftRentalException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free Watercraft rental exception.' })
      .exactOptional(),
    gameRoom: z
      .boolean()
      .meta({
        description:
          'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
      })
      .exactOptional(),
    gameRoomException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Game room exception.' })
      .exactOptional(),
    golf: z
      .boolean()
      .meta({
        description:
          'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
      })
      .exactOptional(),
    golfException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Golf exception.' })
      .exactOptional(),
    horsebackRiding: z
      .boolean()
      .meta({
        description:
          'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
      })
      .exactOptional(),
    horsebackRidingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Horseback riding exception.' })
      .exactOptional(),
    nightclub: z
      .boolean()
      .meta({
        description:
          'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
      })
      .exactOptional(),
    nightclubException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Nightclub exception.' })
      .exactOptional(),
    privateBeach: z
      .boolean()
      .meta({
        description:
          'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
      })
      .exactOptional(),
    privateBeachException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Private beach exception.' })
      .exactOptional(),
    scuba: z
      .boolean()
      .meta({
        description:
          'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
      })
      .exactOptional(),
    scubaException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Scuba exception.' })
      .exactOptional(),
    snorkeling: z
      .boolean()
      .meta({
        description:
          'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
      })
      .exactOptional(),
    snorkelingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Snorkeling exception.' })
      .exactOptional(),
    tennis: z
      .boolean()
      .meta({
        description:
          'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
      })
      .exactOptional(),
    tennisException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Tennis exception.' })
      .exactOptional(),
    waterSkiing: z
      .boolean()
      .meta({
        description:
          'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
      })
      .exactOptional(),
    waterSkiingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Water skiing exception.' })
      .exactOptional(),
    watercraftRental: z
      .boolean()
      .meta({
        description:
          'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
      })
      .exactOptional(),
    watercraftRentalException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Watercraft rental exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Amenities and features related to leisure and play.' })

export type Activities = z.infer<typeof ActivitiesSchema>

export const AdWordsLocationExtensionsSchema = z
  .object({
    adPhone: z
      .string()
      .meta({
        description:
          "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional information that is surfaced in AdWords.' })

export type AdWordsLocationExtensions = z.infer<typeof AdWordsLocationExtensionsSchema>

export const AddressInputSchema = z
  .object({
    mailerContactName: z
      .string()
      .meta({ description: 'Contact name the mail should be sent to.' })
      .exactOptional(),
  })
  .meta({ description: 'Input for ADDRESS verification.' })

export type AddressInput = z.infer<typeof AddressInputSchema>

export const AddressVerificationDataSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description: 'Address that a postcard can be sent to.',
    }).exactOptional(),
    businessName: z.string().meta({ description: "Merchant's business name." }).exactOptional(),
  })
  .meta({ description: 'Display data for verifications through postcard.' })

export type AddressVerificationData = z.infer<typeof AddressVerificationDataSchema>

export const AdminSchema = z
  .object({
    adminName: z
      .string()
      .meta({
        description:
          "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
      })
      .exactOptional(),
    pendingInvitation: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
      })
      .exactOptional(),
    role: z
      .enum(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'])
      .meta({
        description:
          'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An administrator of an Account or a Location.' })

export type Admin = z.infer<typeof AdminSchema>

export const AuthorSchema = z
  .object({
    displayName: z.string().meta({ description: 'The display name of the user' }).exactOptional(),
    profilePhotoUrl: z
      .string()
      .meta({ description: 'The profile photo URL of the user.' })
      .exactOptional(),
    type: z
      .enum(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT'])
      .meta({ description: 'The type of user the author is.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the author of a question or answer' })

export type Author = z.infer<typeof AuthorSchema>

export const AnswerSchema = z
  .object({
    author: AuthorSchema.meta({
      description: 'Output only. The author of the answer.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The timestamp for when the answer was written.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The timestamp for when the answer was last modified.' })
      .exactOptional(),
    upvoteCount: z
      .int32()
      .meta({ description: 'Output only. The number of upvotes for the answer.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an answer to a question' })

export type Answer = z.infer<typeof AnswerSchema>

export const AssociateLocationRequestSchema = z
  .object({
    placeId: z
      .string()
      .meta({ description: 'The association to establish. If not set, it indicates no match.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Locations.AssociateLocationRequest.' })

export type AssociateLocationRequest = z.infer<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = z
  .object({
    setValues: z
      .array(z.string())
      .meta({ description: 'Enum values that are set.' })
      .exactOptional(),
    unsetValues: z
      .array(z.string())
      .meta({ description: 'Enum values that are unset.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  })

export type RepeatedEnumAttributeValue = z.infer<typeof RepeatedEnumAttributeValueSchema>

export const UrlAttributeValueSchema = z
  .object({ url: z.string().meta({ description: 'The URL.' }).exactOptional() })
  .meta({ description: 'Values for an attribute with a `value_type` of URL.' })

export type UrlAttributeValue = z.infer<typeof UrlAttributeValueSchema>

export const AttributeSchema = z
  .object({
    attributeId: z
      .string()
      .meta({ description: 'The ID of the attribute. Attribute IDs are provided by Google.' })
      .exactOptional(),
    repeatedEnumValue: RepeatedEnumAttributeValueSchema.meta({
      description:
        'When the attribute value type is REPEATED_ENUM, this contains the attribute value, and the other values fields must be empty.',
    }).exactOptional(),
    urlValues: z
      .array(UrlAttributeValueSchema)
      .meta({
        description:
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
      })
      .exactOptional(),
    valueType: z
      .enum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'])
      .meta({
        description:
          'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
      })
      .exactOptional(),
    values: z
      .array(z.any())
      .meta({
        description:
          'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeValueMetadataSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
      })
      .exactOptional(),
    value: z.any().meta({ description: 'The attribute value.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for supported attribute values.' })

export type AttributeValueMetadata = z.infer<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = z
  .object({
    attributeId: z.string().meta({ description: 'The ID of the attribute.' }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      })
      .exactOptional(),
    groupDisplayName: z
      .string()
      .meta({
        description:
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
      })
      .exactOptional(),
    isDeprecated: z
      .boolean()
      .meta({
        description:
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
      })
      .exactOptional(),
    isRepeatable: z
      .boolean()
      .meta({
        description:
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
      })
      .exactOptional(),
    valueMetadata: z
      .array(AttributeValueMetadataSchema)
      .meta({
        description:
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
      })
      .exactOptional(),
    valueType: z
      .enum(['ATTRIBUTE_VALUE_TYPE_UNSPECIFIED', 'BOOL', 'ENUM', 'URL', 'REPEATED_ENUM'])
      .meta({
        description:
          'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  })

export type AttributeMetadata = z.infer<typeof AttributeMetadataSchema>

export const AttributionSchema = z
  .object({
    profileName: z
      .string()
      .meta({ description: 'The user name to attribute the media item to.' })
      .exactOptional(),
    profilePhotoUrl: z
      .string()
      .meta({ description: "URL of the attributed user's profile photo thumbnail." })
      .exactOptional(),
    profileUrl: z
      .string()
      .meta({ description: "The URL of the attributed user's Google Maps profile page." })
      .exactOptional(),
    takedownUrl: z
      .string()
      .meta({
        description:
          'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Attribution information for customer media items, such as the contributor's name and profile picture.",
  })

export type Attribution = z.infer<typeof AttributionSchema>

export const MetricRequestSchema = z
  .object({
    metric: z
      .enum([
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
      ])
      .meta({ description: 'The requested metric.' })
      .exactOptional(),
    options: z
      .array(
        z.enum([
          'METRIC_OPTION_UNSPECIFIED',
          'AGGREGATED_TOTAL',
          'AGGREGATED_DAILY',
          'BREAKDOWN_DAY_OF_WEEK',
          'BREAKDOWN_HOUR_OF_DAY',
        ]),
      )
      .meta({ description: 'How the values should appear when returned.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to return values for one metric and the options for how those values should be returned.',
  })

export type MetricRequest = z.infer<typeof MetricRequestSchema>

export const TimeRangeSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Epoch timestamp for the end of the range (exclusive).' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Epoch timestamp for the start of the range (inclusive).' })
      .exactOptional(),
  })
  .meta({
    description:
      'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
  })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const BasicMetricsRequestSchema = z
  .object({
    metricRequests: z
      .array(MetricRequestSchema)
      .meta({
        description:
          'A collection of metrics to return values for including the options for how the data should be returned.',
      })
      .exactOptional(),
    timeRange: TimeRangeSchema.meta({
      description:
        'The range to gather metrics for. The maximum range is 18 months from the request date. In some cases, the data may still be missing for days close to the request date. Missing data will be specified in the `metricValues` in the response.',
    }).exactOptional(),
  })
  .meta({ description: 'A request for basic metric insights.' })

export type BasicMetricsRequest = z.infer<typeof BasicMetricsRequestSchema>

export const MoreHoursTypeSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The human-readable English display name for the hours type.',
        readOnly: true,
      })
      .exactOptional(),
    hoursTypeId: z
      .string()
      .meta({
        description: 'Output only. A stable ID provided by Google for this hours type.',
        readOnly: true,
      })
      .exactOptional(),
    localizedDisplayName: z
      .string()
      .meta({
        description: 'Output only. The human-readable localized display name for the hours type.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'More hours types that a business can offers, in addition to its regular hours.',
  })

export type MoreHoursType = z.infer<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Output only. The human-readable display name for the service type.',
        readOnly: true,
      })
      .exactOptional(),
    serviceTypeId: z
      .string()
      .meta({
        description: 'Output only. A stable ID (provided by Google) for this service type.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A message describing a service type that the business offers.' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const CategorySchema = z
  .object({
    categoryId: z
      .string()
      .meta({
        description:
          '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
      })
      .exactOptional(),
    moreHoursTypes: z
      .array(MoreHoursTypeSchema)
      .meta({
        description: 'Output only. More hours types that are available for this business category.',
        readOnly: true,
      })
      .exactOptional(),
    serviceTypes: z
      .array(ServiceTypeSchema)
      .meta({
        description:
          '@OutputOnly. A list of all the service types that are available for this business category.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
  })

export type Category = z.infer<typeof CategorySchema>

export const BatchGetBusinessCategoriesResponseSchema = z
  .object({
    categories: z
      .array(CategorySchema)
      .meta({
        description:
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BusinessCategories.BatchGetBusinessCategories.' })

export type BatchGetBusinessCategoriesResponse = z.infer<
  typeof BatchGetBusinessCategoriesResponseSchema
>

export const BatchGetLocationsRequestSchema = z
  .object({
    locationNames: z
      .array(z.string())
      .meta({ description: 'A collection of locations to fetch, specified by their names.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Locations.BatchGetLocations.' })

export type BatchGetLocationsRequest = z.infer<typeof BatchGetLocationsRequestSchema>

export const LatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
  })

export type LatLng = z.infer<typeof LatLngSchema>

export const LocationKeySchema = z
  .object({
    explicitNoPlaceId: z
      .boolean()
      .meta({
        description:
          'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
      })
      .exactOptional(),
    placeId: z
      .string()
      .meta({
        description:
          'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
      })
      .exactOptional(),
    plusPageId: z
      .string()
      .meta({
        description:
          'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternate/surrogate key references for a location.' })

export type LocationKey = z.infer<typeof LocationKeySchema>

export const LocationStateSchema = z
  .object({
    canDelete: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the location can be deleted using the Google My Business API.',
      })
      .exactOptional(),
    canHaveFoodMenus: z
      .boolean()
      .meta({
        description: 'Output only. Indicates if the listing is eligible for food menu.',
        readOnly: true,
      })
      .exactOptional(),
    canModifyServiceList: z
      .boolean()
      .meta({
        description: 'Output only. Indicates if the listing can modify a ServiceList.',
        readOnly: true,
      })
      .exactOptional(),
    canOperateHealthData: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the location can operate on Health data.',
        readOnly: true,
      })
      .exactOptional(),
    canOperateLodgingData: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the location can operate on Lodging data.',
        readOnly: true,
      })
      .exactOptional(),
    canUpdate: z
      .boolean()
      .meta({ description: 'Output only. Indicates whether the location can be updated.' })
      .exactOptional(),
    hasPendingEdits: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
      })
      .exactOptional(),
    hasPendingVerification: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the location has pending verification requests.',
      })
      .exactOptional(),
    isDisabled: z
      .boolean()
      .meta({ description: 'Output only. Indicates whether the location is disabled.' })
      .exactOptional(),
    isDisconnected: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
      })
      .exactOptional(),
    isDuplicate: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the location is a duplicate of another location.',
      })
      .exactOptional(),
    isGoogleUpdated: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the place ID associated with this location has updates.',
      })
      .exactOptional(),
    isLocalPostApiDisabled: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
      })
      .exactOptional(),
    isPendingReview: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the review of the location is pending.',
      })
      .exactOptional(),
    isPublished: z
      .boolean()
      .meta({ description: 'Output only. Indicates whether the location is published.' })
      .exactOptional(),
    isSuspended: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
      })
      .exactOptional(),
    isVerified: z
      .boolean()
      .meta({ description: 'Output only. Indicates whether the location is verified.' })
      .exactOptional(),
    needsReverification: z
      .boolean()
      .meta({ description: 'Output only. Indicates whether the location requires reverification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
  })

export type LocationState = z.infer<typeof LocationStateSchema>

export const DuplicateSchema = z
  .object({
    access: z
      .enum(['ACCESS_UNSPECIFIED', 'ACCESS_UNKNOWN', 'ALLOWED', 'INSUFFICIENT'])
      .meta({ description: 'Indicates whether the user has access to the location it duplicates.' })
      .exactOptional(),
    locationName: z
      .string()
      .meta({
        description:
          'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
      })
      .exactOptional(),
    placeId: z
      .string()
      .meta({ description: 'The place ID of the location that this duplicates.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the location that this location duplicates.' })

export type Duplicate = z.infer<typeof DuplicateSchema>

export const MetadataSchema = z
  .object({
    duplicate: DuplicateSchema.meta({
      description:
        'Information about the location that this location duplicates. Only present when `location_state.is_duplicate` is true. Deprecated: We are no longer supporting detailed information for duplicates.',
    }).exactOptional(),
    mapsUrl: z.string().meta({ description: 'A link to the location on Maps.' }).exactOptional(),
    newReviewUrl: z
      .string()
      .meta({
        description:
          'A link to the page on Google Search where a customer can leave a review for the location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional non-user-editable information about the location.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const TimePeriodSchema = z
  .object({
    closeDay: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Indicates the day of the week this period ends on.' })
      .exactOptional(),
    closeTime: z
      .string()
      .meta({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      })
      .exactOptional(),
    openDay: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Indicates the day of the week this period starts on.' })
      .exactOptional(),
    openTime: z
      .string()
      .meta({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  })

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const MoreHoursSchema = z
  .object({
    hoursTypeId: z
      .string()
      .meta({
        description:
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
      })
      .exactOptional(),
    periods: z
      .array(TimePeriodSchema)
      .meta({
        description:
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The time periods during which a location is open for certain types of business.',
  })

export type MoreHours = z.infer<typeof MoreHoursSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
  })

export type Date = z.infer<typeof DateSchema>

export const OpenInfoSchema = z
  .object({
    canReopen: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether this business is eligible for re-open.',
      })
      .exactOptional(),
    openingDate: DateSchema.meta({
      description:
        'The date on which the location first opened. If the exact day is not known, month and year only can be provided. The date must be in the past or be no more than one year in the future.',
    }).exactOptional(),
    status: z
      .enum(['OPEN_FOR_BUSINESS_UNSPECIFIED', 'OPEN', 'CLOSED_PERMANENTLY', 'CLOSED_TEMPORARILY'])
      .meta({
        description:
          'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to the opening state of the business.' })

export type OpenInfo = z.infer<typeof OpenInfoSchema>

export const LabelSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. Description of the price list, section, or item.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. Display name for the price list, section, or item.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Label to be used when displaying the price list, section, or item.' })

export type Label = z.infer<typeof LabelSchema>

export const MoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type Money = z.infer<typeof MoneySchema>

export const ItemSchema = z
  .object({
    itemId: z
      .string()
      .meta({
        description:
          'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
      })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({
        description:
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
    price: MoneySchema.meta({ description: 'Optional. Price of the item.' }).exactOptional(),
  })
  .meta({
    description:
      'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
  })

export type Item = z.infer<typeof ItemSchema>

export const SectionSchema = z
  .object({
    items: z
      .array(ItemSchema)
      .meta({ description: 'Items that are contained within this section of the price list.' })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({
        description:
          'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
    sectionId: z
      .string()
      .meta({
        description:
          'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
      })
      .exactOptional(),
    sectionType: z
      .enum(['SECTION_TYPE_UNSPECIFIED', 'FOOD', 'SERVICES'])
      .meta({
        description: 'Optional. Type of the current price list section. Default value is FOOD.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A section of the price list containing one or more items.' })

export type Section = z.infer<typeof SectionSchema>

export const PriceListSchema = z
  .object({
    labels: z
      .array(LabelSchema)
      .meta({ description: 'Required. Language-tagged labels for the price list.' })
      .exactOptional(),
    priceListId: z
      .string()
      .meta({
        description:
          'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
      })
      .exactOptional(),
    sections: z
      .array(SectionSchema)
      .meta({
        description:
          'Required. Sections for this price list. Each price list must contain at least one section.',
      })
      .exactOptional(),
    sourceUrl: z
      .string()
      .meta({
        description:
          'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
  })

export type PriceList = z.infer<typeof PriceListSchema>

export const ProfileSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Description of the location in your own voice, not editable by anyone else.',
      })
      .exactOptional(),
  })
  .meta({ description: "All information pertaining to the location's profile." })

export type Profile = z.infer<typeof ProfileSchema>

export const BusinessHoursSchema = z
  .object({
    periods: z
      .array(TimePeriodSchema)
      .meta({
        description:
          'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  })

export type BusinessHours = z.infer<typeof BusinessHoursSchema>

export const RelationshipDataSchema = z
  .object({
    parentChain: z
      .string()
      .meta({
        description:
          'The resource name of the Chain that this location is member of. How to find Chain ID',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information of all parent and children locations related to this one.' })

export type RelationshipData = z.infer<typeof RelationshipDataSchema>

export const PlaceInfoSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The localized name of the place. For example, `Scottsdale, AZ`.' })
      .exactOptional(),
    placeId: z
      .string()
      .meta({
        description:
          'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
      })
      .exactOptional(),
  })
  .meta({ description: "Defines an area that's represented by a place ID." })

export type PlaceInfo = z.infer<typeof PlaceInfoSchema>

export const PlacesSchema = z
  .object({
    placeInfos: z
      .array(PlaceInfoSchema)
      .meta({
        description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the union of areas represented by a set of places.' })

export type Places = z.infer<typeof PlacesSchema>

export const PointRadiusSchema = z
  .object({
    latlng: LatLngSchema.meta({
      description:
        'The latitude/longitude that specifies the center of an area defined by the radius.',
    }).exactOptional(),
    radiusKm: z
      .float32()
      .meta({ description: 'The distance in kilometers of the area around the point.' })
      .exactOptional(),
  })
  .meta({ description: 'A radius around a particular point (latitude/longitude).' })

export type PointRadius = z.infer<typeof PointRadiusSchema>

export const ServiceAreaBusinessSchema = z
  .object({
    businessType: z
      .enum([
        'BUSINESS_TYPE_UNSPECIFIED',
        'CUSTOMER_LOCATION_ONLY',
        'CUSTOMER_AND_BUSINESS_LOCATION',
      ])
      .meta({ description: 'Indicates the type of the service area business.' })
      .exactOptional(),
    places: PlacesSchema.meta({
      description: 'The area that this business serves defined through a set of places.',
    }).exactOptional(),
    radius: PointRadiusSchema.meta({
      description: 'Output only. The area that this business serves centered around a point.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  })

export type ServiceAreaBusiness = z.infer<typeof ServiceAreaBusinessSchema>

export const SpecialHourPeriodSchema = z
  .object({
    closeTime: z
      .string()
      .meta({
        description:
          'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      })
      .exactOptional(),
    endDate: DateSchema.meta({
      description:
        'The calendar date this special hour period ends on. If `end_date` field is not set, default to the date specified in `start_date`. If set, this field must be equal to or at most 1 day after `start_date`.',
    }).exactOptional(),
    isClosed: z
      .boolean()
      .meta({
        description:
          'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
      })
      .exactOptional(),
    openTime: z
      .string()
      .meta({
        description:
          'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      })
      .exactOptional(),
    startDate: DateSchema.meta({
      description: 'The calendar date this special hour period starts on.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  })

export type SpecialHourPeriod = z.infer<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = z
  .object({
    specialHourPeriods: z
      .array(SpecialHourPeriodSchema)
      .meta({ description: "A list of exceptions to the business's regular hours." })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  })

export type SpecialHours = z.infer<typeof SpecialHoursSchema>

export const LocationSchema = z
  .object({
    adWordsLocationExtensions: AdWordsLocationExtensionsSchema.meta({
      description: 'Additional information that is surfaced in AdWords.',
    }).exactOptional(),
    additionalCategories: z
      .array(CategorySchema)
      .meta({
        description:
          "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
      })
      .exactOptional(),
    additionalPhones: z
      .array(z.string())
      .meta({
        description:
          'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      })
      .exactOptional(),
    address: PostalAddressSchema.meta({
      description:
        'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
    }).exactOptional(),
    attributes: z
      .array(AttributeSchema)
      .meta({ description: 'Attributes for this location.' })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description:
          'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description: 'The language of the location. Set during creation and not updateable.',
      })
      .exactOptional(),
    latlng: LatLngSchema.meta({
      description:
        'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
    }).exactOptional(),
    locationKey: LocationKeySchema.meta({
      description:
        'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
    }).exactOptional(),
    locationName: z
      .string()
      .meta({
        description:
          'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      })
      .exactOptional(),
    locationState: LocationStateSchema.meta({
      description:
        'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
    }).exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Output Only. Additional non-user-editable information.',
    }).exactOptional(),
    moreHours: z
      .array(MoreHoursSchema)
      .meta({
        description: "More hours for a business's different departments or specific customers.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
      })
      .exactOptional(),
    openInfo: OpenInfoSchema.meta({
      description: 'A flag that indicates whether the location is currently open for business.',
    }).exactOptional(),
    priceLists: z
      .array(PriceListSchema)
      .meta({ description: 'Price list information for this location.' })
      .exactOptional(),
    primaryCategory: CategorySchema.meta({
      description: 'Category that best describes the core business this location engages in.',
    }).exactOptional(),
    primaryPhone: z
      .string()
      .meta({
        description:
          'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      })
      .exactOptional(),
    profile: ProfileSchema.meta({
      description:
        'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
    }).exactOptional(),
    regularHours: BusinessHoursSchema.meta({
      description: 'Operating hours for the business.',
    }).exactOptional(),
    relationshipData: RelationshipDataSchema.meta({
      description: 'All locations and chain related to this one.',
    }).exactOptional(),
    serviceArea: ServiceAreaBusinessSchema.meta({
      description:
        "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
    }).exactOptional(),
    specialHours: SpecialHoursSchema.meta({
      description:
        'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
    }).exactOptional(),
    storeCode: z
      .string()
      .meta({
        description:
          'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
      })
      .exactOptional(),
    websiteUrl: z
      .string()
      .meta({
        description:
          'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  })

export type Location = z.infer<typeof LocationSchema>

export const BatchGetLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({ description: 'A collection of locations.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Locations.BatchGetLocations.' })

export type BatchGetLocationsResponse = z.infer<typeof BatchGetLocationsResponseSchema>

export const BatchGetReviewsRequestSchema = z
  .object({
    ignoreRatingOnlyReviews: z
      .boolean()
      .meta({ description: 'Whether to ignore rating-only reviews.' })
      .exactOptional(),
    locationNames: z
      .array(z.string())
      .meta({
        description: 'A collection of locations to fetch reviews for, specified by their names.',
      })
      .exactOptional(),
    orderBy: z
      .string()
      .meta({
        description:
          'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({ description: 'How many reviews to fetch per page. The default value is 200.' })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'If specified, it fetches the next page of reviews.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Reviews.BatchGetReviews.' })

export type BatchGetReviewsRequest = z.infer<typeof BatchGetReviewsRequestSchema>

export const ReviewReplySchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The timestamp for when the reply was last modified.' })
      .exactOptional(),
  })
  .meta({ description: "Represents the location owner/manager's reply to a review." })

export type ReviewReply = z.infer<typeof ReviewReplySchema>

export const ReviewerSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
      })
      .exactOptional(),
    isAnonymous: z
      .boolean()
      .meta({ description: 'Indicates whether the reviewer has opted to remain anonymous.' })
      .exactOptional(),
    profilePhotoUrl: z
      .string()
      .meta({
        description:
          'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the author of the review.' })

export type Reviewer = z.infer<typeof ReviewerSchema>

export const ReviewSchema = z
  .object({
    comment: z
      .string()
      .meta({ description: 'The body of the review as plain text with markups.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The timestamp for when the review was written.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
      })
      .exactOptional(),
    reviewId: z.string().meta({ description: 'The encrypted unique identifier.' }).exactOptional(),
    reviewReply: ReviewReplySchema.meta({
      description: "The owner/manager of this location's reply to this review.",
    }).exactOptional(),
    reviewer: ReviewerSchema.meta({ description: 'The author of the review.' }).exactOptional(),
    starRating: z
      .enum(['STAR_RATING_UNSPECIFIED', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'])
      .meta({ description: 'The star rating of the review.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The timestamp for when the review was last modified.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. Represents a review for a location.' })

export type Review = z.infer<typeof ReviewSchema>

export const LocationReviewSchema = z
  .object({
    name: z.string().meta({ description: 'Location resource name.' }).exactOptional(),
    review: ReviewSchema.meta({ description: 'A review for the location.' }).exactOptional(),
  })
  .meta({ description: 'Represents a review with location information.' })

export type LocationReview = z.infer<typeof LocationReviewSchema>

export const BatchGetReviewsResponseSchema = z
  .object({
    locationReviews: z
      .array(LocationReviewSchema)
      .meta({ description: 'Reviews with location information.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Reviews.BatchGetReviews.' })

export type BatchGetReviewsResponse = z.infer<typeof BatchGetReviewsResponseSchema>

export const BusinessSchema = z
  .object({
    businessCenter: z
      .boolean()
      .meta({
        description:
          'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
      })
      .exactOptional(),
    businessCenterException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Business center exception.' })
      .exactOptional(),
    meetingRooms: z
      .boolean()
      .meta({
        description:
          'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
      })
      .exactOptional(),
    meetingRoomsCount: z
      .int32()
      .meta({ description: 'Meeting rooms count. The number of meeting rooms at the property.' })
      .exactOptional(),
    meetingRoomsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Meeting rooms count exception.' })
      .exactOptional(),
    meetingRoomsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Meeting rooms exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Features of the property of specific interest to the business traveler.' })

export type Business = z.infer<typeof BusinessSchema>

export const CallToActionSchema = z
  .object({
    actionType: z
      .enum([
        'ACTION_TYPE_UNSPECIFIED',
        'BOOK',
        'ORDER',
        'SHOP',
        'LEARN_MORE',
        'SIGN_UP',
        'GET_OFFER',
        'CALL',
      ])
      .meta({ description: 'The type of action that will be performed.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An action that is performed when the user clicks through the post' })

export type CallToAction = z.infer<typeof CallToActionSchema>

export const CaloriesFactSchema = z
  .object({
    lowerAmount: z
      .int32()
      .meta({ description: 'Required. Lower amount of calories' })
      .exactOptional(),
    unit: z
      .enum(['ENERGY_UNIT_UNSPECIFIED', 'CALORIE', 'JOULE'])
      .meta({ description: 'Required. Unit of the given calories information.' })
      .exactOptional(),
    upperAmount: z
      .int32()
      .meta({ description: 'Optional. Upper amount of calories' })
      .exactOptional(),
  })
  .meta({
    description:
      'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  })

export type CaloriesFact = z.infer<typeof CaloriesFactSchema>

export const ChainNameSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name for this chain.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'The BCP 47 code of language of the name.' })
      .exactOptional(),
  })
  .meta({ description: 'Name to be used when displaying the chain.' })

export type ChainName = z.infer<typeof ChainNameSchema>

export const ChainUrlSchema = z
  .object({ url: z.string().meta({ description: 'The url for this chain.' }).exactOptional() })
  .meta({ description: 'Url to be used when displaying the chain.' })

export type ChainUrl = z.infer<typeof ChainUrlSchema>

export const ChainSchema = z
  .object({
    chainNames: z
      .array(ChainNameSchema)
      .meta({ description: 'Names of the chain.' })
      .exactOptional(),
    locationCount: z
      .int32()
      .meta({ description: 'Number of locations that are part of this chain.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The chain's resource name, in the format `chains/{chain_place_id}`." })
      .exactOptional(),
    websites: z
      .array(ChainUrlSchema)
      .meta({ description: 'Websites of the chain.' })
      .exactOptional(),
  })
  .meta({
    description: "A chain is a brand that your business's locations can be affiliated with.",
  })

export type Chain = z.infer<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = z
  .object({})
  .meta({ description: 'Request message for Locations.ClearLocationAssociationRequest.' })

export type ClearLocationAssociationRequest = z.infer<typeof ClearLocationAssociationRequestSchema>

export const CompleteVerificationRequestSchema = z
  .object({
    pin: z
      .string()
      .meta({ description: 'PIN code received by the merchant to complete the verification.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationRequest = z.infer<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The timestamp when the verification is requested.' })
      .exactOptional(),
    method: z
      .enum(['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'])
      .meta({ description: 'The method of the verification.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name of the verification.' }).exactOptional(),
    state: z
      .enum(['VERIFICATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETED', 'FAILED'])
      .meta({ description: 'The state of the verification.' })
      .exactOptional(),
  })
  .meta({ description: 'A verification represents a verification attempt on a location.' })

export type Verification = z.infer<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = z
  .object({
    verification: VerificationSchema.meta({
      description: 'The completed verification.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.CompleteVerificationAction.' })

export type CompleteVerificationResponse = z.infer<typeof CompleteVerificationResponseSchema>

export const ConnectivitySchema = z
  .object({
    freeWifi: z
      .boolean()
      .meta({ description: 'Free wifi. The hotel offers guests wifi for free.' })
      .exactOptional(),
    freeWifiException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free wifi exception.' })
      .exactOptional(),
    publicAreaWifiAvailable: z
      .boolean()
      .meta({
        description:
          'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
      })
      .exactOptional(),
    publicAreaWifiAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Public area wifi available exception.' })
      .exactOptional(),
    publicInternetTerminal: z
      .boolean()
      .meta({
        description:
          'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
      })
      .exactOptional(),
    publicInternetTerminalException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Public internet terminal exception.' })
      .exactOptional(),
    wifiAvailable: z
      .boolean()
      .meta({
        description:
          'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
      })
      .exactOptional(),
    wifiAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Wifi available exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The ways in which the property provides guests with the ability to access the internet.',
  })

export type Connectivity = z.infer<typeof ConnectivitySchema>

export const DeclineInvitationRequestSchema = z
  .object({})
  .meta({ description: 'Request message for AccessControl.DeclineInvitation.' })

export type DeclineInvitationRequest = z.infer<typeof DeclineInvitationRequestSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const TimeDimensionSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({
        description:
          'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
      })
      .exactOptional(),
    timeOfDay: TimeOfDaySchema.meta({
      description:
        'The hour of the day (0 to 23) this value corresponds to. Set for BREAKDOWN_HOUR_OF_DAY option.',
    }).exactOptional(),
    timeRange: TimeRangeSchema.meta({
      description:
        'The range of time this value covers. Set for AGGREGATED_TOTAL and AGGREGATED_DAILY options.',
    }).exactOptional(),
  })
  .meta({ description: 'The dimension for which data is divided over.' })

export type TimeDimension = z.infer<typeof TimeDimensionSchema>

export const DimensionalMetricValueSchema = z
  .object({
    metricOption: z
      .enum([
        'METRIC_OPTION_UNSPECIFIED',
        'AGGREGATED_TOTAL',
        'AGGREGATED_DAILY',
        'BREAKDOWN_DAY_OF_WEEK',
        'BREAKDOWN_HOUR_OF_DAY',
      ])
      .meta({ description: 'The option that requested this dimensional value.' })
      .exactOptional(),
    timeDimension: TimeDimensionSchema.meta({
      description: 'The dimension for the value.',
    }).exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value. If no value is set, then the requested data is missing.' })
      .exactOptional(),
  })
  .meta({ description: 'A value for a single metric with a given time dimension.' })

export type DimensionalMetricValue = z.infer<typeof DimensionalMetricValueSchema>

export const DimensionsSchema = z
  .object({
    heightPixels: z
      .int32()
      .meta({ description: 'Height of the media item, in pixels.' })
      .exactOptional(),
    widthPixels: z
      .int32()
      .meta({ description: 'Width of the media item, in pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'Dimensions of the media item.' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const DrivingDirectionMetricsRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
      })
      .exactOptional(),
    numDays: z
      .enum(['SEVEN', 'THIRTY', 'NINETY'])
      .meta({
        description:
          'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for driving direction insights.' })

export type DrivingDirectionMetricsRequest = z.infer<typeof DrivingDirectionMetricsRequestSchema>

export const EmailInputSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({
        description:
          'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input for EMAIL verification.' })

export type EmailInput = z.infer<typeof EmailInputSchema>

export const EmailVerificationDataSchema = z
  .object({
    domainName: z
      .string()
      .meta({ description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com' })
      .exactOptional(),
    isUserNameEditable: z
      .boolean()
      .meta({ description: 'Whether client is allowed to provide a different user name.' })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' })
      .exactOptional(),
  })
  .meta({ description: 'Display data for verifications through email.' })

export type EmailVerificationData = z.infer<typeof EmailVerificationDataSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnhancedCleaningSchema = z
  .object({
    commercialGradeDisinfectantCleaning: z
      .boolean()
      .meta({ description: 'Commercial-grade disinfectant used to clean the property.' })
      .exactOptional(),
    commercialGradeDisinfectantCleaningException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Commercial grade disinfectant cleaning exception.' })
      .exactOptional(),
    commonAreasEnhancedCleaning: z
      .boolean()
      .meta({ description: 'Enhanced cleaning of common areas.' })
      .exactOptional(),
    commonAreasEnhancedCleaningException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Common areas enhanced cleaning exception.' })
      .exactOptional(),
    employeesTrainedCleaningProcedures: z
      .boolean()
      .meta({ description: 'Employees trained in COVID-19 cleaning procedures.' })
      .exactOptional(),
    employeesTrainedCleaningProceduresException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Employees trained cleaning procedures exception.' })
      .exactOptional(),
    employeesTrainedThoroughHandWashing: z
      .boolean()
      .meta({ description: 'Employees trained in thorough hand-washing.' })
      .exactOptional(),
    employeesTrainedThoroughHandWashingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Employees trained thorough hand washing exception.' })
      .exactOptional(),
    employeesWearProtectiveEquipment: z
      .boolean()
      .meta({ description: 'Employees wear masks, face shields, and/or gloves.' })
      .exactOptional(),
    employeesWearProtectiveEquipmentException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Employees wear protective equipment exception.' })
      .exactOptional(),
    guestRoomsEnhancedCleaning: z
      .boolean()
      .meta({ description: 'Enhanced cleaning of guest rooms.' })
      .exactOptional(),
    guestRoomsEnhancedCleaningException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Guest rooms enhanced cleaning exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.' })

export type EnhancedCleaning = z.infer<typeof EnhancedCleaningSchema>

export const FamiliesSchema = z
  .object({
    babysitting: z
      .boolean()
      .meta({
        description:
          'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
      })
      .exactOptional(),
    babysittingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Babysitting exception.' })
      .exactOptional(),
    kidsActivities: z
      .boolean()
      .meta({
        description:
          'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
      })
      .exactOptional(),
    kidsActivitiesException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Kids activities exception.' })
      .exactOptional(),
    kidsClub: z
      .boolean()
      .meta({
        description:
          'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
      })
      .exactOptional(),
    kidsClubException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Kids club exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Services and amenities for families and young guests.' })

export type Families = z.infer<typeof FamiliesSchema>

export const ServiceBusinessContextSchema = z
  .object({
    address: PostalAddressSchema.meta({
      description:
        'The verification address of the location. It is used to either enable more verification options or send a postcard.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional data for service business verification.' })

export type ServiceBusinessContext = z.infer<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = z
  .object({
    context: ServiceBusinessContextSchema.meta({
      description:
        'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsRequest = z.infer<typeof FetchVerificationOptionsRequestSchema>

export const PhoneVerificationDataSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({ description: 'Phone number that the PIN will be sent to.' })
      .exactOptional(),
  })
  .meta({ description: 'Display Data for verifications through phone, e.g. phone call, sms.' })

export type PhoneVerificationData = z.infer<typeof PhoneVerificationDataSchema>

export const VerificationOptionSchema = z
  .object({
    addressData: AddressVerificationDataSchema.meta({
      description: 'Set only if the method is MAIL.',
    }).exactOptional(),
    emailData: EmailVerificationDataSchema.meta({
      description: 'Set only if the method is EMAIL.',
    }).exactOptional(),
    phoneData: PhoneVerificationDataSchema.meta({
      description: 'Set only if the method is PHONE_CALL or SMS.',
    }).exactOptional(),
    verificationMethod: z
      .enum(['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'])
      .meta({ description: 'Method to verify the location.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  })

export type VerificationOption = z.infer<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = z
  .object({
    options: z
      .array(VerificationOptionSchema)
      .meta({ description: 'The available verification options.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.FetchVerificationOptions.' })

export type FetchVerificationOptionsResponse = z.infer<
  typeof FetchVerificationOptionsResponseSchema
>

export const FindMatchingLocationsRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: 'The preferred language for the matching location (in BCP-47 format).' })
      .exactOptional(),
    maxCacheDuration: z
      .string()
      .meta({ description: 'Deprecated. This field is ignored for all requests.' })
      .exactOptional(),
    numResults: z
      .int32()
      .meta({
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Locations.FindMatchingLocations.' })

export type FindMatchingLocationsRequest = z.infer<typeof FindMatchingLocationsRequestSchema>

export const MatchedLocationSchema = z
  .object({
    isExactMatch: z.boolean().meta({ description: 'Is this an exact match?' }).exactOptional(),
    location: LocationSchema.meta({
      description:
        'The sparsely populated location that is a potential match. Unpopulated fields include, but may not be limited to: name (the matched location cannot be retrieved via `GetLocation` nor `BatchGetLocations`); `store_code`; `service_area` coverage area details; `labels`; `ad_words_location_extensions`; `photos`',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a possible match to a location.' })

export type MatchedLocation = z.infer<typeof MatchedLocationSchema>

export const FindMatchingLocationsResponseSchema = z
  .object({
    matchTime: z
      .string()
      .meta({ description: 'When the matching algorithm was last executed for this location.' })
      .exactOptional(),
    matchedLocations: z
      .array(MatchedLocationSchema)
      .meta({
        description:
          'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Locations.FindMatchingLocations.' })

export type FindMatchingLocationsResponse = z.infer<typeof FindMatchingLocationsResponseSchema>

export const FollowersMetadataSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Total number of followers for the location.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
      })
      .exactOptional(),
  })
  .meta({ description: 'Follower metadata for a location.' })

export type FollowersMetadata = z.infer<typeof FollowersMetadataSchema>

export const FoodAndDrinkSchema = z
  .object({
    bar: z
      .boolean()
      .meta({
        description:
          "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
      })
      .exactOptional(),
    barException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bar exception.' })
      .exactOptional(),
    breakfastAvailable: z
      .boolean()
      .meta({
        description:
          'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
      })
      .exactOptional(),
    breakfastAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Breakfast available exception.' })
      .exactOptional(),
    breakfastBuffet: z
      .boolean()
      .meta({
        description:
          'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      })
      .exactOptional(),
    breakfastBuffetException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Breakfast buffet exception.' })
      .exactOptional(),
    buffet: z
      .boolean()
      .meta({
        description:
          'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
      })
      .exactOptional(),
    buffetException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Buffet exception.' })
      .exactOptional(),
    dinnerBuffet: z
      .boolean()
      .meta({
        description:
          'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      })
      .exactOptional(),
    dinnerBuffetException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dinner buffet exception.' })
      .exactOptional(),
    freeBreakfast: z
      .boolean()
      .meta({
        description:
          'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
      })
      .exactOptional(),
    freeBreakfastException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free breakfast exception.' })
      .exactOptional(),
    restaurant: z
      .boolean()
      .meta({
        description:
          'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
      })
      .exactOptional(),
    restaurantException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Restaurant exception.' })
      .exactOptional(),
    restaurantsCount: z
      .int32()
      .meta({ description: 'Restaurants count. The number of restaurants at the hotel.' })
      .exactOptional(),
    restaurantsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Restaurants count exception.' })
      .exactOptional(),
    roomService: z
      .boolean()
      .meta({
        description:
          "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
      })
      .exactOptional(),
    roomServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Room service exception.' })
      .exactOptional(),
    tableService: z
      .boolean()
      .meta({
        description:
          "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
      })
      .exactOptional(),
    tableServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Table service exception.' })
      .exactOptional(),
    twentyFourHourRoomService: z
      .boolean()
      .meta({ description: '24hr room service. Room service is available 24 hours a day.' })
      .exactOptional(),
    twentyFourHourRoomServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: '24hr room service exception.' })
      .exactOptional(),
    vendingMachine: z
      .boolean()
      .meta({
        description:
          'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
      })
      .exactOptional(),
    vendingMachineException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Vending machine exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Meals, snacks, and beverages available at the property.' })

export type FoodAndDrink = z.infer<typeof FoodAndDrinkSchema>

export const MenuLabelSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. Supplementary information of the component.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. Display name of the component.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Label to be used when displaying the menu and its various sub-components.',
  })

export type MenuLabel = z.infer<typeof MenuLabelSchema>

export const IngredientSchema = z
  .object({
    labels: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This message denotes an ingredient information of a food dish.' })

export type Ingredient = z.infer<typeof IngredientSchema>

export const NutritionFactSchema = z
  .object({
    lowerAmount: z
      .number()
      .meta({ description: 'Required. Lower amount of nutrition' })
      .exactOptional(),
    unit: z
      .enum(['MASS_UNIT_UNSPECIFIED', 'GRAM', 'MILLIGRAM'])
      .meta({ description: 'Required. Unit of the given nutrition information.' })
      .exactOptional(),
    upperAmount: z
      .number()
      .meta({ description: 'Optional. Upper amount of nutrition' })
      .exactOptional(),
  })
  .meta({
    description:
      'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  })

export type NutritionFact = z.infer<typeof NutritionFactSchema>

export const NutritionFactsSchema = z
  .object({
    calories: CaloriesFactSchema.meta({
      description: 'Optional. Calories of the dish.',
    }).exactOptional(),
    cholesterol: NutritionFactSchema.meta({
      description: 'Optional. Cholesterol information for a given food dish.',
    }).exactOptional(),
    protein: NutritionFactSchema.meta({
      description: 'Optional. Protein information for a given food dish.',
    }).exactOptional(),
    sodium: NutritionFactSchema.meta({
      description: 'Optional. Sodium information for a given food dish.',
    }).exactOptional(),
    totalCarbohydrate: NutritionFactSchema.meta({
      description: 'Optional. Carbohydrate information for a given food dish.',
    }).exactOptional(),
    totalFat: NutritionFactSchema.meta({
      description: 'Optional. Fat information for a given food dish.',
    }).exactOptional(),
  })
  .meta({ description: 'This message represents nutrition facts for a food dish.' })

export type NutritionFacts = z.infer<typeof NutritionFactsSchema>

export const PortionSizeSchema = z
  .object({
    quantity: z.int32().meta({ description: 'Required. Number of the portion.' }).exactOptional(),
    unit: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. The repeated name_info field is for the unit in multiple languages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Serving portion size of a food dish.' })

export type PortionSize = z.infer<typeof PortionSizeSchema>

export const FoodMenuItemAttributesSchema = z
  .object({
    allergen: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
      })
      .exactOptional(),
    dietaryRestriction: z
      .array(
        z.enum([
          'DIETARY_RESTRICTION_UNSPECIFIED',
          'HALAL',
          'KOSHER',
          'ORGANIC',
          'VEGAN',
          'VEGETARIAN',
        ]),
      )
      .meta({
        description:
          'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
      })
      .exactOptional(),
    ingredients: z
      .array(IngredientSchema)
      .meta({ description: 'Optional. Ingredients of the food dish option.' })
      .exactOptional(),
    mediaKeys: z
      .array(z.string())
      .meta({
        description:
          'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
      })
      .exactOptional(),
    nutritionFacts: NutritionFactsSchema.meta({
      description:
        'Optional. Nutrition facts of the food dish option. It is highly recommended to provide this field.',
    }).exactOptional(),
    portionSize: PortionSizeSchema.meta({
      description:
        'Optional. Size of the order, represented in units of items. (e.g. 4 "skewers", 6 "pieces")',
    }).exactOptional(),
    preparationMethods: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Optional. Methods on how the food dish option is prepared.' })
      .exactOptional(),
    price: MoneySchema.meta({ description: 'Required. Price of the food dish.' }).exactOptional(),
    servesNumPeople: z
      .int32()
      .meta({ description: 'Optional. Number of people can be served by this food dish option.' })
      .exactOptional(),
    spiciness: z
      .enum(['SPICINESS_UNSPECIFIED', 'MILD', 'MEDIUM', 'HOT'])
      .meta({ description: 'Optional. Spiciness level of the food dish.' })
      .exactOptional(),
  })
  .meta({ description: 'Attributes of a food item/dish.' })

export type FoodMenuItemAttributes = z.infer<typeof FoodMenuItemAttributesSchema>

export const FoodMenuItemOptionSchema = z
  .object({
    attributes: FoodMenuItemAttributesSchema.meta({
      description:
        'Required. Detailed attributes of the item option. Individual unspecified attributes will be inherited from the item-level attibutes as the base.',
    }).exactOptional(),
    labels: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Option of an Item. It requires an explicit user selection.' })

export type FoodMenuItemOption = z.infer<typeof FoodMenuItemOptionSchema>

export const FoodMenuItemSchema = z
  .object({
    attributes: FoodMenuItemAttributesSchema.meta({
      description:
        'Required. Detailed attributes of the item. When item options are specified, this is considered as the base attributes and populate to each options.',
    }).exactOptional(),
    labels: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
    options: z
      .array(FoodMenuItemOptionSchema)
      .meta({
        description:
          'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
  })

export type FoodMenuItem = z.infer<typeof FoodMenuItemSchema>

export const FoodMenuSectionSchema = z
  .object({
    items: z
      .array(FoodMenuItemSchema)
      .meta({
        description: 'Required. Items of the section. Each Section must have at least an item.',
      })
      .exactOptional(),
    labels: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Section of a menu. It can contain multiple items/dishes.' })

export type FoodMenuSection = z.infer<typeof FoodMenuSectionSchema>

export const FoodMenuSchema = z
  .object({
    cuisines: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
      })
      .exactOptional(),
    labels: z
      .array(MenuLabelSchema)
      .meta({
        description:
          'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      })
      .exactOptional(),
    sections: z
      .array(FoodMenuSectionSchema)
      .meta({ description: 'Required. Sections of the menu.' })
      .exactOptional(),
    sourceUrl: z
      .string()
      .meta({ description: 'Optional. Source URL of menu if there is a webpage to go to.' })
      .exactOptional(),
  })
  .meta({ description: 'Menu of a business that serves food dishes.' })

export type FoodMenu = z.infer<typeof FoodMenuSchema>

export const FoodMenusSchema = z
  .object({
    menus: z
      .array(FoodMenuSchema)
      .meta({ description: 'Optional. A collection of food menus.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Menus of a business that serve food dishes.' })

export type FoodMenus = z.infer<typeof FoodMenusSchema>

export const FreeFormServiceItemSchema = z
  .object({
    categoryId: z
      .string()
      .meta({
        description:
          'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
      })
      .exactOptional(),
    label: LabelSchema.meta({
      description:
        'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. This field should only be set if the input is a custom service item. Standardized service types should be updated via service_type_id.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  })

export type FreeFormServiceItem = z.infer<typeof FreeFormServiceItemSchema>

export const GenerateAccountNumberRequestSchema = z
  .object({})
  .meta({ description: 'Request message for Accounts.GenerateAccountNumber.' })

export type GenerateAccountNumberRequest = z.infer<typeof GenerateAccountNumberRequestSchema>

export const LivingAreaAccessibilitySchema = z
  .object({
    adaCompliantUnit: z
      .boolean()
      .meta({
        description:
          'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      })
      .exactOptional(),
    adaCompliantUnitException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'ADA compliant unit exception.' })
      .exactOptional(),
    hearingAccessibleDoorbell: z
      .boolean()
      .meta({
        description:
          'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
      })
      .exactOptional(),
    hearingAccessibleDoorbellException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hearing-accessible doorbell exception.' })
      .exactOptional(),
    hearingAccessibleFireAlarm: z
      .boolean()
      .meta({
        description:
          'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
      })
      .exactOptional(),
    hearingAccessibleFireAlarmException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hearing-accessible fire alarm exception.' })
      .exactOptional(),
    hearingAccessibleUnit: z
      .boolean()
      .meta({
        description:
          'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
      })
      .exactOptional(),
    hearingAccessibleUnitException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hearing-accessible unit exception.' })
      .exactOptional(),
    mobilityAccessibleBathtub: z
      .boolean()
      .meta({
        description:
          'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
      })
      .exactOptional(),
    mobilityAccessibleBathtubException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility-accessible bathtub exception.' })
      .exactOptional(),
    mobilityAccessibleShower: z
      .boolean()
      .meta({
        description:
          'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
      })
      .exactOptional(),
    mobilityAccessibleShowerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility-accessible shower exception.' })
      .exactOptional(),
    mobilityAccessibleToilet: z
      .boolean()
      .meta({
        description:
          'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
      })
      .exactOptional(),
    mobilityAccessibleToiletException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility-accessible toilet exception.' })
      .exactOptional(),
    mobilityAccessibleUnit: z
      .boolean()
      .meta({
        description:
          'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      })
      .exactOptional(),
    mobilityAccessibleUnitException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobility-accessible unit exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Accessibility features of the living area.' })

export type LivingAreaAccessibility = z.infer<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = z
  .object({
    coffeeMaker: z
      .boolean()
      .meta({
        description:
          'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
      })
      .exactOptional(),
    coffeeMakerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Coffee maker exception.' })
      .exactOptional(),
    cookware: z
      .boolean()
      .meta({
        description:
          'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
      })
      .exactOptional(),
    cookwareException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cookware exception.' })
      .exactOptional(),
    dishwasher: z
      .boolean()
      .meta({
        description:
          'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
      })
      .exactOptional(),
    dishwasherException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dishwasher exception.' })
      .exactOptional(),
    indoorGrill: z
      .boolean()
      .meta({
        description:
          'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
      })
      .exactOptional(),
    indoorGrillException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Indoor grill exception.' })
      .exactOptional(),
    kettle: z
      .boolean()
      .meta({
        description:
          'Kettle. A covered container with a handle and a spout used for boiling water.',
      })
      .exactOptional(),
    kettleException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Kettle exception.' })
      .exactOptional(),
    kitchenAvailable: z
      .boolean()
      .meta({
        description:
          'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
      })
      .exactOptional(),
    kitchenAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Kitchen available exception.' })
      .exactOptional(),
    microwave: z
      .boolean()
      .meta({
        description:
          'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
      })
      .exactOptional(),
    microwaveException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Microwave exception.' })
      .exactOptional(),
    minibar: z
      .boolean()
      .meta({
        description:
          'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
      })
      .exactOptional(),
    minibarException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Minibar exception.' })
      .exactOptional(),
    outdoorGrill: z
      .boolean()
      .meta({
        description:
          'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
      })
      .exactOptional(),
    outdoorGrillException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Outdoor grill exception.' })
      .exactOptional(),
    oven: z
      .boolean()
      .meta({
        description:
          'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
      })
      .exactOptional(),
    ovenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Oven exception.' })
      .exactOptional(),
    refrigerator: z
      .boolean()
      .meta({
        description:
          'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
      })
      .exactOptional(),
    refrigeratorException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Refrigerator exception.' })
      .exactOptional(),
    sink: z
      .boolean()
      .meta({
        description:
          'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
      })
      .exactOptional(),
    sinkException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Sink exception.' })
      .exactOptional(),
    snackbar: z
      .boolean()
      .meta({
        description:
          'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
      })
      .exactOptional(),
    snackbarException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Snackbar exception.' })
      .exactOptional(),
    stove: z
      .boolean()
      .meta({
        description:
          'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
      })
      .exactOptional(),
    stoveException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Stove exception.' })
      .exactOptional(),
    teaStation: z
      .boolean()
      .meta({
        description:
          'Tea station. A small area with the supplies needed to heat water and make tea.',
      })
      .exactOptional(),
    teaStationException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Tea station exception.' })
      .exactOptional(),
    toaster: z
      .boolean()
      .meta({
        description:
          'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
      })
      .exactOptional(),
    toasterException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Toaster exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about eating features in the living area.' })

export type LivingAreaEating = z.infer<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = z
  .object({
    airConditioning: z
      .boolean()
      .meta({
        description:
          'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
      })
      .exactOptional(),
    airConditioningException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Air conditioning exception.' })
      .exactOptional(),
    bathtub: z
      .boolean()
      .meta({
        description:
          'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
      })
      .exactOptional(),
    bathtubException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bathtub exception.' })
      .exactOptional(),
    bidet: z
      .boolean()
      .meta({
        description:
          'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
      })
      .exactOptional(),
    bidetException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bidet exception.' })
      .exactOptional(),
    dryer: z
      .boolean()
      .meta({ description: 'Dryer. An electrical machine designed to dry clothing.' })
      .exactOptional(),
    dryerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dryer exception.' })
      .exactOptional(),
    electronicRoomKey: z
      .boolean()
      .meta({
        description:
          'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
      })
      .exactOptional(),
    electronicRoomKeyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Electronic room key exception.' })
      .exactOptional(),
    fireplace: z
      .boolean()
      .meta({
        description:
          'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
      })
      .exactOptional(),
    fireplaceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Fireplace exception.' })
      .exactOptional(),
    hairdryer: z
      .boolean()
      .meta({
        description:
          "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
      })
      .exactOptional(),
    hairdryerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hairdryer exception.' })
      .exactOptional(),
    heating: z
      .boolean()
      .meta({
        description:
          'Heating. An electrical machine used to warm the temperature of the guestroom.',
      })
      .exactOptional(),
    heatingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Heating exception.' })
      .exactOptional(),
    inunitSafe: z
      .boolean()
      .meta({
        description:
          'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
      })
      .exactOptional(),
    inunitSafeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'In-unit safe exception.' })
      .exactOptional(),
    inunitWifiAvailable: z
      .boolean()
      .meta({
        description:
          'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
      })
      .exactOptional(),
    inunitWifiAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'In-unit Wifi available exception.' })
      .exactOptional(),
    ironingEquipment: z
      .boolean()
      .meta({
        description:
          'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
      })
      .exactOptional(),
    ironingEquipmentException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Ironing equipment exception.' })
      .exactOptional(),
    payPerViewMovies: z
      .boolean()
      .meta({
        description:
          'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
      })
      .exactOptional(),
    payPerViewMoviesException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pay per view movies exception.' })
      .exactOptional(),
    privateBathroom: z
      .boolean()
      .meta({
        description:
          'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
      })
      .exactOptional(),
    privateBathroomException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Private bathroom exception.' })
      .exactOptional(),
    shower: z
      .boolean()
      .meta({
        description:
          "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
      })
      .exactOptional(),
    showerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Shower exception.' })
      .exactOptional(),
    toilet: z
      .boolean()
      .meta({
        description:
          'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
      })
      .exactOptional(),
    toiletException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Toilet exception.' })
      .exactOptional(),
    tv: z
      .boolean()
      .meta({ description: 'TV. A television is available in the guestroom.' })
      .exactOptional(),
    tvCasting: z
      .boolean()
      .meta({
        description:
          "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
      })
      .exactOptional(),
    tvCastingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'TV exception.' })
      .exactOptional(),
    tvException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'TV exception.' })
      .exactOptional(),
    tvStreaming: z
      .boolean()
      .meta({
        description:
          'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
      })
      .exactOptional(),
    tvStreamingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'TV streaming exception.' })
      .exactOptional(),
    universalPowerAdapters: z
      .boolean()
      .meta({
        description:
          'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
      })
      .exactOptional(),
    universalPowerAdaptersException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Universal power adapters exception.' })
      .exactOptional(),
    washer: z
      .boolean()
      .meta({
        description:
          'Washer. An electrical machine connected to a running water source designed to launder clothing.',
      })
      .exactOptional(),
    washerException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Washer exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Features in the living area.' })

export type LivingAreaFeatures = z.infer<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = z
  .object({
    balcony: z
      .boolean()
      .meta({
        description:
          'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
      })
      .exactOptional(),
    balconyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Balcony exception.' })
      .exactOptional(),
    livingAreaSqMeters: z
      .float32()
      .meta({
        description:
          "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
      })
      .exactOptional(),
    livingAreaSqMetersException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Living area sq meters exception.' })
      .exactOptional(),
    loft: z
      .boolean()
      .meta({
        description:
          'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
      })
      .exactOptional(),
    loftException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Loft exception.' })
      .exactOptional(),
    nonSmoking: z
      .boolean()
      .meta({
        description:
          'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
      })
      .exactOptional(),
    nonSmokingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Non smoking exception.' })
      .exactOptional(),
    patio: z
      .boolean()
      .meta({
        description:
          'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
      })
      .exactOptional(),
    patioException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Patio exception.' })
      .exactOptional(),
    stairs: z
      .boolean()
      .meta({
        description:
          'Stairs. There are steps leading from one level or story to another in the unit.',
      })
      .exactOptional(),
    stairsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Stairs exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the layout of the living area.' })

export type LivingAreaLayout = z.infer<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = z
  .object({
    bedsCount: z
      .int32()
      .meta({
        description:
          'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
      })
      .exactOptional(),
    bedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Beds count exception.' })
      .exactOptional(),
    bunkBedsCount: z
      .int32()
      .meta({
        description:
          'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
      })
      .exactOptional(),
    bunkBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bunk beds count exception.' })
      .exactOptional(),
    cribsCount: z
      .int32()
      .meta({
        description:
          'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
      })
      .exactOptional(),
    cribsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cribs count exception.' })
      .exactOptional(),
    doubleBedsCount: z
      .int32()
      .meta({
        description:
          'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
      })
      .exactOptional(),
    doubleBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Double beds count exception.' })
      .exactOptional(),
    featherPillows: z
      .boolean()
      .meta({
        description:
          'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
      })
      .exactOptional(),
    featherPillowsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Feather pillows exception.' })
      .exactOptional(),
    hypoallergenicBedding: z
      .boolean()
      .meta({
        description:
          'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
      })
      .exactOptional(),
    hypoallergenicBeddingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hypoallergenic bedding exception.' })
      .exactOptional(),
    kingBedsCount: z
      .int32()
      .meta({
        description:
          'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
      })
      .exactOptional(),
    kingBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'King beds count exception.' })
      .exactOptional(),
    memoryFoamPillows: z
      .boolean()
      .meta({
        description:
          'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
      })
      .exactOptional(),
    memoryFoamPillowsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Memory foam pillows exception.' })
      .exactOptional(),
    otherBedsCount: z
      .int32()
      .meta({
        description:
          'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
      })
      .exactOptional(),
    otherBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Other beds count exception.' })
      .exactOptional(),
    queenBedsCount: z
      .int32()
      .meta({
        description:
          'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
      })
      .exactOptional(),
    queenBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Queen beds count exception.' })
      .exactOptional(),
    rollAwayBedsCount: z
      .int32()
      .meta({
        description:
          'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
      })
      .exactOptional(),
    rollAwayBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Roll away beds count exception.' })
      .exactOptional(),
    singleOrTwinBedsCount: z
      .int32()
      .meta({
        description:
          'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
      })
      .exactOptional(),
    singleOrTwinBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Single or twin beds count exception.' })
      .exactOptional(),
    sofaBedsCount: z
      .int32()
      .meta({
        description:
          'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
      })
      .exactOptional(),
    sofaBedsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Sofa beds count exception.' })
      .exactOptional(),
    syntheticPillows: z
      .boolean()
      .meta({
        description:
          'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
      })
      .exactOptional(),
    syntheticPillowsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Synthetic pillows exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about sleeping features in the living area.' })

export type LivingAreaSleeping = z.infer<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = z
  .object({
    accessibility: LivingAreaAccessibilitySchema.meta({
      description: 'Accessibility features of the living area.',
    }).exactOptional(),
    eating: LivingAreaEatingSchema.meta({
      description: 'Information about eating features in the living area.',
    }).exactOptional(),
    features: LivingAreaFeaturesSchema.meta({
      description: 'Features in the living area.',
    }).exactOptional(),
    layout: LivingAreaLayoutSchema.meta({
      description: 'Information about the layout of the living area.',
    }).exactOptional(),
    sleeping: LivingAreaSleepingSchema.meta({
      description: 'Information about sleeping features in the living area.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
  })

export type LivingArea = z.infer<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = z
  .object({
    beachView: z
      .boolean()
      .meta({
        description:
          'Beach view. A guestroom that features a window through which guests can see the beach.',
      })
      .exactOptional(),
    beachViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Beach view exception.' })
      .exactOptional(),
    cityView: z
      .boolean()
      .meta({
        description:
          'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
      })
      .exactOptional(),
    cityViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'City view exception.' })
      .exactOptional(),
    gardenView: z
      .boolean()
      .meta({
        description:
          'Garden view. A guestroom that features a window through which guests can see a garden.',
      })
      .exactOptional(),
    gardenViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Garden view exception.' })
      .exactOptional(),
    lakeView: z.boolean().meta({ description: 'Lake view.' }).exactOptional(),
    lakeViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Lake view exception.' })
      .exactOptional(),
    landmarkView: z
      .boolean()
      .meta({
        description:
          'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
      })
      .exactOptional(),
    landmarkViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Landmark view exception.' })
      .exactOptional(),
    oceanView: z
      .boolean()
      .meta({
        description:
          'Ocean view. A guestroom that features a window through which guests can see the ocean.',
      })
      .exactOptional(),
    oceanViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Ocean view exception.' })
      .exactOptional(),
    poolView: z
      .boolean()
      .meta({
        description:
          "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
      })
      .exactOptional(),
    poolViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pool view exception.' })
      .exactOptional(),
    valleyView: z
      .boolean()
      .meta({
        description:
          'Valley view. A guestroom that features a window through which guests can see over a valley.',
      })
      .exactOptional(),
    valleyViewException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Valley view exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Views available from the guest unit itself.' })

export type ViewsFromUnit = z.infer<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = z
  .object({
    bungalowOrVilla: z
      .boolean()
      .meta({
        description:
          'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
      })
      .exactOptional(),
    bungalowOrVillaException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Bungalow or villa exception.' })
      .exactOptional(),
    connectingUnitAvailable: z
      .boolean()
      .meta({
        description:
          'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
      })
      .exactOptional(),
    connectingUnitAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Connecting unit available exception.' })
      .exactOptional(),
    executiveFloor: z
      .boolean()
      .meta({
        description:
          "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
      })
      .exactOptional(),
    executiveFloorException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Executive floor exception.' })
      .exactOptional(),
    maxAdultOccupantsCount: z
      .int32()
      .meta({
        description:
          'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
      })
      .exactOptional(),
    maxAdultOccupantsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Max adult occupants count exception.' })
      .exactOptional(),
    maxChildOccupantsCount: z
      .int32()
      .meta({
        description:
          'Max child occupants count. The total number of children allowed to stay overnight in the room.',
      })
      .exactOptional(),
    maxChildOccupantsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Max child occupants count exception.' })
      .exactOptional(),
    maxOccupantsCount: z
      .int32()
      .meta({
        description:
          'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
      })
      .exactOptional(),
    maxOccupantsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Max occupants count exception.' })
      .exactOptional(),
    privateHome: z
      .boolean()
      .meta({
        description:
          "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
      })
      .exactOptional(),
    privateHomeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Private home exception.' })
      .exactOptional(),
    suite: z
      .boolean()
      .meta({
        description:
          'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
      })
      .exactOptional(),
    suiteException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Suite exception.' })
      .exactOptional(),
    tier: z
      .enum(['UNIT_TIER_UNSPECIFIED', 'STANDARD_UNIT', 'DELUXE_UNIT'])
      .meta({
        description:
          'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
      })
      .exactOptional(),
    tierException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Tier exception.' })
      .exactOptional(),
    totalLivingAreas: LivingAreaSchema.meta({
      description: 'Features available in the living areas in the guest unit.',
    }).exactOptional(),
    views: ViewsFromUnitSchema.meta({
      description: 'Views available from the guest unit itself.',
    }).exactOptional(),
  })
  .meta({ description: 'Features and available amenities in the guest unit.' })

export type GuestUnitFeatures = z.infer<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = z
  .object({
    codes: z
      .array(z.string())
      .meta({
        description:
          'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
      })
      .exactOptional(),
    features: GuestUnitFeaturesSchema.meta({
      description: 'Features and available amenities of the GuestUnitType.',
    }).exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A specific type of unit primarily defined by its features.' })

export type GuestUnitType = z.infer<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = z
  .object({
    diningAreasAdditionalSanitation: z
      .boolean()
      .meta({ description: 'Additional sanitation in dining areas.' })
      .exactOptional(),
    diningAreasAdditionalSanitationException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dining areas additional sanitation exception.' })
      .exactOptional(),
    disposableFlatware: z.boolean().meta({ description: 'Disposable flatware.' }).exactOptional(),
    disposableFlatwareException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Disposable flatware exception.' })
      .exactOptional(),
    foodPreparationAndServingAdditionalSafety: z
      .boolean()
      .meta({ description: 'Additional safety measures during food prep and serving.' })
      .exactOptional(),
    foodPreparationAndServingAdditionalSafetyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Food preparation and serving additional safety exception.' })
      .exactOptional(),
    individualPackagedMeals: z
      .boolean()
      .meta({ description: 'Individually-packaged meals.' })
      .exactOptional(),
    individualPackagedMealsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Individual packaged meals exception.' })
      .exactOptional(),
    singleUseFoodMenus: z.boolean().meta({ description: 'Single-use menus.' }).exactOptional(),
    singleUseFoodMenusException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Single use food menus exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Increased food safety measures implemented by the hotel during COVID-19.' })

export type IncreasedFoodSafety = z.infer<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = z
  .object({
    contactlessCheckinCheckout: z
      .boolean()
      .meta({ description: 'No-contact check-in and check-out.' })
      .exactOptional(),
    contactlessCheckinCheckoutException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Contactless check-in check-out exception.' })
      .exactOptional(),
    digitalGuestRoomKeys: z
      .boolean()
      .meta({ description: 'Keyless mobile entry to guest rooms.' })
      .exactOptional(),
    digitalGuestRoomKeysException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Digital guest room keys exception.' })
      .exactOptional(),
    housekeepingScheduledRequestOnly: z
      .boolean()
      .meta({ description: 'Housekeeping scheduled by request only.' })
      .exactOptional(),
    housekeepingScheduledRequestOnlyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Housekeeping scheduled request only exception.' })
      .exactOptional(),
    noHighTouchItemsCommonAreas: z
      .boolean()
      .meta({ description: 'High-touch items, such as magazines, removed from common areas.' })
      .exactOptional(),
    noHighTouchItemsCommonAreasException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'No high touch items common areas exception.' })
      .exactOptional(),
    noHighTouchItemsGuestRooms: z
      .boolean()
      .meta({
        description: 'High-touch items, such as decorative pillows, removed from guest rooms.',
      })
      .exactOptional(),
    noHighTouchItemsGuestRoomsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'No high touch items guest rooms exception.' })
      .exactOptional(),
    plasticKeycardsDisinfected: z
      .boolean()
      .meta({ description: 'Plastic key cards are disinfected or discarded.' })
      .exactOptional(),
    plasticKeycardsDisinfectedException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Plastic keycards disinfected exception.' })
      .exactOptional(),
    roomBookingsBuffer: z
      .boolean()
      .meta({ description: 'Buffer maintained between room bookings.' })
      .exactOptional(),
    roomBookingsBufferException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Room bookings buffer exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Minimized contact measures implemented by the hotel during COVID-19.' })

export type MinimizedContact = z.infer<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = z
  .object({
    commonAreasOfferSanitizingItems: z
      .boolean()
      .meta({ description: 'Hand-sanitizer and/or sanitizing wipes are offered in common areas.' })
      .exactOptional(),
    commonAreasOfferSanitizingItemsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Common areas offer sanitizing items exception.' })
      .exactOptional(),
    faceMaskRequired: z
      .boolean()
      .meta({ description: 'Masks required on the property.' })
      .exactOptional(),
    faceMaskRequiredException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Face mask required exception.' })
      .exactOptional(),
    guestRoomHygieneKitsAvailable: z
      .boolean()
      .meta({
        description: 'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
      })
      .exactOptional(),
    guestRoomHygieneKitsAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Guest room hygiene kits available exception.' })
      .exactOptional(),
    protectiveEquipmentAvailable: z
      .boolean()
      .meta({ description: 'Masks and/or gloves available for guests.' })
      .exactOptional(),
    protectiveEquipmentAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Protective equipment available exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Personal protection measures implemented by the hotel during COVID-19.' })

export type PersonalProtection = z.infer<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = z
  .object({
    commonAreasPhysicalDistancingArranged: z
      .boolean()
      .meta({ description: 'Common areas arranged to maintain physical distancing.' })
      .exactOptional(),
    commonAreasPhysicalDistancingArrangedException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Common areas physical distancing arranged exception.' })
      .exactOptional(),
    physicalDistancingRequired: z
      .boolean()
      .meta({ description: 'Physical distancing required.' })
      .exactOptional(),
    physicalDistancingRequiredException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Physical distancing required exception.' })
      .exactOptional(),
    safetyDividers: z
      .boolean()
      .meta({ description: 'Safety dividers at front desk and other locations.' })
      .exactOptional(),
    safetyDividersException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Safety dividers exception.' })
      .exactOptional(),
    sharedAreasLimitedOccupancy: z
      .boolean()
      .meta({ description: 'Guest occupancy limited within shared facilities.' })
      .exactOptional(),
    sharedAreasLimitedOccupancyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Shared areas limited occupancy exception.' })
      .exactOptional(),
    wellnessAreasHavePrivateSpaces: z
      .boolean()
      .meta({ description: 'Private spaces designated in spa and wellness areas.' })
      .exactOptional(),
    wellnessAreasHavePrivateSpacesException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Wellness areas have private spaces exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Physical distancing measures implemented by the hotel during COVID-19.' })

export type PhysicalDistancing = z.infer<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = z
  .object({
    enhancedCleaning: EnhancedCleaningSchema.meta({
      description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
    increasedFoodSafety: IncreasedFoodSafetySchema.meta({
      description: 'Increased food safety measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
    minimizedContact: MinimizedContactSchema.meta({
      description: 'Minimized contact measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
    personalProtection: PersonalProtectionSchema.meta({
      description: 'Personal protection measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
    physicalDistancing: PhysicalDistancingSchema.meta({
      description: 'Physical distancing measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
  })
  .meta({ description: 'Health and safety measures implemented by the hotel during COVID-19.' })

export type HealthAndSafety = z.infer<typeof HealthAndSafetySchema>

export const HousekeepingSchema = z
  .object({
    dailyHousekeeping: z
      .boolean()
      .meta({
        description:
          "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
      })
      .exactOptional(),
    dailyHousekeepingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Daily housekeeping exception.' })
      .exactOptional(),
    housekeepingAvailable: z
      .boolean()
      .meta({
        description:
          "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
      })
      .exactOptional(),
    housekeepingAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Housekeeping available exception.' })
      .exactOptional(),
    turndownService: z
      .boolean()
      .meta({
        description:
          'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
      })
      .exactOptional(),
    turndownServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Turndown service exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  })

export type Housekeeping = z.infer<typeof HousekeepingSchema>

export const LodgingMetadataSchema = z
  .object({
    updateTime: z
      .string()
      .meta({
        description:
          'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the Lodging.' })

export type LodgingMetadata = z.infer<typeof LodgingMetadataSchema>

export const ParkingSchema = z
  .object({
    electricCarChargingStations: z
      .boolean()
      .meta({
        description:
          'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
      })
      .exactOptional(),
    electricCarChargingStationsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Electric car charging stations exception.' })
      .exactOptional(),
    freeParking: z
      .boolean()
      .meta({
        description:
          'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
      })
      .exactOptional(),
    freeParkingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free parking exception.' })
      .exactOptional(),
    freeSelfParking: z
      .boolean()
      .meta({
        description:
          'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
      })
      .exactOptional(),
    freeSelfParkingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free self parking exception.' })
      .exactOptional(),
    freeValetParking: z
      .boolean()
      .meta({
        description:
          'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
      })
      .exactOptional(),
    freeValetParkingException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free valet parking exception.' })
      .exactOptional(),
    parkingAvailable: z
      .boolean()
      .meta({
        description:
          'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
      })
      .exactOptional(),
    parkingAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Parking available exception.' })
      .exactOptional(),
    selfParkingAvailable: z
      .boolean()
      .meta({
        description:
          'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
      })
      .exactOptional(),
    selfParkingAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Self parking available exception.' })
      .exactOptional(),
    valetParkingAvailable: z
      .boolean()
      .meta({
        description:
          'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
      })
      .exactOptional(),
    valetParkingAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Valet parking available exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Parking options at the property.' })

export type Parking = z.infer<typeof ParkingSchema>

export const PetsSchema = z
  .object({
    catsAllowed: z
      .boolean()
      .meta({
        description:
          'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      })
      .exactOptional(),
    catsAllowedException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cats allowed exception.' })
      .exactOptional(),
    dogsAllowed: z
      .boolean()
      .meta({
        description:
          'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      })
      .exactOptional(),
    dogsAllowedException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dogs allowed exception.' })
      .exactOptional(),
    petsAllowed: z
      .boolean()
      .meta({
        description:
          'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
      })
      .exactOptional(),
    petsAllowedException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pets allowed exception.' })
      .exactOptional(),
    petsAllowedFree: z
      .boolean()
      .meta({
        description:
          'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
      })
      .exactOptional(),
    petsAllowedFreeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pets allowed free exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Policies regarding guest-owned animals.' })

export type Pets = z.infer<typeof PetsSchema>

export const PaymentOptionsSchema = z
  .object({
    cash: z
      .boolean()
      .meta({ description: 'Cash. The hotel accepts payment by paper/coin currency.' })
      .exactOptional(),
    cashException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cash exception.' })
      .exactOptional(),
    cheque: z
      .boolean()
      .meta({
        description:
          "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
      })
      .exactOptional(),
    chequeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cheque exception.' })
      .exactOptional(),
    creditCard: z
      .boolean()
      .meta({
        description:
          'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
      })
      .exactOptional(),
    creditCardException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Credit card exception.' })
      .exactOptional(),
    debitCard: z
      .boolean()
      .meta({
        description:
          "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
      })
      .exactOptional(),
    debitCardException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Debit card exception.' })
      .exactOptional(),
    mobileNfc: z
      .boolean()
      .meta({
        description:
          "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
      })
      .exactOptional(),
    mobileNfcException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mobile nfc exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Forms of payment accepted at the property.' })

export type PaymentOptions = z.infer<typeof PaymentOptionsSchema>

export const PoliciesSchema = z
  .object({
    allInclusiveAvailable: z
      .boolean()
      .meta({
        description:
          'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
      })
      .exactOptional(),
    allInclusiveAvailableException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'All inclusive available exception.' })
      .exactOptional(),
    allInclusiveOnly: z
      .boolean()
      .meta({
        description:
          'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
      })
      .exactOptional(),
    allInclusiveOnlyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'All inclusive only exception.' })
      .exactOptional(),
    checkinTime: TimeOfDaySchema.meta({
      description:
        'Check-in time. The time of the day at which the hotel begins providing guests access to their unit at the beginning of their stay.',
    }).exactOptional(),
    checkinTimeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Check-in time exception.' })
      .exactOptional(),
    checkoutTime: TimeOfDaySchema.meta({
      description:
        "Check-out time. The time of the day on the last day of a guest's reserved stay at which the guest must vacate their room and settle their bill. Some hotels may offer late or early check out for a fee.",
    }).exactOptional(),
    checkoutTimeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Check-out time exception.' })
      .exactOptional(),
    kidsStayFree: z
      .boolean()
      .meta({
        description:
          "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
      })
      .exactOptional(),
    kidsStayFreeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Kids stay free exception.' })
      .exactOptional(),
    maxChildAge: z
      .int32()
      .meta({
        description:
          'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
      })
      .exactOptional(),
    maxChildAgeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Max child age exception.' })
      .exactOptional(),
    maxKidsStayFreeCount: z
      .int32()
      .meta({
        description:
          'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
      })
      .exactOptional(),
    maxKidsStayFreeCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Max kids stay free count exception.' })
      .exactOptional(),
    paymentOptions: PaymentOptionsSchema.meta({
      description: 'Forms of payment accepted at the property.',
    }).exactOptional(),
    smokeFreeProperty: z
      .boolean()
      .meta({
        description:
          'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
      })
      .exactOptional(),
    smokeFreePropertyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Smoke free property exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Property rules that impact guests.' })

export type Policies = z.infer<typeof PoliciesSchema>

export const PoolsSchema = z
  .object({
    adultPool: z
      .boolean()
      .meta({
        description:
          'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
      })
      .exactOptional(),
    adultPoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Adult pool exception.' })
      .exactOptional(),
    hotTub: z
      .boolean()
      .meta({
        description:
          'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
      })
      .exactOptional(),
    hotTubException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hot tub exception.' })
      .exactOptional(),
    indoorPool: z
      .boolean()
      .meta({
        description:
          'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      })
      .exactOptional(),
    indoorPoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Indoor pool exception.' })
      .exactOptional(),
    indoorPoolsCount: z
      .int32()
      .meta({ description: 'Indoor pools count. The sum of all indoor pools at the hotel.' })
      .exactOptional(),
    indoorPoolsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Indoor pools count exception.' })
      .exactOptional(),
    lazyRiver: z
      .boolean()
      .meta({
        description:
          'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
      })
      .exactOptional(),
    lazyRiverException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Lazy river exception.' })
      .exactOptional(),
    lifeguard: z
      .boolean()
      .meta({
        description:
          "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
      })
      .exactOptional(),
    lifeguardException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Lifeguard exception.' })
      .exactOptional(),
    outdoorPool: z
      .boolean()
      .meta({
        description:
          'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
      })
      .exactOptional(),
    outdoorPoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Outdoor pool exception.' })
      .exactOptional(),
    outdoorPoolsCount: z
      .int32()
      .meta({ description: 'Outdoor pools count. The sum of all outdoor pools at the hotel.' })
      .exactOptional(),
    outdoorPoolsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Outdoor pools count exception.' })
      .exactOptional(),
    pool: z
      .boolean()
      .meta({
        description:
          'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      })
      .exactOptional(),
    poolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pool exception.' })
      .exactOptional(),
    poolsCount: z
      .int32()
      .meta({ description: 'Pools count. The sum of all pools at the hotel.' })
      .exactOptional(),
    poolsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Pools count exception.' })
      .exactOptional(),
    wadingPool: z
      .boolean()
      .meta({
        description:
          'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
      })
      .exactOptional(),
    wadingPoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Wading pool exception.' })
      .exactOptional(),
    waterPark: z
      .boolean()
      .meta({
        description:
          'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
      })
      .exactOptional(),
    waterParkException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Water park exception.' })
      .exactOptional(),
    waterslide: z
      .boolean()
      .meta({
        description:
          'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
      })
      .exactOptional(),
    waterslideException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Waterslide exception.' })
      .exactOptional(),
    wavePool: z
      .boolean()
      .meta({
        description:
          "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
      })
      .exactOptional(),
    wavePoolException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Wave pool exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Swimming pool or recreational water facilities available at the hotel.' })

export type Pools = z.infer<typeof PoolsSchema>

export const PropertySchema = z
  .object({
    builtYear: z
      .int32()
      .meta({
        description: 'Built year. The year that construction of the property was completed.',
      })
      .exactOptional(),
    builtYearException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Built year exception.' })
      .exactOptional(),
    floorsCount: z
      .int32()
      .meta({
        description:
          'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
      })
      .exactOptional(),
    floorsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Floors count exception.' })
      .exactOptional(),
    lastRenovatedYear: z
      .int32()
      .meta({
        description:
          'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
      })
      .exactOptional(),
    lastRenovatedYearException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Last renovated year exception.' })
      .exactOptional(),
    roomsCount: z
      .int32()
      .meta({
        description:
          'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
      })
      .exactOptional(),
    roomsCountException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Rooms count exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      "General factual information about the property's physical structure and important dates.",
  })

export type Property = z.infer<typeof PropertySchema>

export const LanguagesSpokenSchema = z
  .object({
    arabicSpoken: z
      .boolean()
      .meta({ description: 'Arabic. At least one staff member speaks Arabic.' })
      .exactOptional(),
    arabicSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Arabic exception.' })
      .exactOptional(),
    cantoneseSpoken: z
      .boolean()
      .meta({ description: 'Cantonese. At least one staff member speaks Cantonese.' })
      .exactOptional(),
    cantoneseSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Cantonese exception.' })
      .exactOptional(),
    dutchSpoken: z
      .boolean()
      .meta({ description: 'Dutch. At least one staff member speaks Dutch.' })
      .exactOptional(),
    dutchSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Dutch exception.' })
      .exactOptional(),
    englishSpoken: z
      .boolean()
      .meta({ description: 'English. At least one staff member speaks English.' })
      .exactOptional(),
    englishSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'English exception.' })
      .exactOptional(),
    filipinoSpoken: z
      .boolean()
      .meta({ description: 'Filipino. At least one staff member speaks Filipino.' })
      .exactOptional(),
    filipinoSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Filipino exception.' })
      .exactOptional(),
    frenchSpoken: z
      .boolean()
      .meta({ description: 'French. At least one staff member speaks French.' })
      .exactOptional(),
    frenchSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'French exception.' })
      .exactOptional(),
    germanSpoken: z
      .boolean()
      .meta({ description: 'German. At least one staff member speaks German.' })
      .exactOptional(),
    germanSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'German exception.' })
      .exactOptional(),
    hindiSpoken: z
      .boolean()
      .meta({ description: 'Hindi. At least one staff member speaks Hindi.' })
      .exactOptional(),
    hindiSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Hindi exception.' })
      .exactOptional(),
    indonesianSpoken: z
      .boolean()
      .meta({ description: 'Indonesian. At least one staff member speaks Indonesian.' })
      .exactOptional(),
    indonesianSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Indonesian exception.' })
      .exactOptional(),
    italianSpoken: z
      .boolean()
      .meta({ description: 'Italian. At least one staff member speaks Italian.' })
      .exactOptional(),
    italianSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Italian exception.' })
      .exactOptional(),
    japaneseSpoken: z
      .boolean()
      .meta({ description: 'Japanese. At least one staff member speaks Japanese.' })
      .exactOptional(),
    japaneseSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Japanese exception.' })
      .exactOptional(),
    koreanSpoken: z
      .boolean()
      .meta({ description: 'Korean. At least one staff member speaks Korean.' })
      .exactOptional(),
    koreanSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Korean exception.' })
      .exactOptional(),
    mandarinSpoken: z
      .boolean()
      .meta({ description: 'Mandarin. At least one staff member speaks Mandarin.' })
      .exactOptional(),
    mandarinSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Mandarin exception.' })
      .exactOptional(),
    portugueseSpoken: z
      .boolean()
      .meta({ description: 'Portuguese. At least one staff member speaks Portuguese.' })
      .exactOptional(),
    portugueseSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Portuguese exception.' })
      .exactOptional(),
    russianSpoken: z
      .boolean()
      .meta({ description: 'Russian. At least one staff member speaks Russian.' })
      .exactOptional(),
    russianSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Russian exception.' })
      .exactOptional(),
    spanishSpoken: z
      .boolean()
      .meta({ description: 'Spanish. At least one staff member speaks Spanish.' })
      .exactOptional(),
    spanishSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Spanish exception.' })
      .exactOptional(),
    vietnameseSpoken: z
      .boolean()
      .meta({ description: 'Vietnamese. At least one staff member speaks Vietnamese.' })
      .exactOptional(),
    vietnameseSpokenException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Vietnamese exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Languages spoken by at least one staff member.' })

export type LanguagesSpoken = z.infer<typeof LanguagesSpokenSchema>

export const ServicesSchema = z
  .object({
    baggageStorage: z
      .boolean()
      .meta({
        description:
          'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
      })
      .exactOptional(),
    baggageStorageException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Baggage storage exception.' })
      .exactOptional(),
    concierge: z
      .boolean()
      .meta({
        description:
          'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
      })
      .exactOptional(),
    conciergeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Concierge exception.' })
      .exactOptional(),
    convenienceStore: z
      .boolean()
      .meta({
        description:
          'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
      })
      .exactOptional(),
    convenienceStoreException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Convenience store exception.' })
      .exactOptional(),
    currencyExchange: z
      .boolean()
      .meta({
        description:
          "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
      })
      .exactOptional(),
    currencyExchangeException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Currency exchange exception.' })
      .exactOptional(),
    elevator: z
      .boolean()
      .meta({
        description:
          'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
      })
      .exactOptional(),
    elevatorException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Elevator exception.' })
      .exactOptional(),
    frontDesk: z
      .boolean()
      .meta({
        description:
          'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
      })
      .exactOptional(),
    frontDeskException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Front desk exception.' })
      .exactOptional(),
    fullServiceLaundry: z
      .boolean()
      .meta({
        description:
          'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
      })
      .exactOptional(),
    fullServiceLaundryException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Full service laundry exception.' })
      .exactOptional(),
    giftShop: z
      .boolean()
      .meta({
        description:
          'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
      })
      .exactOptional(),
    giftShopException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Gift shop exception.' })
      .exactOptional(),
    languagesSpoken: LanguagesSpokenSchema.meta({
      description: 'Languages spoken by at least one staff member.',
    }).exactOptional(),
    selfServiceLaundry: z
      .boolean()
      .meta({
        description:
          'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
      })
      .exactOptional(),
    selfServiceLaundryException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Self service laundry exception.' })
      .exactOptional(),
    socialHour: z
      .boolean()
      .meta({
        description:
          'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
      })
      .exactOptional(),
    socialHourException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Social hour exception.' })
      .exactOptional(),
    twentyFourHourFrontDesk: z
      .boolean()
      .meta({ description: '24hr front desk. Front desk is staffed 24 hours a day.' })
      .exactOptional(),
    twentyFourHourFrontDeskException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: '24hr front desk exception.' })
      .exactOptional(),
    wakeUpCalls: z
      .boolean()
      .meta({
        description:
          'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
      })
      .exactOptional(),
    wakeUpCallsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Wake up calls exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  })

export type Services = z.infer<typeof ServicesSchema>

export const TransportationSchema = z
  .object({
    airportShuttle: z
      .boolean()
      .meta({
        description:
          "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
      })
      .exactOptional(),
    airportShuttleException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Airport shuttle exception.' })
      .exactOptional(),
    carRentalOnProperty: z
      .boolean()
      .meta({
        description:
          'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
      })
      .exactOptional(),
    carRentalOnPropertyException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Car rental on property exception.' })
      .exactOptional(),
    freeAirportShuttle: z
      .boolean()
      .meta({
        description:
          'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
      })
      .exactOptional(),
    freeAirportShuttleException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free airport shuttle exception.' })
      .exactOptional(),
    freePrivateCarService: z
      .boolean()
      .meta({
        description: 'Free private car service. Private chauffeured car service is free to guests.',
      })
      .exactOptional(),
    freePrivateCarServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free private car service exception.' })
      .exactOptional(),
    localShuttle: z
      .boolean()
      .meta({
        description:
          'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
      })
      .exactOptional(),
    localShuttleException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Local shuttle exception.' })
      .exactOptional(),
    privateCarService: z
      .boolean()
      .meta({
        description:
          'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
      })
      .exactOptional(),
    privateCarServiceException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Private car service exception.' })
      .exactOptional(),
    transfer: z
      .boolean()
      .meta({
        description:
          'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
      })
      .exactOptional(),
    transferException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Transfer exception.' })
      .exactOptional(),
  })
  .meta({ description: 'Vehicles or vehicular services facilitated or owned by the property.' })

export type Transportation = z.infer<typeof TransportationSchema>

export const WellnessSchema = z
  .object({
    doctorOnCall: z
      .boolean()
      .meta({
        description:
          'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
      })
      .exactOptional(),
    doctorOnCallException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Doctor on call exception.' })
      .exactOptional(),
    ellipticalMachine: z
      .boolean()
      .meta({
        description:
          'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
      })
      .exactOptional(),
    ellipticalMachineException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Elliptical machine exception.' })
      .exactOptional(),
    fitnessCenter: z
      .boolean()
      .meta({
        description:
          'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
      })
      .exactOptional(),
    fitnessCenterException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Fitness center exception.' })
      .exactOptional(),
    freeFitnessCenter: z
      .boolean()
      .meta({ description: 'Free fitness center. Guests may use the fitness center for free.' })
      .exactOptional(),
    freeFitnessCenterException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free fitness center exception.' })
      .exactOptional(),
    freeWeights: z
      .boolean()
      .meta({
        description:
          'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
      })
      .exactOptional(),
    freeWeightsException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Free weights exception.' })
      .exactOptional(),
    massage: z
      .boolean()
      .meta({
        description:
          "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
      })
      .exactOptional(),
    massageException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Massage exception.' })
      .exactOptional(),
    salon: z
      .boolean()
      .meta({
        description:
          'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
      })
      .exactOptional(),
    salonException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Salon exception.' })
      .exactOptional(),
    sauna: z
      .boolean()
      .meta({
        description:
          'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
      })
      .exactOptional(),
    saunaException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Sauna exception.' })
      .exactOptional(),
    spa: z
      .boolean()
      .meta({
        description:
          'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
      })
      .exactOptional(),
    spaException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Spa exception.' })
      .exactOptional(),
    treadmill: z
      .boolean()
      .meta({
        description:
          'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
      })
      .exactOptional(),
    treadmillException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Treadmill exception.' })
      .exactOptional(),
    weightMachine: z
      .boolean()
      .meta({
        description:
          'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
      })
      .exactOptional(),
    weightMachineException: z
      .enum([
        'EXCEPTION_UNSPECIFIED',
        'UNDER_CONSTRUCTION',
        'DEPENDENT_ON_SEASON',
        'DEPENDENT_ON_DAY_OF_WEEK',
      ])
      .meta({ description: 'Weight machine exception.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  })

export type Wellness = z.infer<typeof WellnessSchema>

export const LodgingSchema = z
  .object({
    accessibility: AccessibilitySchema.meta({
      description:
        'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
    }).exactOptional(),
    activities: ActivitiesSchema.meta({
      description: 'Amenities and features related to leisure and play.',
    }).exactOptional(),
    allUnits: GuestUnitFeaturesSchema.meta({
      description: 'All units on the property have at least these attributes.',
    }).exactOptional(),
    business: BusinessSchema.meta({
      description: 'Features of the property of specific interest to the business traveler.',
    }).exactOptional(),
    commonLivingArea: LivingAreaSchema.meta({
      description: 'Features of the shared living areas available in this Lodging.',
    }).exactOptional(),
    connectivity: ConnectivitySchema.meta({
      description:
        'The ways in which the property provides guests with the ability to access the internet.',
    }).exactOptional(),
    families: FamiliesSchema.meta({
      description: 'Services and amenities for families and young guests.',
    }).exactOptional(),
    foodAndDrink: FoodAndDrinkSchema.meta({
      description: 'Meals, snacks, and beverages available at the property.',
    }).exactOptional(),
    guestUnits: z
      .array(GuestUnitTypeSchema)
      .meta({ description: 'Individual GuestUnitTypes that are available in this Lodging.' })
      .exactOptional(),
    healthAndSafety: HealthAndSafetySchema.meta({
      description: 'Health and safety measures implemented by the hotel during COVID-19.',
    }).exactOptional(),
    housekeeping: HousekeepingSchema.meta({
      description:
        'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
    }).exactOptional(),
    metadata: LodgingMetadataSchema.meta({
      description: 'Required. Metadata for the lodging.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
      })
      .exactOptional(),
    parking: ParkingSchema.meta({
      description: 'Parking options at the property.',
    }).exactOptional(),
    pets: PetsSchema.meta({
      description: 'Policies regarding guest-owned animals.',
    }).exactOptional(),
    policies: PoliciesSchema.meta({
      description: 'Property rules that impact guests.',
    }).exactOptional(),
    pools: PoolsSchema.meta({
      description: 'Swimming pool or recreational water facilities available at the hotel.',
    }).exactOptional(),
    property: PropertySchema.meta({
      description:
        "General factual information about the property's physical structure and important dates.",
    }).exactOptional(),
    services: ServicesSchema.meta({
      description:
        'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
    }).exactOptional(),
    someUnits: GuestUnitFeaturesSchema.meta({
      description: 'Some units on the property have as much as these attributes.',
    }).exactOptional(),
    transportation: TransportationSchema.meta({
      description: 'Vehicles or vehicular services facilitated or owned by the property.',
    }).exactOptional(),
    wellness: WellnessSchema.meta({
      description:
        'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
    }).exactOptional(),
  })
  .meta({ description: 'Lodging of a location that provides accomodations.' })

export type Lodging = z.infer<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = z
  .object({
    diffMask: z
      .string()
      .meta({
        description:
          'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
      })
      .exactOptional(),
    lodging: LodgingSchema.meta({
      description: 'Required. The Google updated Lodging.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for LodgingService.GetGoogleUpdatedLodging' })

export type GetGoogleUpdatedLodgingResponse = z.infer<typeof GetGoogleUpdatedLodgingResponseSchema>

export const GoogleLocationSchema = z
  .object({
    location: LocationSchema.meta({
      description:
        'The sparsely populated Location information. This field can be re-used in CreateLocation if it is not currently claimed by a user.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
      })
      .exactOptional(),
    requestAdminRightsUrl: z
      .string()
      .meta({
        description:
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  })

export type GoogleLocation = z.infer<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = z
  .object({
    diffMask: z.string().meta({ description: 'The fields that Google updated.' }).exactOptional(),
    location: LocationSchema.meta({
      description: 'The Google-updated version of this location.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a location that was modified by Google.' })

export type GoogleUpdatedLocation = z.infer<typeof GoogleUpdatedLocationSchema>

export const InsuranceNetworkSchema = z
  .object({
    networkId: z
      .string()
      .meta({ description: 'Required. The id of this insurance network generated by Google.' })
      .exactOptional(),
    networkNames: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      })
      .exactOptional(),
    payerNames: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'NETWORK_STATE_UNSPECIFIED',
        'ACCEPTED',
        'PENDING_ADD',
        'PENDING_DELETE',
        'NOT_ACCEPTED',
      ])
      .meta({ description: 'Output only. The state of this insurance network.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A single insurance network. Next id: 5' })

export type InsuranceNetwork = z.infer<typeof InsuranceNetworkSchema>

export const HealthProviderAttributesSchema = z
  .object({
    insuranceNetworks: z
      .array(InsuranceNetworkSchema)
      .meta({ description: 'Optional. A list of insurance networks accpected by this location.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Health provider attributes linked with this location.' })

export type HealthProviderAttributes = z.infer<typeof HealthProviderAttributesSchema>

export const TargetLocationSchema = z
  .object({
    locationAddress: z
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
    name: z.string().meta({ description: 'The resource name for the invitation.' }).exactOptional(),
    role: z
      .enum(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'])
      .meta({ description: 'The invited role on the account.' })
      .exactOptional(),
    targetAccount: AccountSchema.meta({
      description: 'The sparsely populated account this invitation is for.',
    }).exactOptional(),
    targetLocation: TargetLocationSchema.meta({
      description: 'The target location this invitation is for.',
    }).exactOptional(),
  })
  .meta({ description: 'Output only. Represents a pending invitation.' })

export type Invitation = z.infer<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = z
  .object({
    admins: z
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

export const ListAnswersResponseSchema = z
  .object({
    answers: z.array(AnswerSchema).meta({ description: 'The requested answers.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description: 'The total number of answers posted for this question across all pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for QuestionsAndAnswers.ListAnswers' })

export type ListAnswersResponse = z.infer<typeof ListAnswersResponseSchema>

export const ListAttributeMetadataResponseSchema = z
  .object({
    attributes: z
      .array(AttributeMetadataSchema)
      .meta({ description: 'A collection of attribute metadata for the available attributes.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Locations.ListAttributeMetadata.' })

export type ListAttributeMetadataResponse = z.infer<typeof ListAttributeMetadataResponseSchema>

export const ListBusinessCategoriesResponseSchema = z.object({
  categories: z
    .array(CategorySchema)
    .meta({
      description:
        "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
    })
    .exactOptional(),
  totalCategoryCount: z
    .int32()
    .meta({ description: 'The total number of categories for the request parameters.' })
    .exactOptional(),
})

export type ListBusinessCategoriesResponse = z.infer<typeof ListBusinessCategoriesResponseSchema>

export const MediaItemDataRefSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
  })

export type MediaItemDataRef = z.infer<typeof MediaItemDataRefSchema>

export const MediaInsightsSchema = z
  .object({
    viewCount: z
      .string()
      .meta({ description: 'Output only. The number of times the media item has been viewed.' })
      .exactOptional(),
  })
  .meta({ description: 'Insights and statistics for the media item.' })

export type MediaInsights = z.infer<typeof MediaInsightsSchema>

export const LocationAssociationSchema = z
  .object({
    category: z
      .enum([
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
      ])
      .meta({ description: 'The category that this location photo belongs to.' })
      .exactOptional(),
    priceListItemId: z
      .string()
      .meta({
        description: 'The ID of a price list item that this location photo is associated with.',
      })
      .exactOptional(),
  })
  .meta({ description: 'How the media item is associated with its location.' })

export type LocationAssociation = z.infer<typeof LocationAssociationSchema>

export const MediaItemSchema = z
  .object({
    attribution: AttributionSchema.meta({
      description:
        'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Creation time of this media item.' })
      .exactOptional(),
    dataRef: MediaItemDataRefSchema.meta({
      description:
        'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
      })
      .exactOptional(),
    dimensions: DimensionsSchema.meta({
      description: 'Output only. The dimensions (width and height) in pixels.',
    }).exactOptional(),
    googleUrl: z
      .string()
      .meta({
        description:
          'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
      })
      .exactOptional(),
    insights: MediaInsightsSchema.meta({
      description: 'Output only. Statistics for this media item.',
    }).exactOptional(),
    locationAssociation: LocationAssociationSchema.meta({
      description:
        'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
    }).exactOptional(),
    mediaFormat: z
      .enum(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO'])
      .meta({
        description:
          'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
      })
      .exactOptional(),
    sourceUrl: z
      .string()
      .meta({
        description:
          'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
      })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({
        description:
          'Output only. Where provided, the URL of a thumbnail image for this media item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single media item.' })

export type MediaItem = z.infer<typeof MediaItemSchema>

export const ListCustomerMediaItemsResponseSchema = z
  .object({
    mediaItems: z
      .array(MediaItemSchema)
      .meta({ description: 'The returned list of media items.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
      })
      .exactOptional(),
    totalMediaItemCount: z
      .int32()
      .meta({
        description:
          'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Media.ListCustomerMediaItems.' })

export type ListCustomerMediaItemsResponse = z.infer<typeof ListCustomerMediaItemsResponseSchema>

export const ListInsuranceNetworksResponseSchema = z
  .object({
    networks: z
      .array(InsuranceNetworkSchema)
      .meta({ description: 'A list of insurance networks that are supported by Google.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for InsuranceNetworkService.ListInsuranceNetworks' })

export type ListInsuranceNetworksResponse = z.infer<typeof ListInsuranceNetworksResponseSchema>

export const ListInvitationsResponseSchema = z
  .object({
    invitations: z
      .array(InvitationSchema)
      .meta({
        description:
          'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccessControl.ListInvitations.' })

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const TimeIntervalSchema = z
  .object({
    endDate: DateSchema.meta({ description: 'The end date of this period.' }).exactOptional(),
    endTime: TimeOfDaySchema.meta({ description: 'The end time of this period.' }).exactOptional(),
    startDate: DateSchema.meta({ description: 'The start date of this period.' }).exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description: 'The start time of this period.',
    }).exactOptional(),
  })
  .meta({ description: 'An interval of time, inclusive. It must contain all fields to be valid.' })

export type TimeInterval = z.infer<typeof TimeIntervalSchema>

export const LocalPostEventSchema = z
  .object({
    schedule: TimeIntervalSchema.meta({
      description: 'Event start and end date/time.',
    }).exactOptional(),
    title: z.string().meta({ description: 'Name of the event.' }).exactOptional(),
  })
  .meta({ description: 'All the information pertaining to an event featured in a local post.' })

export type LocalPostEvent = z.infer<typeof LocalPostEventSchema>

export const LocalPostOfferSchema = z
  .object({
    couponCode: z
      .string()
      .meta({ description: 'Optional. Offer code that is usable in store or online.' })
      .exactOptional(),
    redeemOnlineUrl: z
      .string()
      .meta({ description: 'Optional. Online link to redeem offer.' })
      .exactOptional(),
    termsConditions: z
      .string()
      .meta({ description: 'Optional. Offer terms and conditions.' })
      .exactOptional(),
  })
  .meta({ description: 'Specific fields for offer posts.' })

export type LocalPostOffer = z.infer<typeof LocalPostOfferSchema>

export const LocalPostSchema = z
  .object({
    alertType: z
      .enum(['ALERT_TYPE_UNSPECIFIED', 'COVID_19'])
      .meta({
        description:
          'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
      })
      .exactOptional(),
    callToAction: CallToActionSchema.meta({
      description:
        'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time of the creation of the post.' })
      .exactOptional(),
    event: LocalPostEventSchema.meta({
      description: 'Event information. Required for topic types `EVENT` and `OFFER`.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'The language of the local post.' })
      .exactOptional(),
    media: z
      .array(MediaItemSchema)
      .meta({
        description:
          'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
      })
      .exactOptional(),
    offer: LocalPostOfferSchema.meta({
      description:
        'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
    }).exactOptional(),
    searchUrl: z
      .string()
      .meta({
        description:
          'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
      })
      .exactOptional(),
    state: z
      .enum(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING'])
      .meta({
        description:
          'Output only. The state of the post, indicating what part of its lifecycle it is in.',
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Description/body of the local post.' })
      .exactOptional(),
    topicType: z
      .enum(['LOCAL_POST_TOPIC_TYPE_UNSPECIFIED', 'STANDARD', 'EVENT', 'OFFER', 'ALERT'])
      .meta({
        description: 'Required. The topic type of the post: standard, event, offer, or alert.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Time of the last modification of the post made by the user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
  })

export type LocalPost = z.infer<typeof LocalPostSchema>

export const ListLocalPostsResponseSchema = z
  .object({
    localPosts: z
      .array(LocalPostSchema)
      .meta({ description: 'The returned list of local posts.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListLocalPosts' })

export type ListLocalPostsResponse = z.infer<typeof ListLocalPostsResponseSchema>

export const ListLocationAdminsResponseSchema = z
  .object({
    admins: z
      .array(AdminSchema)
      .meta({ description: 'A collection of Admin instances.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccessControl.ListLocationAdmins.' })

export type ListLocationAdminsResponse = z.infer<typeof ListLocationAdminsResponseSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z.array(LocationSchema).meta({ description: 'The locations.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description: 'The approximate number of Locations in the list irrespective of pagination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ListMediaItemsResponseSchema = z
  .object({
    mediaItems: z
      .array(MediaItemSchema)
      .meta({ description: 'The returned list of media items.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
      })
      .exactOptional(),
    totalMediaItemCount: z
      .int32()
      .meta({
        description:
          'The total number of media items for this location, irrespective of pagination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Media.ListMediaItems.' })

export type ListMediaItemsResponse = z.infer<typeof ListMediaItemsResponseSchema>

export const QuestionSchema = z
  .object({
    author: AuthorSchema.meta({
      description: 'Output only. The author of the question.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The timestamp for when the question was written.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      })
      .exactOptional(),
    topAnswers: z
      .array(AnswerSchema)
      .meta({
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
      })
      .exactOptional(),
    totalAnswerCount: z
      .int32()
      .meta({ description: 'Output only. The total number of answers posted for this question.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The timestamp for when the question was last modified.' })
      .exactOptional(),
    upvoteCount: z
      .int32()
      .meta({ description: 'Output only. The number of upvotes for the question.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single question and some of its answers.' })

export type Question = z.infer<typeof QuestionSchema>

export const ListQuestionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      })
      .exactOptional(),
    questions: z
      .array(QuestionSchema)
      .meta({ description: 'The requested questions,' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description: 'The total number of questions posted for this location across all pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for QuestionsAndAnswers.ListQuestions' })

export type ListQuestionsResponse = z.infer<typeof ListQuestionsResponseSchema>

export const ListRecommendedGoogleLocationsResponseSchema = z
  .object({
    googleLocations: z
      .array(GoogleLocationSchema)
      .meta({
        description:
          'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description:
          'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
  })

export type ListRecommendedGoogleLocationsResponse = z.infer<
  typeof ListRecommendedGoogleLocationsResponseSchema
>

export const ListReviewsResponseSchema = z
  .object({
    averageRating: z
      .number()
      .meta({
        description:
          'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
      })
      .exactOptional(),
    reviews: z.array(ReviewSchema).meta({ description: 'The reviews.' }).exactOptional(),
    totalReviewCount: z
      .int32()
      .meta({ description: 'The total number of reviews for this location.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Reviews.ListReviews.' })

export type ListReviewsResponse = z.infer<typeof ListReviewsResponseSchema>

export const ListVerificationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      })
      .exactOptional(),
    verifications: z
      .array(VerificationSchema)
      .meta({ description: 'List of the verifications.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.ListVerifications.' })

export type ListVerificationsResponse = z.infer<typeof ListVerificationsResponseSchema>

export const MetricValueSchema = z
  .object({
    dimensionalValues: z
      .array(DimensionalMetricValueSchema)
      .meta({ description: 'Dimensional values for this metric.' })
      .exactOptional(),
    metric: z
      .enum([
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
      ])
      .meta({ description: 'The metric for which the value applies.' })
      .exactOptional(),
    totalValue: DimensionalMetricValueSchema.meta({
      description:
        'The total aggregated value for this metric. Set for the AGGREGATED_TOTAL option.',
    }).exactOptional(),
  })
  .meta({ description: 'A value for a single Metric from a starting time.' })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const LocalPostMetricsSchema = z
  .object({
    localPostName: z.string().exactOptional(),
    metricValues: z
      .array(MetricValueSchema)
      .meta({ description: 'A list of values for the requested metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'All the metrics requested for a Local Post.' })

export type LocalPostMetrics = z.infer<typeof LocalPostMetricsSchema>

export const RegionCountSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Number of driving-direction requests from this region.' })
      .exactOptional(),
    label: z.string().meta({ description: 'Human-readable label for the region.' }).exactOptional(),
    latlng: LatLngSchema.meta({ description: 'Center of region.' }).exactOptional(),
  })
  .meta({ description: 'A region with its associated request count.' })

export type RegionCount = z.infer<typeof RegionCountSchema>

export const TopDirectionSourcesSchema = z
  .object({
    dayCount: z
      .int32()
      .meta({ description: 'The number of days data is aggregated over.' })
      .exactOptional(),
    regionCounts: z
      .array(RegionCountSchema)
      .meta({ description: 'Regions sorted in descending order by count.' })
      .exactOptional(),
  })
  .meta({ description: 'Top regions where driving-direction requests originated from.' })

export type TopDirectionSources = z.infer<typeof TopDirectionSourcesSchema>

export const LocationDrivingDirectionMetricsSchema = z
  .object({
    locationName: z
      .string()
      .meta({ description: 'The location resource name this metric value belongs to.' })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description: "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
      })
      .exactOptional(),
    topDirectionSources: z
      .array(TopDirectionSourcesSchema)
      .meta({
        description:
          'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
  })

export type LocationDrivingDirectionMetrics = z.infer<typeof LocationDrivingDirectionMetricsSchema>

export const LocationMetricsSchema = z
  .object({
    locationName: z
      .string()
      .meta({ description: 'The location resource name these values belong to.' })
      .exactOptional(),
    metricValues: z
      .array(MetricValueSchema)
      .meta({ description: 'A list of values for the requested metrics.' })
      .exactOptional(),
    timeZone: z.string().meta({ description: 'IANA timezone for the location.' }).exactOptional(),
  })
  .meta({
    description:
      'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
  })

export type LocationMetrics = z.infer<typeof LocationMetricsSchema>

export const NotificationsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. The notifications resource name.' })
      .exactOptional(),
    notificationTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
      })
      .exactOptional(),
    topicName: z
      .string()
      .meta({
        description:
          'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
  })

export type Notifications = z.infer<typeof NotificationsSchema>

export const PhoneInputSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({
        description:
          'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input for PHONE_CALL/SMS verification.' })

export type PhoneInput = z.infer<typeof PhoneInputSchema>

export const ReportGoogleLocationRequestSchema = z
  .object({
    locationGroupName: z
      .string()
      .meta({
        description:
          'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
      })
      .exactOptional(),
    reportReasonBadLocation: z
      .enum([
        'BAD_LOCATION_REASON_UNSPECIFIED',
        'NOT_A_LOCATION',
        'PERMANENTLY_CLOSED',
        'DOES_NOT_EXIST',
        'SPAM',
        'NOT_A_BUSINESS',
        'MOVED',
        'DUPLICATE',
      ])
      .meta({
        description:
          'The reason for which the user is reporting this location when the issue is with the location itself.',
      })
      .exactOptional(),
    reportReasonBadRecommendation: z
      .enum([
        'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
        'NOT_A_STORE_FRONT',
        'NOT_PART_OF_SUGGESTED_CHAIN',
        'IRRELEVANT',
      ])
      .meta({
        description:
          'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
      })
      .exactOptional(),
    reportReasonElaboration: z
      .string()
      .meta({
        description:
          'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
      })
      .exactOptional(),
    reportReasonLanguageCode: z
      .string()
      .meta({
        description: 'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for reporting a GoogleLocation.' })

export type ReportGoogleLocationRequest = z.infer<typeof ReportGoogleLocationRequestSchema>

export const ReportLocalPostInsightsRequestSchema = z
  .object({
    basicRequest: BasicMetricsRequestSchema.meta({
      description:
        'A request to include basic metric insights in the report. This request applies to all posts requested.',
    }).exactOptional(),
    localPostNames: z
      .array(z.string())
      .meta({
        description:
          'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Insights.ReportLocalPostInsights' })

export type ReportLocalPostInsightsRequest = z.infer<typeof ReportLocalPostInsightsRequestSchema>

export const ReportLocalPostInsightsResponseSchema = z
  .object({
    localPostMetrics: z
      .array(LocalPostMetricsSchema)
      .meta({ description: 'One entry per requested post corresponding to this location.' })
      .exactOptional(),
    name: z.string().exactOptional(),
    timeZone: z
      .string()
      .meta({ description: "Time zone (IANA timezone IDs, eg, 'Europe/London') of the location." })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Insights.ReportLocalPostInsights' })

export type ReportLocalPostInsightsResponse = z.infer<typeof ReportLocalPostInsightsResponseSchema>

export const ReportLocationInsightsRequestSchema = z
  .object({
    basicRequest: BasicMetricsRequestSchema.meta({
      description: 'A request to include basic metric insights in the report.',
    }).exactOptional(),
    drivingDirectionsRequest: DrivingDirectionMetricsRequestSchema.meta({
      description: 'A request to include insights about driving-direction requests in the report.',
    }).exactOptional(),
    locationNames: z
      .array(z.string())
      .meta({
        description: 'A collection of locations to fetch insights for, specified by their names.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Insights.ReportLocationInsights.' })

export type ReportLocationInsightsRequest = z.infer<typeof ReportLocationInsightsRequestSchema>

export const ReportLocationInsightsResponseSchema = z
  .object({
    locationDrivingDirectionMetrics: z
      .array(LocationDrivingDirectionMetricsSchema)
      .meta({ description: 'A collection of values for driving direction-related metrics.' })
      .exactOptional(),
    locationMetrics: z
      .array(LocationMetricsSchema)
      .meta({ description: 'A collection of metric values by location.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `Insights.ReportLocationInsights`.' })

export type ReportLocationInsightsResponse = z.infer<typeof ReportLocationInsightsResponseSchema>

export const SearchChainsResponseSchema = z
  .object({
    chains: z
      .array(ChainSchema)
      .meta({
        description:
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for Locations.SearchChains.' })

export type SearchChainsResponse = z.infer<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = z
  .object({
    location: LocationSchema.meta({
      description:
        'Location to search for. If provided, will find locations which match the provided location details.',
    }).exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      })
      .exactOptional(),
    resultCount: z
      .int32()
      .meta({
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsRequest = z.infer<typeof SearchGoogleLocationsRequestSchema>

export const SearchGoogleLocationsResponseSchema = z
  .object({
    googleLocations: z
      .array(GoogleLocationSchema)
      .meta({
        description:
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for GoogleLocations.SearchGoogleLocations.' })

export type SearchGoogleLocationsResponse = z.infer<typeof SearchGoogleLocationsResponseSchema>

export const StructuredServiceItemSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of structured service item. The character limit is 300.',
      })
      .exactOptional(),
    serviceTypeId: z
      .string()
      .meta({
        description:
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  })

export type StructuredServiceItem = z.infer<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = z
  .object({
    freeFormServiceItem: FreeFormServiceItemSchema.meta({
      description: 'This field will be set case of free-form services data.',
    }).exactOptional(),
    isOffered: z
      .boolean()
      .meta({
        description:
          'Optional. This field decides whether or not the input service is offered by the merchant.',
      })
      .exactOptional(),
    price: MoneySchema.meta({
      description:
        'Optional. Represents the monetary price of the service item. We recommend that currency_code and units should be set when including a price.',
    }).exactOptional(),
    structuredServiceItem: StructuredServiceItemSchema.meta({
      description: 'This field will be set case of structured services data.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  })

export type ServiceItem = z.infer<typeof ServiceItemSchema>

export const ServiceListSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
      })
      .exactOptional(),
    serviceItems: z
      .array(ServiceItemSchema)
      .meta({
        description:
          'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A service list containing one or more service items.' })

export type ServiceList = z.infer<typeof ServiceListSchema>

export const StartUploadMediaItemDataRequestSchema = z
  .object({})
  .meta({ description: 'Request message for Media.StartUploadMediaItemData.' })

export type StartUploadMediaItemDataRequest = z.infer<typeof StartUploadMediaItemDataRequestSchema>

export const TransferLocationRequestSchema = z
  .object({
    toAccount: z
      .string()
      .meta({
        description:
          'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Locations.TransferLocation.' })

export type TransferLocationRequest = z.infer<typeof TransferLocationRequestSchema>

export const UpsertAnswerRequestSchema = z
  .object({ answer: AnswerSchema.meta({ description: 'The new answer.' }).exactOptional() })
  .meta({ description: 'Request message for QuestionsAndAnswers.UpsertAnswer' })

export type UpsertAnswerRequest = z.infer<typeof UpsertAnswerRequestSchema>

export const VerifyLocationRequestSchema = z
  .object({
    addressInput: AddressInputSchema.meta({
      description: 'The input for ADDRESS method.',
    }).exactOptional(),
    context: ServiceBusinessContextSchema.meta({
      description:
        'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
    }).exactOptional(),
    emailInput: EmailInputSchema.meta({
      description: 'The input for EMAIL method.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process.',
      })
      .exactOptional(),
    method: z
      .enum(['VERIFICATION_METHOD_UNSPECIFIED', 'ADDRESS', 'EMAIL', 'PHONE_CALL', 'SMS', 'AUTO'])
      .meta({ description: 'Verification method.' })
      .exactOptional(),
    phoneInput: PhoneInputSchema.meta({
      description: 'The input for PHONE_CALL/SMS method',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for Verifications.VerifyLocation.' })

export type VerifyLocationRequest = z.infer<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = z
  .object({
    verification: VerificationSchema.meta({
      description: 'The created verification request.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for Verifications.VerifyLocation.' })

export type VerifyLocationResponse = z.infer<typeof VerifyLocationResponseSchema>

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

export const getV4AccountsHandler = defineHandler({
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
    name: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAccountsResponseSchema,
})

export const postV4AccountsHandler = defineHandler({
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
    primaryOwner: z.string().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getV4AttributesHandler = defineHandler({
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
    categoryId: z.string().exactOptional(),
    country: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    name: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAttributeMetadataResponseSchema,
})

export const getV4CategoriesHandler = defineHandler({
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
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    regionCode: z.string().exactOptional(),
    searchTerm: z.string().exactOptional(),
    view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListBusinessCategoriesResponseSchema,
})

export const getV4CategoriesBatchGetHandler = defineHandler({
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
    categoryIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    languageCode: z.string().exactOptional(),
    regionCode: z.string().exactOptional(),
    view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: BatchGetBusinessCategoriesResponseSchema,
})

export const getV4ChainsSearchHandler = defineHandler({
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
    chainDisplayName: z.string().exactOptional(),
    resultCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SearchChainsResponseSchema,
})

export const postV4GoogleLocationsSearchHandler = defineHandler({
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
  json: SearchGoogleLocationsRequestSchema,
  response: SearchGoogleLocationsResponseSchema,
})

export const getV4NameHandler = defineHandler({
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
  response: ChainSchema,
})

export const putV4NameHandler = defineHandler({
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
  json: NotificationsSchema,
  response: NotificationsSchema,
})

export const deleteV4NameHandler = defineHandler({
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

export const patchV4NameHandler = defineHandler({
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
  }),
  json: QuestionSchema,
  response: QuestionSchema,
})

export const postV4NameLocalPostsReportInsightsHandler = defineHandler({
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
  json: ReportLocalPostInsightsRequestSchema,
  response: ReportLocalPostInsightsResponseSchema,
})

export const postV4NameLocationsBatchGetHandler = defineHandler({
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
  json: BatchGetLocationsRequestSchema,
  response: BatchGetLocationsResponseSchema,
})

export const postV4NameLocationsBatchGetReviewsHandler = defineHandler({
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
  json: BatchGetReviewsRequestSchema,
  response: BatchGetReviewsResponseSchema,
})

export const postV4NameLocationsReportInsightsHandler = defineHandler({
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
  json: ReportLocationInsightsRequestSchema,
  response: ReportLocationInsightsResponseSchema,
})

export const putV4NameReplyHandler = defineHandler({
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
  json: ReviewReplySchema,
  response: ReviewReplySchema,
})

export const deleteV4NameReplyHandler = defineHandler({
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

export const postV4NameAcceptHandler = defineHandler({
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

export const postV4NameAssociateHandler = defineHandler({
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
  json: AssociateLocationRequestSchema,
  response: EmptySchema,
})

export const postV4NameClearAssociationHandler = defineHandler({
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
  json: ClearLocationAssociationRequestSchema,
  response: EmptySchema,
})

export const postV4NameCompleteHandler = defineHandler({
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
  json: CompleteVerificationRequestSchema,
  response: CompleteVerificationResponseSchema,
})

export const postV4NameDeclineHandler = defineHandler({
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

export const postV4NameFetchVerificationOptionsHandler = defineHandler({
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
  json: FetchVerificationOptionsRequestSchema,
  response: FetchVerificationOptionsResponseSchema,
})

export const postV4NameFindMatchesHandler = defineHandler({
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
  json: FindMatchingLocationsRequestSchema,
  response: FindMatchingLocationsResponseSchema,
})

export const postV4NameGenerateAccountNumberHandler = defineHandler({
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
  json: GenerateAccountNumberRequestSchema,
  response: AccountSchema,
})

export const getV4NameGetGoogleUpdatedHandler = defineHandler({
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
    readMask: z.string().exactOptional(),
  }),
  response: GetGoogleUpdatedLodgingResponseSchema,
})

export const getV4NameGoogleUpdatedHandler = defineHandler({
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
  response: GoogleUpdatedLocationSchema,
})

export const getV4NameRecommendGoogleLocationsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRecommendedGoogleLocationsResponseSchema,
})

export const postV4NameReportHandler = defineHandler({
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
  json: ReportGoogleLocationRequestSchema,
  response: EmptySchema,
})

export const postV4NameTransferHandler = defineHandler({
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
  response: LocationSchema,
})

export const postV4NameVerifyHandler = defineHandler({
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
  json: VerifyLocationRequestSchema,
  response: VerifyLocationResponseSchema,
})

export const getV4ParentAdminsHandler = defineHandler({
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

export const postV4ParentAdminsHandler = defineHandler({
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

export const getV4ParentAnswersHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAnswersResponseSchema,
})

export const deleteV4ParentAnswersDeleteHandler = defineHandler({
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
  response: EmptySchema,
})

export const postV4ParentAnswersUpsertHandler = defineHandler({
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
  json: UpsertAnswerRequestSchema,
  response: AnswerSchema,
})

export const getV4ParentInsuranceNetworksHandler = defineHandler({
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
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInsuranceNetworksResponseSchema,
})

export const getV4ParentInvitationsHandler = defineHandler({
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
    targetType: z.enum(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']).exactOptional(),
  }),
  response: ListInvitationsResponseSchema,
})

export const getV4ParentLocalPostsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocalPostsResponseSchema,
})

export const postV4ParentLocalPostsHandler = defineHandler({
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
  json: LocalPostSchema,
  response: LocalPostSchema,
})

export const getV4ParentLocationsHandler = defineHandler({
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
    languageCode: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const postV4ParentLocationsHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: LocationSchema,
  response: LocationSchema,
})

export const getV4ParentMediaHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListMediaItemsResponseSchema,
})

export const postV4ParentMediaHandler = defineHandler({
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
  json: MediaItemSchema,
  response: MediaItemSchema,
})

export const getV4ParentMediaCustomersHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCustomerMediaItemsResponseSchema,
})

export const postV4ParentMediaStartUploadHandler = defineHandler({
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
  json: StartUploadMediaItemDataRequestSchema,
  response: MediaItemDataRefSchema,
})

export const getV4ParentQuestionsHandler = defineHandler({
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
    answersPerQuestion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListQuestionsResponseSchema,
})

export const postV4ParentQuestionsHandler = defineHandler({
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
  json: QuestionSchema,
  response: QuestionSchema,
})

export const getV4ParentReviewsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReviewsResponseSchema,
})

export const getV4ParentVerificationsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVerificationsResponseSchema,
})
