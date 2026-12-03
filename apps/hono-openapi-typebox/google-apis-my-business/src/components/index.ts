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

export const AccessibilitySchema = Type.Object(
  {
    mobilityAccessible: Type.Optional(
      Type.Boolean({
        description:
          'Mobility accessible. Throughout the property there are physical adaptations to ease the stay of a person in a wheelchair, such as auto-opening doors, wide elevators, wide bathrooms or ramps.',
      }),
    ),
    mobilityAccessibleElevator: Type.Optional(
      Type.Boolean({
        description:
          'Mobility accessible elevator. A lift that transports people from one level to another and is built to accommodate a wheelchair-using passenger owing to the width of its doors and placement of call buttons.',
      }),
    ),
    mobilityAccessibleElevatorException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility accessible elevator exception.' },
      ),
    ),
    mobilityAccessibleException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility accessible exception.' },
      ),
    ),
    mobilityAccessibleParking: Type.Optional(
      Type.Boolean({
        description:
          'Mobility accessible parking. The presence of a marked, designated area of prescribed size in which only registered, labeled vehicles transporting a person with physical challenges may park.',
      }),
    ),
    mobilityAccessibleParkingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility accessible parking exception.' },
      ),
    ),
    mobilityAccessiblePool: Type.Optional(
      Type.Boolean({
        description:
          'Mobility accessible pool. A swimming pool equipped with a mechanical chair that can be lowered and raised for the purpose of moving physically challenged guests into and out of the pool. May be powered by electricity or water. Also known as pool lift.',
      }),
    ),
    mobilityAccessiblePoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility accessible pool exception.' },
      ),
    ),
  },
  {
    ref: 'Accessibility',
    description:
      'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
  },
)

export type Accessibility = Static<typeof AccessibilitySchema>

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
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See http://cldr.unicode.org/ and http://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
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
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an i18n-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type PostalAddress = Static<typeof PostalAddressSchema>

export const OrganizationInfoSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({ description: 'The contact number for the organization.' }),
    ),
    postalAddress: Type.Optional(PostalAddressSchema),
    registeredDomain: Type.Optional(
      Type.String({ description: 'The registered domain for the account.' }),
    ),
  },
  { ref: 'OrganizationInfo', description: 'Additional Info stored for an organization.' },
)

export type OrganizationInfo = Static<typeof OrganizationInfoSchema>

export const AccountStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_STATUS_UNSPECIFIED'),
          Type.Literal('VERIFIED'),
          Type.Literal('UNVERIFIED'),
          Type.Literal('VERIFICATION_REQUESTED'),
        ],
        {
          description:
            'If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
        },
      ),
    ),
  },
  {
    ref: 'AccountState',
    description:
      'Indicates status of the account, such as whether the account has been verified by Google.',
  },
)

export type AccountState = Static<typeof AccountStateSchema>

export const AccountSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        description:
          'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({ description: 'Account reference number if provisioned.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The resource name, in the format `accounts/{account_id}`.' }),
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
          description:
            'Output only. Specifies the PermissionLevel the caller has for this account.',
        },
      ),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_ROLE_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('CO_OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('COMMUNITY_MANAGER'),
        ],
        { description: 'Output only. Specifies the AccountRole the caller has for this account.' },
      ),
    ),
    state: Type.Optional(AccountStateSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_TYPE_UNSPECIFIED'),
          Type.Literal('PERSONAL'),
          Type.Literal('LOCATION_GROUP'),
          Type.Literal('USER_GROUP'),
          Type.Literal('ORGANIZATION'),
        ],
        { description: 'Output only. Specifies the AccountType of this account.' },
      ),
    ),
  },
  {
    ref: 'Account',
    description:
      "An account is a container for your business's locations. If you are the only user who manages locations for your business, you can use your personal Google Account. To share management of locations with multiple users, [create a business account] (https://support.google.com/business/answer/6085339?ref_topic=6085325).",
  },
)

export type Account = Static<typeof AccountSchema>

export const ActivitiesSchema = Type.Object(
  {
    beachAccess: Type.Optional(
      Type.Boolean({
        description:
          "Beach access. The hotel property is in close proximity to a beach and offers a way to get to that beach. This can include a route to the beach such as stairs down if hotel is on a bluff, or a short trail. Not the same as beachfront (with beach access, the hotel's proximity is close to but not right on the beach).",
      }),
    ),
    beachAccessException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Beach access exception.' },
      ),
    ),
    beachFront: Type.Optional(
      Type.Boolean({
        description:
          'Breach front. The hotel property is physically located on the beach alongside an ocean, sea, gulf, or bay. It is not on a lake, river, stream, or pond. The hotel is not separated from the beach by a public road allowing vehicular, pedestrian, or bicycle traffic.',
      }),
    ),
    beachFrontException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Beach front exception.' },
      ),
    ),
    bicycleRental: Type.Optional(
      Type.Boolean({
        description:
          'Bicycle rental. The hotel owns bicycles that it permits guests to borrow and use. Can be free or for a fee.',
      }),
    ),
    bicycleRentalException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bicycle rental exception.' },
      ),
    ),
    boutiqueStores: Type.Optional(
      Type.Boolean({
        description:
          'Boutique stores. There are stores selling clothing, jewelry, art and decor either on hotel premises or very close by. Does not refer to the hotel gift shop or convenience store.',
      }),
    ),
    boutiqueStoresException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Boutique stores exception.' },
      ),
    ),
    casino: Type.Optional(
      Type.Boolean({
        description:
          'Casino. A space designated for gambling and gaming featuring croupier-run table and card games, as well as electronic slot machines. May be on hotel premises or located nearby.',
      }),
    ),
    casinoException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Casino exception.' },
      ),
    ),
    freeBicycleRental: Type.Optional(
      Type.Boolean({
        description:
          'Free bicycle rental. The hotel owns bicycles that it permits guests to borrow and use for free.',
      }),
    ),
    freeBicycleRentalException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free bicycle rental exception.' },
      ),
    ),
    freeWatercraftRental: Type.Optional(
      Type.Boolean({
        description:
          'Free watercraft rental. The hotel owns watercraft that it permits guests to borrow and use for free.',
      }),
    ),
    freeWatercraftRentalException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free Watercraft rental exception.' },
      ),
    ),
    gameRoom: Type.Optional(
      Type.Boolean({
        description:
          'Game room. There is a room at the hotel containing electronic machines for play such as pinball, prize machines, driving simulators, and other items commonly found at a family fun center or arcade. May also include non-electronic games like pool, foosball, darts, and more. May or may not be designed for children. Also known as arcade, fun room, or family fun center.',
      }),
    ),
    gameRoomException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Game room exception.' },
      ),
    ),
    golf: Type.Optional(
      Type.Boolean({
        description:
          'Golf. There is a golf course on hotel grounds or there is a nearby, independently run golf course that allows use by hotel guests. Can be free or for a fee.',
      }),
    ),
    golfException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Golf exception.' },
      ),
    ),
    horsebackRiding: Type.Optional(
      Type.Boolean({
        description:
          'Horseback riding. The hotel has a horse barn onsite or an affiliation with a nearby barn to allow for guests to sit astride a horse and direct it to walk, trot, cantor, gallop and/or jump. Can be in a riding ring, on designated paths, or in the wilderness. May or may not involve instruction.',
      }),
    ),
    horsebackRidingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Horseback riding exception.' },
      ),
    ),
    nightclub: Type.Optional(
      Type.Boolean({
        description:
          'Nightclub. There is a room at the hotel with a bar, a dance floor, and seating where designated staffers play dance music. There may also be a designated area for the performance of live music, singing and comedy acts.',
      }),
    ),
    nightclubException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Nightclub exception.' },
      ),
    ),
    privateBeach: Type.Optional(
      Type.Boolean({
        description:
          'Private beach. The beach which is in close proximity to the hotel is open only to guests.',
      }),
    ),
    privateBeachException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Private beach exception.' },
      ),
    ),
    scuba: Type.Optional(
      Type.Boolean({
        description:
          'Scuba. The provision for guests to dive under naturally occurring water fitted with a self-contained underwater breathing apparatus (SCUBA) for the purpose of exploring underwater life. Apparatus consists of a tank providing oxygen to the diver through a mask. Requires certification of the diver and supervision. The hotel may have the activity at its own waterfront or have an affiliation with a nearby facility. Required equipment is most often supplied to guests. Can be free or for a fee. Not snorkeling. Not done in a swimming pool.',
      }),
    ),
    scubaException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Scuba exception.' },
      ),
    ),
    snorkeling: Type.Optional(
      Type.Boolean({
        description:
          'Snorkeling. The provision for guests to participate in a recreational water activity in which swimmers wear a diving mask, a simple, shaped breathing tube and flippers/swim fins for the purpose of exploring below the surface of an ocean, gulf or lake. Does not usually require user certification or professional supervision. Equipment may or may not be available for rent or purchase. Not scuba diving.',
      }),
    ),
    snorkelingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Snorkeling exception.' },
      ),
    ),
    tennis: Type.Optional(
      Type.Boolean({
        description:
          'Tennis. The hotel has the requisite court(s) on site or has an affiliation with a nearby facility for the purpose of providing guests with the opportunity to play a two-sided court-based game in which players use a stringed racquet to hit a ball across a net to the side of the opposing player. The court can be indoors or outdoors. Instructors, racquets and balls may or may not be provided.',
      }),
    ),
    tennisException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Tennis exception.' },
      ),
    ),
    waterSkiing: Type.Optional(
      Type.Boolean({
        description:
          'Water skiing. The provision of giving guests the opportunity to be pulled across naturally occurring water while standing on skis and holding a tow rope attached to a motorboat. Can occur on hotel premises or at a nearby waterfront. Most often performed in a lake or ocean.',
      }),
    ),
    waterSkiingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Water skiing exception.' },
      ),
    ),
    watercraftRental: Type.Optional(
      Type.Boolean({
        description:
          'Watercraft rental. The hotel owns water vessels that it permits guests to borrow and use. Can be free or for a fee. Watercraft may include boats, pedal boats, rowboats, sailboats, powerboats, canoes, kayaks, or personal watercraft (such as a Jet Ski).',
      }),
    ),
    watercraftRentalException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Watercraft rental exception.' },
      ),
    ),
  },
  { ref: 'Activities', description: 'Amenities and features related to leisure and play.' },
)

export type Activities = Static<typeof ActivitiesSchema>

export const AdWordsLocationExtensionsSchema = Type.Object(
  {
    adPhone: Type.Optional(
      Type.String({
        description:
          "An alternate phone number to display on AdWords location extensions instead of the location's primary phone number.",
      }),
    ),
  },
  {
    ref: 'AdWordsLocationExtensions',
    description: 'Additional information that is surfaced in AdWords.',
  },
)

export type AdWordsLocationExtensions = Static<typeof AdWordsLocationExtensionsSchema>

export const AddressInputSchema = Type.Object(
  {
    mailerContactName: Type.Optional(
      Type.String({ description: 'Contact name the mail should be sent to.' }),
    ),
  },
  { ref: 'AddressInput', description: 'Input for ADDRESS verification.' },
)

export type AddressInput = Static<typeof AddressInputSchema>

export const AddressVerificationDataSchema = Type.Object(
  {
    address: Type.Optional(PostalAddressSchema),
    businessName: Type.Optional(Type.String({ description: "Merchant's business name." })),
  },
  {
    ref: 'AddressVerificationData',
    description: 'Display data for verifications through postcard.',
  },
)

export type AddressVerificationData = Static<typeof AddressVerificationDataSchema>

export const AdminSchema = Type.Object(
  {
    adminName: Type.Optional(
      Type.String({
        description:
          "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
      }),
    ),
    pendingInvitation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMIN_ROLE_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('CO_OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('COMMUNITY_MANAGER'),
        ],
        {
          description:
            'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
        },
      ),
    ),
  },
  { ref: 'Admin', description: 'An administrator of an Account or a Location.' },
)

export type Admin = Static<typeof AdminSchema>

export const AuthorSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the user' })),
    profilePhotoUrl: Type.Optional(
      Type.String({ description: 'The profile photo URL of the user.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHOR_TYPE_UNSPECIFIED'),
          Type.Literal('REGULAR_USER'),
          Type.Literal('LOCAL_GUIDE'),
          Type.Literal('MERCHANT'),
        ],
        { description: 'The type of user the author is.' },
      ),
    ),
  },
  { ref: 'Author', description: 'Represents the author of a question or answer' },
)

export type Author = Static<typeof AuthorSchema>

export const AnswerSchema = Type.Object(
  {
    author: Type.Optional(AuthorSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The timestamp for when the answer was written.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique name for the answer accounts/*/locations/*/questions/*/answers/*',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the answer was last modified.',
      }),
    ),
    upvoteCount: Type.Optional(
      Type.Integer({ description: 'Output only. The number of upvotes for the answer.' }),
    ),
  },
  { ref: 'Answer', description: 'Represents an answer to a question' },
)

export type Answer = Static<typeof AnswerSchema>

export const AssociateLocationRequestSchema = Type.Object(
  {
    placeId: Type.Optional(
      Type.String({
        description: 'The association to establish. If not set, it indicates no match.',
      }),
    ),
  },
  {
    ref: 'AssociateLocationRequest',
    description: 'Request message for Locations.AssociateLocationRequest.',
  },
)

export type AssociateLocationRequest = Static<typeof AssociateLocationRequestSchema>

export const RepeatedEnumAttributeValueSchema = Type.Object(
  {
    setValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Enum values that are set.' }),
    ),
    unsetValues: Type.Optional(
      Type.Array(Type.String(), { description: 'Enum values that are unset.' }),
    ),
  },
  {
    ref: 'RepeatedEnumAttributeValue',
    description:
      'Values for an attribute with a `value_type` of REPEATED_ENUM. This consists of two lists of value IDs: those that are set (true) and those that are unset (false). Values absent are considered unknown. At least one value must be specified.',
  },
)

export type RepeatedEnumAttributeValue = Static<typeof RepeatedEnumAttributeValueSchema>

export const UrlAttributeValueSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The URL.' })) },
  { ref: 'UrlAttributeValue', description: 'Values for an attribute with a `value_type` of URL.' },
)

export type UrlAttributeValue = Static<typeof UrlAttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    attributeId: Type.Optional(
      Type.String({
        description: 'The ID of the attribute. Attribute IDs are provided by Google.',
      }),
    ),
    repeatedEnumValue: Type.Optional(RepeatedEnumAttributeValueSchema),
    urlValues: Type.Optional(
      Type.Array(UrlAttributeValueSchema, {
        description:
          'When the attribute value type is URL, this field contains the value(s) for this attribute, and the other values fields must be empty.',
      }),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('BOOL'),
          Type.Literal('ENUM'),
          Type.Literal('URL'),
          Type.Literal('REPEATED_ENUM'),
        ],
        {
          description:
            'Output only. The type of value that this attribute contains. This should be used to determine how to interpret the value.',
        },
      ),
    ),
    values: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'The values for this attribute. The type of the values supplied must match that expected for that attribute; see [AttributeValueType](/my-business/reference/rest/v4/AttributeValueType). This is a repeated field where multiple attribute values may be provided. Attribute types only support one value.',
      }),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'A location attribute. Attributes provide additional information about a location. The attributes that can be set on a location may vary based on the properties of that location (for example, category). Available attributes are determined by Google and may be added and removed without API changes.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeValueMetadataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name for this value, localized where available; otherwise, in English. The value display name is intended to be used in context with the attribute display name. For example, for a "WiFi" enum attribute, this could contain "Paid" to represent paid Wi-Fi.',
      }),
    ),
    value: Type.Optional(Type.Any({ description: 'The attribute value.' })),
  },
  { ref: 'AttributeValueMetadata', description: 'Metadata for supported attribute values.' },
)

export type AttributeValueMetadata = Static<typeof AttributeValueMetadataSchema>

export const AttributeMetadataSchema = Type.Object(
  {
    attributeId: Type.Optional(Type.String({ description: 'The ID of the attribute.' })),
    displayName: Type.Optional(
      Type.String({
        description:
          'The localized display name for the attribute, if available; otherwise, the English display name.',
      }),
    ),
    groupDisplayName: Type.Optional(
      Type.String({
        description:
          'The localized display name of the group that contains this attribute, if available; otherwise, the English group name. Related attributes are collected into a group and should be displayed together under the heading given here.',
      }),
    ),
    isDeprecated: Type.Optional(
      Type.Boolean({
        description:
          'If true, the attribute is deprecated and should no longer be used. If deprecated, updating this attribute will not result in an error, but updates will not be saved. At some point after being deprecated, the attribute will be removed entirely and it will become an error.',
      }),
    ),
    isRepeatable: Type.Optional(
      Type.Boolean({
        description:
          'If true, the attribute supports multiple values. If false, only a single value should be provided.',
      }),
    ),
    valueMetadata: Type.Optional(
      Type.Array(AttributeValueMetadataSchema, {
        description:
          'For some types of attributes (for example, enums), a list of supported values and corresponding display names for those values is provided.',
      }),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('BOOL'),
          Type.Literal('ENUM'),
          Type.Literal('URL'),
          Type.Literal('REPEATED_ENUM'),
        ],
        {
          description:
            'The value type for the attribute. Values set and retrieved should be expected to be of this type.',
        },
      ),
    ),
  },
  {
    ref: 'AttributeMetadata',
    description:
      'Metadata for an attribute. Contains display information for the attribute, including a localized name and a heading for grouping related attributes together.',
  },
)

export type AttributeMetadata = Static<typeof AttributeMetadataSchema>

export const AttributionSchema = Type.Object(
  {
    profileName: Type.Optional(
      Type.String({ description: 'The user name to attribute the media item to.' }),
    ),
    profilePhotoUrl: Type.Optional(
      Type.String({ description: "URL of the attributed user's profile photo thumbnail." }),
    ),
    profileUrl: Type.Optional(
      Type.String({ description: "The URL of the attributed user's Google Maps profile page." }),
    ),
    takedownUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the takedown page, where the media item can be reported if it is inappropriate.',
      }),
    ),
  },
  {
    ref: 'Attribution',
    description:
      "Attribution information for customer media items, such as the contributor's name and profile picture.",
  },
)

export type Attribution = Static<typeof AttributionSchema>

export const MetricRequestSchema = Type.Object(
  {
    metric: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('ALL'),
          Type.Literal('QUERIES_DIRECT'),
          Type.Literal('QUERIES_INDIRECT'),
          Type.Literal('QUERIES_CHAIN'),
          Type.Literal('VIEWS_MAPS'),
          Type.Literal('VIEWS_SEARCH'),
          Type.Literal('ACTIONS_WEBSITE'),
          Type.Literal('ACTIONS_PHONE'),
          Type.Literal('ACTIONS_DRIVING_DIRECTIONS'),
          Type.Literal('PHOTOS_VIEWS_MERCHANT'),
          Type.Literal('PHOTOS_VIEWS_CUSTOMERS'),
          Type.Literal('PHOTOS_COUNT_MERCHANT'),
          Type.Literal('PHOTOS_COUNT_CUSTOMERS'),
          Type.Literal('LOCAL_POST_VIEWS_SEARCH'),
          Type.Literal('LOCAL_POST_ACTIONS_CALL_TO_ACTION'),
        ],
        { description: 'The requested metric.' },
      ),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_OPTION_UNSPECIFIED'),
          Type.Literal('AGGREGATED_TOTAL'),
          Type.Literal('AGGREGATED_DAILY'),
          Type.Literal('BREAKDOWN_DAY_OF_WEEK'),
          Type.Literal('BREAKDOWN_HOUR_OF_DAY'),
        ]),
        { description: 'How the values should appear when returned.' },
      ),
    ),
  },
  {
    ref: 'MetricRequest',
    description:
      'A request to return values for one metric and the options for how those values should be returned.',
  },
)

export type MetricRequest = Static<typeof MetricRequestSchema>

export const TimeRangeSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Epoch timestamp for the end of the range (exclusive).' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Epoch timestamp for the start of the range (inclusive).' }),
    ),
  },
  {
    ref: 'TimeRange',
    description:
      'A range of time. Data will be pulled over the range as a half-open inverval (that is, [start_time, end_time)).',
  },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const BasicMetricsRequestSchema = Type.Object(
  {
    metricRequests: Type.Optional(
      Type.Array(MetricRequestSchema, {
        description:
          'A collection of metrics to return values for including the options for how the data should be returned.',
      }),
    ),
    timeRange: Type.Optional(TimeRangeSchema),
  },
  { ref: 'BasicMetricsRequest', description: 'A request for basic metric insights.' },
)

export type BasicMetricsRequest = Static<typeof BasicMetricsRequestSchema>

export const MoreHoursTypeSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable English display name for the hours type.',
        readOnly: true,
      }),
    ),
    hoursTypeId: Type.Optional(
      Type.String({
        description: 'Output only. A stable ID provided by Google for this hours type.',
        readOnly: true,
      }),
    ),
    localizedDisplayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable localized display name for the hours type.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MoreHoursType',
    description: 'More hours types that a business can offers, in addition to its regular hours.',
  },
)

export type MoreHoursType = Static<typeof MoreHoursTypeSchema>

export const ServiceTypeSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. The human-readable display name for the service type.',
        readOnly: true,
      }),
    ),
    serviceTypeId: Type.Optional(
      Type.String({
        description: 'Output only. A stable ID (provided by Google) for this service type.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ServiceType',
    description: 'A message describing a service type that the business offers.',
  },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const CategorySchema = Type.Object(
  {
    categoryId: Type.Optional(
      Type.String({
        description:
          '@OutputOnly. A stable ID (provided by Google) for this category. The `category_id` must be specified when modifying the category (when creating or updating a location).',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          '@OutputOnly. The human-readable name of the category. This is set when reading the location. When modifying the location, `category_id` must be set.',
      }),
    ),
    moreHoursTypes: Type.Optional(
      Type.Array(MoreHoursTypeSchema, {
        description: 'Output only. More hours types that are available for this business category.',
        readOnly: true,
      }),
    ),
    serviceTypes: Type.Optional(
      Type.Array(ServiceTypeSchema, {
        description:
          '@OutputOnly. A list of all the service types that are available for this business category.',
      }),
    ),
  },
  {
    ref: 'Category',
    description:
      'A category describing what this business is (not what it does). For a list of valid category IDs, and the mappings to their human-readable names, see [categories.list](https://developers.google.com/my-business/reference/rest/v4/categories/list).',
  },
)

export type Category = Static<typeof CategorySchema>

export const BatchGetBusinessCategoriesResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(CategorySchema, {
        description:
          'Categories that match the GConcept ids provided in the request. They will not come in the same order as category ids in the request.',
      }),
    ),
  },
  {
    ref: 'BatchGetBusinessCategoriesResponse',
    description: 'Response message for BusinessCategories.BatchGetBusinessCategories.',
  },
)

export type BatchGetBusinessCategoriesResponse = Static<
  typeof BatchGetBusinessCategoriesResponseSchema
>

export const BatchGetLocationsRequestSchema = Type.Object(
  {
    locationNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of locations to fetch, specified by their names.',
      }),
    ),
  },
  {
    ref: 'BatchGetLocationsRequest',
    description: 'Request message for Locations.BatchGetLocations.',
  },
)

export type BatchGetLocationsRequest = Static<typeof BatchGetLocationsRequestSchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const LocationKeySchema = Type.Object(
  {
    explicitNoPlaceId: Type.Optional(
      Type.Boolean({
        description:
          'Output only. A value of true indicates that an unset place ID is deliberate, which is different from no association being made yet.',
      }),
    ),
    placeId: Type.Optional(
      Type.String({
        description:
          'If this location has been verified and is connected to/appears on Google Maps, this field is populated with the place ID for the location. This ID can be used in various Places APIs. If this location is unverified, this field may be populated if the location has been associated with a place that appears on Google Maps. This field can be set during Create calls, but not for Update. The additional `explicit_no_place_id` bool qualifies whether an unset place ID is deliberate or not.',
      }),
    ),
    plusPageId: Type.Optional(
      Type.String({
        description:
          'Output only. If this location has a Google+ page associated with it, this is populated with the Google+ page ID for this location.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Output only. The `request_id` used to create this location. May be empty if this location was created outside of the Google My Business API or Business Profile Locations.',
      }),
    ),
  },
  { ref: 'LocationKey', description: 'Alternate/surrogate key references for a location.' },
)

export type LocationKey = Static<typeof LocationKeySchema>

export const LocationStateSchema = Type.Object(
  {
    canDelete: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the location can be deleted using the Google My Business API.',
      }),
    ),
    canHaveFoodMenus: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing is eligible for food menu.',
        readOnly: true,
      }),
    ),
    canModifyServiceList: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the listing can modify a ServiceList.',
        readOnly: true,
      }),
    ),
    canOperateHealthData: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location can operate on Health data.',
        readOnly: true,
      }),
    ),
    canOperateLodgingData: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location can operate on Lodging data.',
        readOnly: true,
      }),
    ),
    canUpdate: Type.Optional(
      Type.Boolean({ description: 'Output only. Indicates whether the location can be updated.' }),
    ),
    hasPendingEdits: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether any of this Location's properties are in the edit pending state.",
      }),
    ),
    hasPendingVerification: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the location has pending verification requests.',
      }),
    ),
    isDisabled: Type.Optional(
      Type.Boolean({ description: 'Output only. Indicates whether the location is disabled.' }),
    ),
    isDisconnected: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the location is disconnected from a place on Google Maps.',
      }),
    ),
    isDuplicate: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the location is a duplicate of another location.',
      }),
    ),
    isGoogleUpdated: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the place ID associated with this location has updates.',
      }),
    ),
    isLocalPostApiDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether [accounts.locations.localPosts](/my-business/reference/rest/v4/accounts.locations.localPosts) is disabled for this location.',
      }),
    ),
    isPendingReview: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the review of the location is pending.',
      }),
    ),
    isPublished: Type.Optional(
      Type.Boolean({ description: 'Output only. Indicates whether the location is published.' }),
    ),
    isSuspended: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the location is suspended. Suspended locations are not visible to end users in Google products. If you believe this was a mistake, see the [help center article] (https://support.google.com/business/answer/4569145).',
      }),
    ),
    isVerified: Type.Optional(
      Type.Boolean({ description: 'Output only. Indicates whether the location is verified.' }),
    ),
    needsReverification: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the location requires reverification.',
      }),
    ),
  },
  {
    ref: 'LocationState',
    description:
      'Contains a set of booleans that reflect the [state of a Location.](https://support.google.com/business/answer/3480862)',
  },
)

export type LocationState = Static<typeof LocationStateSchema>

export const DuplicateSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCESS_UNSPECIFIED'),
          Type.Literal('ACCESS_UNKNOWN'),
          Type.Literal('ALLOWED'),
          Type.Literal('INSUFFICIENT'),
        ],
        { description: 'Indicates whether the user has access to the location it duplicates.' },
      ),
    ),
    locationName: Type.Optional(
      Type.String({
        description:
          'The resource name of the location that this duplicates. Only populated if the authenticated user has access rights to that location and that location is not deleted.',
      }),
    ),
    placeId: Type.Optional(
      Type.String({ description: 'The place ID of the location that this duplicates.' }),
    ),
  },
  {
    ref: 'Duplicate',
    description: 'Information about the location that this location duplicates.',
  },
)

export type Duplicate = Static<typeof DuplicateSchema>

export const MetadataSchema = Type.Object(
  {
    duplicate: Type.Optional(DuplicateSchema),
    mapsUrl: Type.Optional(Type.String({ description: 'A link to the location on Maps.' })),
    newReviewUrl: Type.Optional(
      Type.String({
        description:
          'A link to the page on Google Search where a customer can leave a review for the location.',
      }),
    ),
  },
  { ref: 'Metadata', description: 'Additional non-user-editable information about the location.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const TimePeriodSchema = Type.Object(
  {
    closeDay: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Indicates the day of the week this period ends on.' },
      ),
    ),
    closeTime: Type.Optional(
      Type.String({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      }),
    ),
    openDay: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Indicates the day of the week this period starts on.' },
      ),
    ),
    openTime: Type.Optional(
      Type.String({
        description:
          'Time in 24hr ISO 8601 extended format (hh:mm). Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field.',
      }),
    ),
  },
  {
    ref: 'TimePeriod',
    description:
      'Represents a span of time that the business is open, starting on the specified open day/time and closing on the specified close day/time. The closing time must occur after the opening time, for example later in the same day, or on a subsequent day.',
  },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const MoreHoursSchema = Type.Object(
  {
    hoursTypeId: Type.Optional(
      Type.String({
        description:
          'Required. Type of hours. Clients should call {#link businessCategories:BatchGet} to get supported hours types for categories of their locations.',
      }),
    ),
    periods: Type.Optional(
      Type.Array(TimePeriodSchema, {
        description:
          'Required. A collection of times that this location is open. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    ref: 'MoreHours',
    description: 'The time periods during which a location is open for certain types of business.',
  },
)

export type MoreHours = Static<typeof MoreHoursSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are google.type.TimeOfDay and `google.protobuf.Timestamp`.',
  },
)

export type Date = Static<typeof DateSchema>

export const OpenInfoSchema = Type.Object(
  {
    canReopen: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether this business is eligible for re-open.',
      }),
    ),
    openingDate: Type.Optional(DateSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPEN_FOR_BUSINESS_UNSPECIFIED'),
          Type.Literal('OPEN'),
          Type.Literal('CLOSED_PERMANENTLY'),
          Type.Literal('CLOSED_TEMPORARILY'),
        ],
        {
          description:
            'Indicates whether or not the Location is currently open for business. All locations are open by default, unless updated to be closed.',
        },
      ),
    ),
  },
  { ref: 'OpenInfo', description: 'Information related to the opening state of the business.' },
)

export type OpenInfo = Static<typeof OpenInfoSchema>

export const LabelSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the price list, section, or item.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. Display name for the price list, section, or item.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code that these strings apply for. Only one set of labels may be set per language.',
      }),
    ),
  },
  {
    ref: 'Label',
    description: 'Label to be used when displaying the price list, section, or item.',
  },
)

export type Label = Static<typeof LabelSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const ItemSchema = Type.Object(
  {
    itemId: Type.Optional(
      Type.String({
        description:
          'Required. ID for the item. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description:
          'Required. Language-tagged labels for the item. We recommend that item names be 140 characters or less, and descriptions 250 characters or less. At least one set of labels is required.',
      }),
    ),
    price: Type.Optional(MoneySchema),
  },
  {
    ref: 'Item',
    description:
      'A single list item. Each variation of an item in the price list should have its own Item with its own price data.',
  },
)

export type Item = Static<typeof ItemSchema>

export const SectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ItemSchema, {
        description: 'Items that are contained within this section of the price list.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description:
          'Required. Language-tagged labels for the section. We recommend that section names and descriptions be 140 characters or less. At least one set of labels is required.',
      }),
    ),
    sectionId: Type.Optional(
      Type.String({
        description:
          'Required. ID for the section. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    sectionType: Type.Optional(
      Type.Union(
        [Type.Literal('SECTION_TYPE_UNSPECIFIED'), Type.Literal('FOOD'), Type.Literal('SERVICES')],
        { description: 'Optional. Type of the current price list section. Default value is FOOD.' },
      ),
    ),
  },
  { ref: 'Section', description: 'A section of the price list containing one or more items.' },
)

export type Section = Static<typeof SectionSchema>

export const PriceListSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description: 'Required. Language-tagged labels for the price list.',
      }),
    ),
    priceListId: Type.Optional(
      Type.String({
        description:
          'Required. ID for the price list. Price list, section, and item IDs cannot be duplicated within this Location.',
      }),
    ),
    sections: Type.Optional(
      Type.Array(SectionSchema, {
        description:
          'Required. Sections for this price list. Each price list must contain at least one section.',
      }),
    ),
    sourceUrl: Type.Optional(
      Type.String({
        description:
          'Optional source URL of where the price list was retrieved from. For example, this could be the URL of the page that was automatically scraped to populate the menu information.',
      }),
    ),
  },
  {
    ref: 'PriceList',
    description:
      'A list of item price information. Price lists are structured as one or more price lists, each containing one or more sections with one or more items. For example, food price lists may represent breakfast/lunch/dinner menus, with sections for burgers/steak/seafood.',
  },
)

export type PriceList = Static<typeof PriceListSchema>

export const ProfileSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Description of the location in your own voice, not editable by anyone else.',
      }),
    ),
  },
  { ref: 'Profile', description: "All information pertaining to the location's profile." },
)

export type Profile = Static<typeof ProfileSchema>

export const BusinessHoursSchema = Type.Object(
  {
    periods: Type.Optional(
      Type.Array(TimePeriodSchema, {
        description:
          'A collection of times that this location is open for business. Each period represents a range of hours when the location is open during the week.',
      }),
    ),
  },
  {
    ref: 'BusinessHours',
    description:
      'Represents the time periods that this location is open for business. Holds a collection of TimePeriod instances.',
  },
)

export type BusinessHours = Static<typeof BusinessHoursSchema>

export const RelationshipDataSchema = Type.Object(
  {
    parentChain: Type.Optional(
      Type.String({
        description:
          'The resource name of the Chain that this location is member of. How to find Chain ID',
      }),
    ),
  },
  {
    ref: 'RelationshipData',
    description: 'Information of all parent and children locations related to this one.',
  },
)

export type RelationshipData = Static<typeof RelationshipDataSchema>

export const PlaceInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The localized name of the place. For example, `Scottsdale, AZ`.',
      }),
    ),
    placeId: Type.Optional(
      Type.String({
        description:
          'The ID of the place. Must correspond to a [region.] (https://developers.google.com/places/web-service/supported_types#table3)',
      }),
    ),
  },
  { ref: 'PlaceInfo', description: "Defines an area that's represented by a place ID." },
)

export type PlaceInfo = Static<typeof PlaceInfoSchema>

export const PlacesSchema = Type.Object(
  {
    placeInfos: Type.Optional(
      Type.Array(PlaceInfoSchema, {
        description: 'The areas represented by place IDs. Limited to a maximum of 20 places.',
      }),
    ),
  },
  { ref: 'Places', description: 'Defines the union of areas represented by a set of places.' },
)

export type Places = Static<typeof PlacesSchema>

export const PointRadiusSchema = Type.Object(
  {
    latlng: Type.Optional(LatLngSchema),
    radiusKm: Type.Optional(
      Type.Number({ description: 'The distance in kilometers of the area around the point.' }),
    ),
  },
  { ref: 'PointRadius', description: 'A radius around a particular point (latitude/longitude).' },
)

export type PointRadius = Static<typeof PointRadiusSchema>

export const ServiceAreaBusinessSchema = Type.Object(
  {
    businessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUSINESS_TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOMER_LOCATION_ONLY'),
          Type.Literal('CUSTOMER_AND_BUSINESS_LOCATION'),
        ],
        { description: 'Indicates the type of the service area business.' },
      ),
    ),
    places: Type.Optional(PlacesSchema),
    radius: Type.Optional(PointRadiusSchema),
  },
  {
    ref: 'ServiceAreaBusiness',
    description:
      "Service area businesses provide their service at the customer's location (for example, a locksmith or plumber).",
  },
)

export type ServiceAreaBusiness = Static<typeof ServiceAreaBusinessSchema>

export const SpecialHourPeriodSchema = Type.Object(
  {
    closeTime: Type.Optional(
      Type.String({
        description:
          'The wall time on `end_date` when a location closes, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      }),
    ),
    endDate: Type.Optional(DateSchema),
    isClosed: Type.Optional(
      Type.Boolean({
        description:
          'If true, `end_date`, `open_time`, and `close_time` are ignored, and the date specified in `start_date` is treated as the location being closed for the entire day.',
      }),
    ),
    openTime: Type.Optional(
      Type.String({
        description:
          'The wall time on `start_date` when a location opens, expressed in 24hr ISO 8601 extended format. (hh:mm) Valid values are 00:00-24:00, where 24:00 represents midnight at the end of the specified day field. Must be specified if `is_closed` is false.',
      }),
    ),
    startDate: Type.Optional(DateSchema),
  },
  {
    ref: 'SpecialHourPeriod',
    description:
      "Represents a single time period when a location's operational hours differ from its normal business hours. A special hour period must represent a range of less than 24 hours. The `open_time` and `start_date` must predate the `close_time` and `end_date`. The `close_time` and `end_date` can extend to 11:59 a.m. on the day after the specified `start_date`. For example, the following inputs are valid: start_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-23, open_time=08:00, close_time=18:00 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=11:59 The following inputs are not valid: start_date=2015-11-23, open_time=13:00, close_time=11:59 start_date=2015-11-23, end_date=2015-11-24, open_time=13:00, close_time=12:00 start_date=2015-11-23, end_date=2015-11-25, open_time=08:00, close_time=18:00",
  },
)

export type SpecialHourPeriod = Static<typeof SpecialHourPeriodSchema>

export const SpecialHoursSchema = Type.Object(
  {
    specialHourPeriods: Type.Optional(
      Type.Array(SpecialHourPeriodSchema, {
        description: "A list of exceptions to the business's regular hours.",
      }),
    ),
  },
  {
    ref: 'SpecialHours',
    description:
      "Represents a set of time periods when a location's operational hours differ from its normal business hours.",
  },
)

export type SpecialHours = Static<typeof SpecialHoursSchema>

export const LocationSchema = Type.Object(
  {
    adWordsLocationExtensions: Type.Optional(AdWordsLocationExtensionsSchema),
    additionalCategories: Type.Optional(
      Type.Array(CategorySchema, {
        description:
          "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
      }),
    ),
    additionalPhones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      }),
    ),
    address: Type.Optional(PostalAddressSchema),
    attributes: Type.Optional(
      Type.Array(AttributeSchema, { description: 'Attributes for this location.' }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description: 'The language of the location. Set during creation and not updateable.',
      }),
    ),
    latlng: Type.Optional(LatLngSchema),
    locationKey: Type.Optional(LocationKeySchema),
    locationName: Type.Optional(
      Type.String({
        description:
          'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      }),
    ),
    locationState: Type.Optional(LocationStateSchema),
    metadata: Type.Optional(MetadataSchema),
    moreHours: Type.Optional(
      Type.Array(MoreHoursSchema, {
        description: "More hours for a business's different departments or specific customers.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
      }),
    ),
    openInfo: Type.Optional(OpenInfoSchema),
    priceLists: Type.Optional(
      Type.Array(PriceListSchema, { description: 'Price list information for this location.' }),
    ),
    primaryCategory: Type.Optional(CategorySchema),
    primaryPhone: Type.Optional(
      Type.String({
        description:
          'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      }),
    ),
    profile: Type.Optional(ProfileSchema),
    regularHours: Type.Optional(BusinessHoursSchema),
    relationshipData: Type.Optional(RelationshipDataSchema),
    serviceArea: Type.Optional(ServiceAreaBusinessSchema),
    specialHours: Type.Optional(SpecialHoursSchema),
    storeCode: Type.Optional(
      Type.String({
        description:
          'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
      }),
    ),
    websiteUrl: Type.Optional(
      Type.String({
        description:
          'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      }),
    ),
  },
  {
    ref: 'Location',
    description:
      'A location. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.',
  },
)

export type Location = Static<typeof LocationSchema>

export const BatchGetLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, { description: 'A collection of locations.' }),
    ),
  },
  {
    ref: 'BatchGetLocationsResponse',
    description: 'Response message for Locations.BatchGetLocations.',
  },
)

export type BatchGetLocationsResponse = Static<typeof BatchGetLocationsResponseSchema>

export const BatchGetReviewsRequestSchema = Type.Object(
  {
    ignoreRatingOnlyReviews: Type.Optional(
      Type.Boolean({ description: 'Whether to ignore rating-only reviews.' }),
    ),
    locationNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of locations to fetch reviews for, specified by their names.',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description: 'How many reviews to fetch per page. The default value is 200.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({ description: 'If specified, it fetches the next page of reviews.' }),
    ),
  },
  { ref: 'BatchGetReviewsRequest', description: 'Request message for Reviews.BatchGetReviews.' },
)

export type BatchGetReviewsRequest = Static<typeof BatchGetReviewsRequestSchema>

export const ReviewReplySchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the reply was last modified.',
      }),
    ),
  },
  { ref: 'ReviewReply', description: "Represents the location owner/manager's reply to a review." },
)

export type ReviewReply = Static<typeof ReviewReplySchema>

export const ReviewerSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          "The name of the reviewer. Only populated with the reviewer's real name if `is_anonymous` is false.",
      }),
    ),
    isAnonymous: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the reviewer has opted to remain anonymous.',
      }),
    ),
    profilePhotoUrl: Type.Optional(
      Type.String({
        description:
          'The profile photo link of the reviewer. Only populated if `is_anonymous` is false.',
      }),
    ),
  },
  { ref: 'Reviewer', description: 'Represents the author of the review.' },
)

export type Reviewer = Static<typeof ReviewerSchema>

export const ReviewSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({ description: 'The body of the review as plain text with markups.' }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The timestamp for when the review was written.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name. For Review it is of the form `accounts/{account_id}/locations/{location_id}/reviews/{review_id}`',
      }),
    ),
    reviewId: Type.Optional(Type.String({ description: 'The encrypted unique identifier.' })),
    reviewReply: Type.Optional(ReviewReplySchema),
    reviewer: Type.Optional(ReviewerSchema),
    starRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('STAR_RATING_UNSPECIFIED'),
          Type.Literal('ONE'),
          Type.Literal('TWO'),
          Type.Literal('THREE'),
          Type.Literal('FOUR'),
          Type.Literal('FIVE'),
        ],
        { description: 'The star rating of the review.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The timestamp for when the review was last modified.' }),
    ),
  },
  { ref: 'Review', description: 'Output only. Represents a review for a location.' },
)

export type Review = Static<typeof ReviewSchema>

export const LocationReviewSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Location resource name.' })),
    review: Type.Optional(ReviewSchema),
  },
  { ref: 'LocationReview', description: 'Represents a review with location information.' },
)

export type LocationReview = Static<typeof LocationReviewSchema>

export const BatchGetReviewsResponseSchema = Type.Object(
  {
    locationReviews: Type.Optional(
      Type.Array(LocationReviewSchema, { description: 'Reviews with location information.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent calls. If there are no more reviews, this field will not be present in the response.',
      }),
    ),
  },
  { ref: 'BatchGetReviewsResponse', description: 'Response message for Reviews.BatchGetReviews.' },
)

export type BatchGetReviewsResponse = Static<typeof BatchGetReviewsResponseSchema>

export const BusinessSchema = Type.Object(
  {
    businessCenter: Type.Optional(
      Type.Boolean({
        description:
          'Business center. A designated room at the hotel with one or more desks and equipped with guest-use computers, printers, fax machines and/or photocopiers. May or may not be open 24/7. May or may not require a key to access. Not a meeting room or conference room.',
      }),
    ),
    businessCenterException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Business center exception.' },
      ),
    ),
    meetingRooms: Type.Optional(
      Type.Boolean({
        description:
          'Meeting rooms. Rooms at the hotel designated for business-related gatherings. Rooms are usually equipped with tables or desks, office chairs and audio/visual facilities to allow for presentations and conference calls. Also known as conference rooms.',
      }),
    ),
    meetingRoomsCount: Type.Optional(
      Type.Integer({
        description: 'Meeting rooms count. The number of meeting rooms at the property.',
      }),
    ),
    meetingRoomsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Meeting rooms count exception.' },
      ),
    ),
    meetingRoomsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Meeting rooms exception.' },
      ),
    ),
  },
  {
    ref: 'Business',
    description: 'Features of the property of specific interest to the business traveler.',
  },
)

export type Business = Static<typeof BusinessSchema>

export const CallToActionSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('BOOK'),
          Type.Literal('ORDER'),
          Type.Literal('SHOP'),
          Type.Literal('LEARN_MORE'),
          Type.Literal('SIGN_UP'),
          Type.Literal('GET_OFFER'),
          Type.Literal('CALL'),
        ],
        { description: 'The type of action that will be performed.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL the user will be directed to upon clicking. This field should be left unset for Call CTA.',
      }),
    ),
  },
  {
    ref: 'CallToAction',
    description: 'An action that is performed when the user clicks through the post',
  },
)

export type CallToAction = Static<typeof CallToActionSchema>

export const CaloriesFactSchema = Type.Object(
  {
    lowerAmount: Type.Optional(Type.Integer({ description: 'Required. Lower amount of calories' })),
    unit: Type.Optional(
      Type.Union(
        [Type.Literal('ENERGY_UNIT_UNSPECIFIED'), Type.Literal('CALORIE'), Type.Literal('JOULE')],
        { description: 'Required. Unit of the given calories information.' },
      ),
    ),
    upperAmount: Type.Optional(Type.Integer({ description: 'Optional. Upper amount of calories' })),
  },
  {
    ref: 'CaloriesFact',
    description:
      'This message denotes calories information with an upper bound and lower bound range. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  },
)

export type CaloriesFact = Static<typeof CaloriesFactSchema>

export const ChainNameSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name for this chain.' })),
    languageCode: Type.Optional(
      Type.String({ description: 'The BCP 47 code of language of the name.' }),
    ),
  },
  { ref: 'ChainName', description: 'Name to be used when displaying the chain.' },
)

export type ChainName = Static<typeof ChainNameSchema>

export const ChainUrlSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The url for this chain.' })) },
  { ref: 'ChainUrl', description: 'Url to be used when displaying the chain.' },
)

export type ChainUrl = Static<typeof ChainUrlSchema>

export const ChainSchema = Type.Object(
  {
    chainNames: Type.Optional(Type.Array(ChainNameSchema, { description: 'Names of the chain.' })),
    locationCount: Type.Optional(
      Type.Integer({ description: 'Number of locations that are part of this chain.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: "The chain's resource name, in the format `chains/{chain_place_id}`.",
      }),
    ),
    websites: Type.Optional(Type.Array(ChainUrlSchema, { description: 'Websites of the chain.' })),
  },
  {
    ref: 'Chain',
    description: "A chain is a brand that your business's locations can be affiliated with.",
  },
)

export type Chain = Static<typeof ChainSchema>

export const ClearLocationAssociationRequestSchema = Type.Object(
  {},
  {
    ref: 'ClearLocationAssociationRequest',
    description: 'Request message for Locations.ClearLocationAssociationRequest.',
  },
)

export type ClearLocationAssociationRequest = Static<typeof ClearLocationAssociationRequestSchema>

export const CompleteVerificationRequestSchema = Type.Object(
  {
    pin: Type.Optional(
      Type.String({
        description: 'PIN code received by the merchant to complete the verification.',
      }),
    ),
  },
  {
    ref: 'CompleteVerificationRequest',
    description: 'Request message for Verifications.CompleteVerificationAction.',
  },
)

export type CompleteVerificationRequest = Static<typeof CompleteVerificationRequestSchema>

export const VerificationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The timestamp when the verification is requested.' }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
        ],
        { description: 'The method of the verification.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name of the verification.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The state of the verification.' },
      ),
    ),
  },
  {
    ref: 'Verification',
    description: 'A verification represents a verification attempt on a location.',
  },
)

export type Verification = Static<typeof VerificationSchema>

export const CompleteVerificationResponseSchema = Type.Object(
  { verification: Type.Optional(VerificationSchema) },
  {
    ref: 'CompleteVerificationResponse',
    description: 'Response message for Verifications.CompleteVerificationAction.',
  },
)

export type CompleteVerificationResponse = Static<typeof CompleteVerificationResponseSchema>

export const ConnectivitySchema = Type.Object(
  {
    freeWifi: Type.Optional(
      Type.Boolean({ description: 'Free wifi. The hotel offers guests wifi for free.' }),
    ),
    freeWifiException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free wifi exception.' },
      ),
    ),
    publicAreaWifiAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Public area wifi available. Guests have the ability to wirelessly connect to the internet in the areas of the hotel accessible to anyone. Can be free or for a fee.',
      }),
    ),
    publicAreaWifiAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Public area wifi available exception.' },
      ),
    ),
    publicInternetTerminal: Type.Optional(
      Type.Boolean({
        description:
          'Public internet terminal. An area of the hotel supplied with computers and designated for the purpose of providing guests with the ability to access the internet.',
      }),
    ),
    publicInternetTerminalException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Public internet terminal exception.' },
      ),
    ),
    wifiAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Wifi available. The hotel provides the ability for guests to wirelessly connect to the internet. Can be in the public areas of the hotel and/or in the guest rooms. Can be free or for a fee.',
      }),
    ),
    wifiAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Wifi available exception.' },
      ),
    ),
  },
  {
    ref: 'Connectivity',
    description:
      'The ways in which the property provides guests with the ability to access the internet.',
  },
)

export type Connectivity = Static<typeof ConnectivitySchema>

export const DeclineInvitationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeclineInvitationRequest',
    description: 'Request message for AccessControl.DeclineInvitation.',
  },
)

export type DeclineInvitationRequest = Static<typeof DeclineInvitationRequestSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const TimeDimensionSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        {
          description:
            'The day of the week ("MONDAY" to "SUNDAY") this value corresponds to. Set for BREAKDOWN_DAY_OF_WEEK option.',
        },
      ),
    ),
    timeOfDay: Type.Optional(TimeOfDaySchema),
    timeRange: Type.Optional(TimeRangeSchema),
  },
  { ref: 'TimeDimension', description: 'The dimension for which data is divided over.' },
)

export type TimeDimension = Static<typeof TimeDimensionSchema>

export const DimensionalMetricValueSchema = Type.Object(
  {
    metricOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_OPTION_UNSPECIFIED'),
          Type.Literal('AGGREGATED_TOTAL'),
          Type.Literal('AGGREGATED_DAILY'),
          Type.Literal('BREAKDOWN_DAY_OF_WEEK'),
          Type.Literal('BREAKDOWN_HOUR_OF_DAY'),
        ],
        { description: 'The option that requested this dimensional value.' },
      ),
    ),
    timeDimension: Type.Optional(TimeDimensionSchema),
    value: Type.Optional(
      Type.String({
        description: 'The value. If no value is set, then the requested data is missing.',
      }),
    ),
  },
  {
    ref: 'DimensionalMetricValue',
    description: 'A value for a single metric with a given time dimension.',
  },
)

export type DimensionalMetricValue = Static<typeof DimensionalMetricValueSchema>

export const DimensionsSchema = Type.Object(
  {
    heightPixels: Type.Optional(
      Type.Integer({ description: 'Height of the media item, in pixels.' }),
    ),
    widthPixels: Type.Optional(
      Type.Integer({ description: 'Width of the media item, in pixels.' }),
    ),
  },
  { ref: 'Dimensions', description: 'Dimensions of the media item.' },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const DrivingDirectionMetricsRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP 47 code for the language. If a language code is not provided, it defaults to English.',
      }),
    ),
    numDays: Type.Optional(
      Type.Union([Type.Literal('SEVEN'), Type.Literal('THIRTY'), Type.Literal('NINETY')], {
        description:
          'The number of days to aggregate data for. Results returned will be available data over the last number of requested days. Valid values are 7, 30, and 90.',
      }),
    ),
  },
  {
    ref: 'DrivingDirectionMetricsRequest',
    description: 'A request for driving direction insights.',
  },
)

export type DrivingDirectionMetricsRequest = Static<typeof DrivingDirectionMetricsRequestSchema>

export const EmailInputSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description:
          'Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
      }),
    ),
  },
  { ref: 'EmailInput', description: 'Input for EMAIL verification.' },
)

export type EmailInput = Static<typeof EmailInputSchema>

export const EmailVerificationDataSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({
        description: 'Domain name in the email address. e.g. "gmail.com" in foo@gmail.com',
      }),
    ),
    isUserNameEditable: Type.Optional(
      Type.Boolean({ description: 'Whether client is allowed to provide a different user name.' }),
    ),
    userName: Type.Optional(
      Type.String({ description: 'User name in the email address. e.g. "foo" in foo@gmail.com' }),
    ),
  },
  { ref: 'EmailVerificationData', description: 'Display data for verifications through email.' },
)

export type EmailVerificationData = Static<typeof EmailVerificationDataSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } The JSON representation for `Empty` is empty JSON object `{}`.',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnhancedCleaningSchema = Type.Object(
  {
    commercialGradeDisinfectantCleaning: Type.Optional(
      Type.Boolean({ description: 'Commercial-grade disinfectant used to clean the property.' }),
    ),
    commercialGradeDisinfectantCleaningException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Commercial grade disinfectant cleaning exception.' },
      ),
    ),
    commonAreasEnhancedCleaning: Type.Optional(
      Type.Boolean({ description: 'Enhanced cleaning of common areas.' }),
    ),
    commonAreasEnhancedCleaningException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Common areas enhanced cleaning exception.' },
      ),
    ),
    employeesTrainedCleaningProcedures: Type.Optional(
      Type.Boolean({ description: 'Employees trained in COVID-19 cleaning procedures.' }),
    ),
    employeesTrainedCleaningProceduresException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Employees trained cleaning procedures exception.' },
      ),
    ),
    employeesTrainedThoroughHandWashing: Type.Optional(
      Type.Boolean({ description: 'Employees trained in thorough hand-washing.' }),
    ),
    employeesTrainedThoroughHandWashingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Employees trained thorough hand washing exception.' },
      ),
    ),
    employeesWearProtectiveEquipment: Type.Optional(
      Type.Boolean({ description: 'Employees wear masks, face shields, and/or gloves.' }),
    ),
    employeesWearProtectiveEquipmentException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Employees wear protective equipment exception.' },
      ),
    ),
    guestRoomsEnhancedCleaning: Type.Optional(
      Type.Boolean({ description: 'Enhanced cleaning of guest rooms.' }),
    ),
    guestRoomsEnhancedCleaningException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Guest rooms enhanced cleaning exception.' },
      ),
    ),
  },
  {
    ref: 'EnhancedCleaning',
    description: 'Enhanced cleaning measures implemented by the hotel during COVID-19.',
  },
)

export type EnhancedCleaning = Static<typeof EnhancedCleaningSchema>

export const FamiliesSchema = Type.Object(
  {
    babysitting: Type.Optional(
      Type.Boolean({
        description:
          'Babysitting. Child care that is offered by hotel staffers or coordinated by hotel staffers with local child care professionals. Can be free or for a fee.',
      }),
    ),
    babysittingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Babysitting exception.' },
      ),
    ),
    kidsActivities: Type.Optional(
      Type.Boolean({
        description:
          'Kids activities. Recreational options such as sports, films, crafts and games designed for the enjoyment of children and offered at the hotel. May or may not be supervised. May or may not be at a designated time or place. Cab be free or for a fee.',
      }),
    ),
    kidsActivitiesException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Kids activities exception.' },
      ),
    ),
    kidsClub: Type.Optional(
      Type.Boolean({
        description:
          'Kids club. An organized program of group activities held at the hotel and designed for the enjoyment of children. Facilitated by hotel staff (or staff procured by the hotel) in an area(s) designated for the purpose of entertaining children without their parents. May include games, outings, water sports, team sports, arts and crafts, and films. Usually has set hours. Can be free or for a fee. Also known as Kids Camp or Kids program.',
      }),
    ),
    kidsClubException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Kids club exception.' },
      ),
    ),
  },
  { ref: 'Families', description: 'Services and amenities for families and young guests.' },
)

export type Families = Static<typeof FamiliesSchema>

export const ServiceBusinessContextSchema = Type.Object(
  { address: Type.Optional(PostalAddressSchema) },
  {
    ref: 'ServiceBusinessContext',
    description: 'Additional data for service business verification.',
  },
)

export type ServiceBusinessContext = Static<typeof ServiceBusinessContextSchema>

export const FetchVerificationOptionsRequestSchema = Type.Object(
  {
    context: Type.Optional(ServiceBusinessContextSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      }),
    ),
  },
  {
    ref: 'FetchVerificationOptionsRequest',
    description: 'Request message for Verifications.FetchVerificationOptions.',
  },
)

export type FetchVerificationOptionsRequest = Static<typeof FetchVerificationOptionsRequestSchema>

export const PhoneVerificationDataSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({ description: 'Phone number that the PIN will be sent to.' }),
    ),
  },
  {
    ref: 'PhoneVerificationData',
    description: 'Display Data for verifications through phone, e.g. phone call, sms.',
  },
)

export type PhoneVerificationData = Static<typeof PhoneVerificationDataSchema>

export const VerificationOptionSchema = Type.Object(
  {
    addressData: Type.Optional(AddressVerificationDataSchema),
    emailData: Type.Optional(EmailVerificationDataSchema),
    phoneData: Type.Optional(PhoneVerificationDataSchema),
    verificationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
        ],
        { description: 'Method to verify the location.' },
      ),
    ),
  },
  {
    ref: 'VerificationOption',
    description:
      'The verification option represents how to verify the location (indicated by verification method) and where the verification will be sent to (indicated by display data).',
  },
)

export type VerificationOption = Static<typeof VerificationOptionSchema>

export const FetchVerificationOptionsResponseSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(VerificationOptionSchema, { description: 'The available verification options.' }),
    ),
  },
  {
    ref: 'FetchVerificationOptionsResponse',
    description: 'Response message for Verifications.FetchVerificationOptions.',
  },
)

export type FetchVerificationOptionsResponse = Static<typeof FetchVerificationOptionsResponseSchema>

export const FindMatchingLocationsRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description: 'The preferred language for the matching location (in BCP-47 format).',
      }),
    ),
    maxCacheDuration: Type.Optional(
      Type.String({ description: 'Deprecated. This field is ignored for all requests.' }),
    ),
    numResults: Type.Optional(
      Type.Integer({
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
  },
  {
    ref: 'FindMatchingLocationsRequest',
    description: 'Request message for Locations.FindMatchingLocations.',
  },
)

export type FindMatchingLocationsRequest = Static<typeof FindMatchingLocationsRequestSchema>

export const MatchedLocationSchema = Type.Object(
  {
    isExactMatch: Type.Optional(Type.Boolean({ description: 'Is this an exact match?' })),
    location: Type.Optional(LocationSchema),
  },
  { ref: 'MatchedLocation', description: 'Represents a possible match to a location.' },
)

export type MatchedLocation = Static<typeof MatchedLocationSchema>

export const FindMatchingLocationsResponseSchema = Type.Object(
  {
    matchTime: Type.Optional(
      Type.String({
        description: 'When the matching algorithm was last executed for this location.',
      }),
    ),
    matchedLocations: Type.Optional(
      Type.Array(MatchedLocationSchema, {
        description:
          'A collection of locations that are potential matches to the specified location, listed in order from best to least match. If there is an exact match, it will be in the first position.',
      }),
    ),
  },
  {
    ref: 'FindMatchingLocationsResponse',
    description: 'Response message for Locations.FindMatchingLocations.',
  },
)

export type FindMatchingLocationsResponse = Static<typeof FindMatchingLocationsResponseSchema>

export const FollowersMetadataSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'Total number of followers for the location.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for this. accounts/{account_id}/locations/{location_id}/followers/metadata',
      }),
    ),
  },
  { ref: 'FollowersMetadata', description: 'Follower metadata for a location.' },
)

export type FollowersMetadata = Static<typeof FollowersMetadataSchema>

export const FoodAndDrinkSchema = Type.Object(
  {
    bar: Type.Optional(
      Type.Boolean({
        description:
          "Bar. A designated room, lounge or area of an on-site restaurant with seating at a counter behind which a hotel staffer takes the guest's order and provides the requested alcoholic drink. Can be indoors or outdoors. Also known as Pub.",
      }),
    ),
    barException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bar exception.' },
      ),
    ),
    breakfastAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Breakfast available. The morning meal is offered to all guests. Can be free or for a fee.',
      }),
    ),
    breakfastAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Breakfast available exception.' },
      ),
    ),
    breakfastBuffet: Type.Optional(
      Type.Boolean({
        description:
          'Breakfast buffet. Breakfast meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      }),
    ),
    breakfastBuffetException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Breakfast buffet exception.' },
      ),
    ),
    buffet: Type.Optional(
      Type.Boolean({
        description:
          'Buffet. A type of meal where guests serve themselves from a variety of dishes/foods that are put out on a table. Includes lunch and/or dinner meals. A breakfast-only buffet is not sufficient.',
      }),
    ),
    buffetException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Buffet exception.' },
      ),
    ),
    dinnerBuffet: Type.Optional(
      Type.Boolean({
        description:
          'Dinner buffet. Dinner meal service where guests serve themselves from a variety of dishes/foods that are put out on a table.',
      }),
    ),
    dinnerBuffetException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dinner buffet exception.' },
      ),
    ),
    freeBreakfast: Type.Optional(
      Type.Boolean({
        description:
          'Free breakfast. Breakfast is offered for free to all guests. Does not apply if limited to certain room packages.',
      }),
    ),
    freeBreakfastException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free breakfast exception.' },
      ),
    ),
    restaurant: Type.Optional(
      Type.Boolean({
        description:
          'Restaurant. A business onsite at the hotel that is open to the public as well as guests, and offers meals and beverages to consume at tables or counters. May or may not include table service. Also known as cafe, buffet, eatery. A "breakfast room" where the hotel serves breakfast only to guests (not the general public) does not count as a restaurant.',
      }),
    ),
    restaurantException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Restaurant exception.' },
      ),
    ),
    restaurantsCount: Type.Optional(
      Type.Integer({ description: 'Restaurants count. The number of restaurants at the hotel.' }),
    ),
    restaurantsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Restaurants count exception.' },
      ),
    ),
    roomService: Type.Optional(
      Type.Boolean({
        description:
          "Room service. A hotel staffer delivers meals prepared onsite to a guest's room as per their request. May or may not be available during specific hours. Services should be available to all guests (not based on rate/room booked/reward program, etc).",
      }),
    ),
    roomServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Room service exception.' },
      ),
    ),
    tableService: Type.Optional(
      Type.Boolean({
        description:
          "Table service. A restaurant in which a staff member is assigned to a guest's table to take their order, deliver and clear away food, and deliver the bill, if applicable. Also known as sit-down restaurant.",
      }),
    ),
    tableServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Table service exception.' },
      ),
    ),
    twentyFourHourRoomService: Type.Optional(
      Type.Boolean({ description: '24hr room service. Room service is available 24 hours a day.' }),
    ),
    twentyFourHourRoomServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: '24hr room service exception.' },
      ),
    ),
    vendingMachine: Type.Optional(
      Type.Boolean({
        description:
          'Vending machine. A glass-fronted mechanized cabinet displaying and dispensing snacks and beverages for purchase by coins, paper money and/or credit cards.',
      }),
    ),
    vendingMachineException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Vending machine exception.' },
      ),
    ),
  },
  { ref: 'FoodAndDrink', description: 'Meals, snacks, and beverages available at the property.' },
)

export type FoodAndDrink = Static<typeof FoodAndDrinkSchema>

export const MenuLabelSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. Supplementary information of the component.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. Display name of the component.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP 47 code of language. If the language is not available, it will default to English.',
      }),
    ),
  },
  {
    ref: 'MenuLabel',
    description: 'Label to be used when displaying the menu and its various sub-components.',
  },
)

export type MenuLabel = Static<typeof MenuLabelSchema>

export const IngredientSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. Labels to describe ingredient. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  {
    ref: 'Ingredient',
    description: 'This message denotes an ingredient information of a food dish.',
  },
)

export type Ingredient = Static<typeof IngredientSchema>

export const NutritionFactSchema = Type.Object(
  {
    lowerAmount: Type.Optional(Type.Number({ description: 'Required. Lower amount of nutrition' })),
    unit: Type.Optional(
      Type.Union(
        [Type.Literal('MASS_UNIT_UNSPECIFIED'), Type.Literal('GRAM'), Type.Literal('MILLIGRAM')],
        { description: 'Required. Unit of the given nutrition information.' },
      ),
    ),
    upperAmount: Type.Optional(Type.Number({ description: 'Optional. Upper amount of nutrition' })),
  },
  {
    ref: 'NutritionFact',
    description:
      'This message denotes nutrition information with an upper bound and lower bound range and can be represented by mass unit. Lower amount must be specified. Both lower and upper amounts are non-negative numbers.',
  },
)

export type NutritionFact = Static<typeof NutritionFactSchema>

export const NutritionFactsSchema = Type.Object(
  {
    calories: Type.Optional(CaloriesFactSchema),
    cholesterol: Type.Optional(NutritionFactSchema),
    protein: Type.Optional(NutritionFactSchema),
    sodium: Type.Optional(NutritionFactSchema),
    totalCarbohydrate: Type.Optional(NutritionFactSchema),
    totalFat: Type.Optional(NutritionFactSchema),
  },
  {
    ref: 'NutritionFacts',
    description: 'This message represents nutrition facts for a food dish.',
  },
)

export type NutritionFacts = Static<typeof NutritionFactsSchema>

export const PortionSizeSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Integer({ description: 'Required. Number of the portion.' })),
    unit: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. The repeated name_info field is for the unit in multiple languages.',
      }),
    ),
  },
  { ref: 'PortionSize', description: 'Serving portion size of a food dish.' },
)

export type PortionSize = Static<typeof PortionSizeSchema>

export const FoodMenuItemAttributesSchema = Type.Object(
  {
    allergen: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ALLERGEN_UNSPECIFIED'),
          Type.Literal('DAIRY'),
          Type.Literal('EGG'),
          Type.Literal('FISH'),
          Type.Literal('PEANUT'),
          Type.Literal('SHELLFISH'),
          Type.Literal('SOY'),
          Type.Literal('TREE_NUT'),
          Type.Literal('WHEAT'),
        ]),
        {
          description:
            'Optional. Allergens associated with the food dish. It is highly recommended to provide this field.',
        },
      ),
    ),
    dietaryRestriction: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DIETARY_RESTRICTION_UNSPECIFIED'),
          Type.Literal('HALAL'),
          Type.Literal('KOSHER'),
          Type.Literal('ORGANIC'),
          Type.Literal('VEGAN'),
          Type.Literal('VEGETARIAN'),
        ]),
        {
          description:
            'Optional. Dietary information of the food dish. It is highly recommended to provide this field.',
        },
      ),
    ),
    ingredients: Type.Optional(
      Type.Array(IngredientSchema, {
        description: 'Optional. Ingredients of the food dish option.',
      }),
    ),
    mediaKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The media keys of the media associated with the dish. Only photo media is supported. When there are multiple photos associated, the first photo is considered as the preferred photo.',
      }),
    ),
    nutritionFacts: Type.Optional(NutritionFactsSchema),
    portionSize: Type.Optional(PortionSizeSchema),
    preparationMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PREPARATION_METHOD_UNSPECIFIED'),
          Type.Literal('BAKED'),
          Type.Literal('BARBECUED'),
          Type.Literal('BASTED'),
          Type.Literal('BLANCHED'),
          Type.Literal('BOILED'),
          Type.Literal('BRAISED'),
          Type.Literal('CODDLED'),
          Type.Literal('FERMENTED'),
          Type.Literal('FRIED'),
          Type.Literal('GRILLED'),
          Type.Literal('KNEADED'),
          Type.Literal('MARINATED'),
          Type.Literal('PAN_FRIED'),
          Type.Literal('PICKLED'),
          Type.Literal('PRESSURE_COOKED'),
          Type.Literal('ROASTED'),
          Type.Literal('SAUTEED'),
          Type.Literal('SEARED'),
          Type.Literal('SIMMERED'),
          Type.Literal('SMOKED'),
          Type.Literal('STEAMED'),
          Type.Literal('STEEPED'),
          Type.Literal('STIR_FRIED'),
          Type.Literal('OTHER_METHOD'),
        ]),
        { description: 'Optional. Methods on how the food dish option is prepared.' },
      ),
    ),
    price: Type.Optional(MoneySchema),
    servesNumPeople: Type.Optional(
      Type.Integer({
        description: 'Optional. Number of people can be served by this food dish option.',
      }),
    ),
    spiciness: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPICINESS_UNSPECIFIED'),
          Type.Literal('MILD'),
          Type.Literal('MEDIUM'),
          Type.Literal('HOT'),
        ],
        { description: 'Optional. Spiciness level of the food dish.' },
      ),
    ),
  },
  { ref: 'FoodMenuItemAttributes', description: 'Attributes of a food item/dish.' },
)

export type FoodMenuItemAttributes = Static<typeof FoodMenuItemAttributesSchema>

export const FoodMenuItemOptionSchema = Type.Object(
  {
    attributes: Type.Optional(FoodMenuItemAttributesSchema),
    labels: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu item option. E.g.: "beef pad thai", "veggie pad thai", "small pizza", "large pizza". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  {
    ref: 'FoodMenuItemOption',
    description: 'Option of an Item. It requires an explicit user selection.',
  },
)

export type FoodMenuItemOption = Static<typeof FoodMenuItemOptionSchema>

export const FoodMenuItemSchema = Type.Object(
  {
    attributes: Type.Optional(FoodMenuItemAttributesSchema),
    labels: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu item. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
    options: Type.Optional(
      Type.Array(FoodMenuItemOptionSchema, {
        description:
          'Optional. This is for an item that comes in multiple different options, and users are required to make choices. E.g. "regular" vs. "large" pizza. When options are specified, labels and attributes at item level will automatically become the first option\'s labels and attributes. Clients only need to specify other additional food options in this field.',
      }),
    ),
  },
  {
    ref: 'FoodMenuItem',
    description:
      'Item of a Section. It can be the dish itself, or can contain multiple FoodMenuItemOption.',
  },
)

export type FoodMenuItem = Static<typeof FoodMenuItemSchema>

export const FoodMenuSectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(FoodMenuItemSchema, {
        description: 'Required. Items of the section. Each Section must have at least an item.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. Language tagged labels for this menu section. Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
  },
  {
    ref: 'FoodMenuSection',
    description: 'Section of a menu. It can contain multiple items/dishes.',
  },
)

export type FoodMenuSection = Static<typeof FoodMenuSectionSchema>

export const FoodMenuSchema = Type.Object(
  {
    cuisines: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CUISINE_UNSPECIFIED'),
          Type.Literal('AMERICAN'),
          Type.Literal('ASIAN'),
          Type.Literal('BRAZILIAN'),
          Type.Literal('BREAK_FAST'),
          Type.Literal('BRUNCH'),
          Type.Literal('CHICKEN'),
          Type.Literal('CHINESE'),
          Type.Literal('FAMILY'),
          Type.Literal('FAST_FOOD'),
          Type.Literal('FRENCH'),
          Type.Literal('GREEK'),
          Type.Literal('GERMAN'),
          Type.Literal('HAMBURGER'),
          Type.Literal('INDIAN'),
          Type.Literal('INDONESIAN'),
          Type.Literal('ITALIAN'),
          Type.Literal('JAPANESE'),
          Type.Literal('KOREAN'),
          Type.Literal('LATIN_AMERICAN'),
          Type.Literal('MEDITERRANEAN'),
          Type.Literal('MEXICAN'),
          Type.Literal('PAKISTANI'),
          Type.Literal('PIZZA'),
          Type.Literal('SEAFOOD'),
          Type.Literal('SPANISH'),
          Type.Literal('SUSHI'),
          Type.Literal('THAI'),
          Type.Literal('TURKISH'),
          Type.Literal('VEGETARIAN'),
          Type.Literal('VIETNAMESE'),
          Type.Literal('OTHER_CUISINE'),
        ]),
        {
          description:
            'Optional. Cuisine information for the food menu. It is highly recommended to provide this field.',
        },
      ),
    ),
    labels: Type.Optional(
      Type.Array(MenuLabelSchema, {
        description:
          'Required. Language-tagged labels for the menu. E.g. "menu", "lunch special". Display names should be 140 characters or less, with descriptions 1,000 characters or less. At least one set of labels is required.',
      }),
    ),
    sections: Type.Optional(
      Type.Array(FoodMenuSectionSchema, { description: 'Required. Sections of the menu.' }),
    ),
    sourceUrl: Type.Optional(
      Type.String({ description: 'Optional. Source URL of menu if there is a webpage to go to.' }),
    ),
  },
  { ref: 'FoodMenu', description: 'Menu of a business that serves food dishes.' },
)

export type FoodMenu = Static<typeof FoodMenuSchema>

export const FoodMenusSchema = Type.Object(
  {
    menus: Type.Optional(
      Type.Array(FoodMenuSchema, { description: 'Optional. A collection of food menus.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/foodMenus`',
      }),
    ),
  },
  { ref: 'FoodMenus', description: 'Menus of a business that serve food dishes.' },
)

export type FoodMenus = Static<typeof FoodMenusSchema>

export const FreeFormServiceItemSchema = Type.Object(
  {
    categoryId: Type.Optional(
      Type.String({
        description:
          'Required. The `category_id` and `service_type_id` should match the possible combinations provided in the `Category` message.',
      }),
    ),
    label: Type.Optional(LabelSchema),
  },
  {
    ref: 'FreeFormServiceItem',
    description:
      'Represents a free-form service offered by the merchant. These are services that are not exposed as part of our structure service data. The merchant manually enters the names for of such services via a geomerchant surface.',
  },
)

export type FreeFormServiceItem = Static<typeof FreeFormServiceItemSchema>

export const GenerateAccountNumberRequestSchema = Type.Object(
  {},
  {
    ref: 'GenerateAccountNumberRequest',
    description: 'Request message for Accounts.GenerateAccountNumber.',
  },
)

export type GenerateAccountNumberRequest = Static<typeof GenerateAccountNumberRequestSchema>

export const LivingAreaAccessibilitySchema = Type.Object(
  {
    adaCompliantUnit: Type.Optional(
      Type.Boolean({
        description:
          'ADA compliant unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues, as determined by legislative policy. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      }),
    ),
    adaCompliantUnitException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'ADA compliant unit exception.' },
      ),
    ),
    hearingAccessibleDoorbell: Type.Optional(
      Type.Boolean({
        description:
          'Hearing-accessible doorbell. A visual indicator(s) of a knock or ring at the door.',
      }),
    ),
    hearingAccessibleDoorbellException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hearing-accessible doorbell exception.' },
      ),
    ),
    hearingAccessibleFireAlarm: Type.Optional(
      Type.Boolean({
        description:
          'Hearing-accessible fire alarm. A device that gives warning of a fire through flashing lights.',
      }),
    ),
    hearingAccessibleFireAlarmException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hearing-accessible fire alarm exception.' },
      ),
    ),
    hearingAccessibleUnit: Type.Optional(
      Type.Boolean({
        description:
          'Hearing-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with auditory issues.',
      }),
    ),
    hearingAccessibleUnitException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hearing-accessible unit exception.' },
      ),
    ),
    mobilityAccessibleBathtub: Type.Optional(
      Type.Boolean({
        description:
          'Mobility-accessible bathtub. A bathtub that accomodates the physically challenged with additional railings or hand grips, a transfer seat or lift, and/or a door to enable walking into the tub.',
      }),
    ),
    mobilityAccessibleBathtubException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility-accessible bathtub exception.' },
      ),
    ),
    mobilityAccessibleShower: Type.Optional(
      Type.Boolean({
        description:
          'Mobility-accessible shower. A shower with an enlarged door or access point to accommodate a wheelchair or a waterproof seat for the physically challenged.',
      }),
    ),
    mobilityAccessibleShowerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility-accessible shower exception.' },
      ),
    ),
    mobilityAccessibleToilet: Type.Optional(
      Type.Boolean({
        description:
          'Mobility-accessible toilet. A toilet with a higher seat, grab bars, and/or a larger area around it to accommodate the physically challenged.',
      }),
    ),
    mobilityAccessibleToiletException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility-accessible toilet exception.' },
      ),
    ),
    mobilityAccessibleUnit: Type.Optional(
      Type.Boolean({
        description:
          'Mobility-accessible unit. A guestroom designed to accommodate the physical challenges of a guest with mobility and/or auditory and/or visual issues. Usually features enlarged doorways, roll-in showers with seats, bathroom grab bars, and communication equipment for the hearing and sight challenged.',
      }),
    ),
    mobilityAccessibleUnitException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobility-accessible unit exception.' },
      ),
    ),
  },
  { ref: 'LivingAreaAccessibility', description: 'Accessibility features of the living area.' },
)

export type LivingAreaAccessibility = Static<typeof LivingAreaAccessibilitySchema>

export const LivingAreaEatingSchema = Type.Object(
  {
    coffeeMaker: Type.Optional(
      Type.Boolean({
        description:
          'Coffee maker. An electric appliance that brews coffee by heating and forcing water through ground coffee.',
      }),
    ),
    coffeeMakerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Coffee maker exception.' },
      ),
    ),
    cookware: Type.Optional(
      Type.Boolean({
        description:
          'Cookware. Kitchen pots, pans and utensils used in connection with the preparation of food.',
      }),
    ),
    cookwareException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cookware exception.' },
      ),
    ),
    dishwasher: Type.Optional(
      Type.Boolean({
        description:
          'Dishwasher. A counter-height electrical cabinet containing racks for dirty dishware, cookware and cutlery, and a dispenser for soap built into the pull-down door. The cabinet is attached to the plumbing system to facilitate the automatic cleaning of its contents.',
      }),
    ),
    dishwasherException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dishwasher exception.' },
      ),
    ),
    indoorGrill: Type.Optional(
      Type.Boolean({
        description:
          'Indoor grill. Metal grates built into an indoor cooktop on which food is cooked over an open flame or electric heat source.',
      }),
    ),
    indoorGrillException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Indoor grill exception.' },
      ),
    ),
    kettle: Type.Optional(
      Type.Boolean({
        description:
          'Kettle. A covered container with a handle and a spout used for boiling water.',
      }),
    ),
    kettleException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Kettle exception.' },
      ),
    ),
    kitchenAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Kitchen available. An area of the guestroom designated for the preparation and storage of food via the presence of a refrigerator, cook top, oven and sink, as well as cutlery, dishes and cookware. Usually includes small appliances such a coffee maker and a microwave. May or may not include an automatic dishwasher.',
      }),
    ),
    kitchenAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Kitchen available exception.' },
      ),
    ),
    microwave: Type.Optional(
      Type.Boolean({
        description:
          'Microwave. An electric oven that quickly cooks and heats food by microwave energy. Smaller than a standing or wall mounted oven. Usually placed on a kitchen counter, a shelf or tabletop or mounted above a cooktop.',
      }),
    ),
    microwaveException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Microwave exception.' },
      ),
    ),
    minibar: Type.Optional(
      Type.Boolean({
        description:
          'Minibar. A small refrigerated cabinet in the guestroom containing bottles/cans of soft drinks, mini bottles of alcohol, and snacks. The items are most commonly available for a fee.',
      }),
    ),
    minibarException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Minibar exception.' },
      ),
    ),
    outdoorGrill: Type.Optional(
      Type.Boolean({
        description:
          'Outdoor grill. Metal grates on which food is cooked over an open flame or electric heat source. Part of an outdoor apparatus that supports the grates. Also known as barbecue grill or barbecue.',
      }),
    ),
    outdoorGrillException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Outdoor grill exception.' },
      ),
    ),
    oven: Type.Optional(
      Type.Boolean({
        description:
          'Oven. A temperature controlled, heated metal cabinet powered by gas or electricity in which food is placed for the purpose of cooking or reheating.',
      }),
    ),
    ovenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Oven exception.' },
      ),
    ),
    refrigerator: Type.Optional(
      Type.Boolean({
        description:
          'Refrigerator. A large, climate-controlled electrical cabinet with vertical doors. Built for the purpose of chilling and storing perishable foods.',
      }),
    ),
    refrigeratorException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Refrigerator exception.' },
      ),
    ),
    sink: Type.Optional(
      Type.Boolean({
        description:
          'Sink. A basin with a faucet attached to a water source and used for the purpose of washing and rinsing.',
      }),
    ),
    sinkException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Sink exception.' },
      ),
    ),
    snackbar: Type.Optional(
      Type.Boolean({
        description:
          'Snackbar. A small cabinet in the guestroom containing snacks. The items are most commonly available for a fee.',
      }),
    ),
    snackbarException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Snackbar exception.' },
      ),
    ),
    stove: Type.Optional(
      Type.Boolean({
        description:
          'Stove. A kitchen appliance powered by gas or electricity for the purpose of creating a flame or hot surface on which pots of food can be cooked. Also known as cooktop or hob.',
      }),
    ),
    stoveException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Stove exception.' },
      ),
    ),
    teaStation: Type.Optional(
      Type.Boolean({
        description:
          'Tea station. A small area with the supplies needed to heat water and make tea.',
      }),
    ),
    teaStationException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Tea station exception.' },
      ),
    ),
    toaster: Type.Optional(
      Type.Boolean({
        description:
          'Toaster. A small, temperature controlled electric appliance with rectangular slots at the top that are lined with heated coils for the purpose of browning slices of bread products.',
      }),
    ),
    toasterException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Toaster exception.' },
      ),
    ),
  },
  { ref: 'LivingAreaEating', description: 'Information about eating features in the living area.' },
)

export type LivingAreaEating = Static<typeof LivingAreaEatingSchema>

export const LivingAreaFeaturesSchema = Type.Object(
  {
    airConditioning: Type.Optional(
      Type.Boolean({
        description:
          'Air conditioning. An electrical machine used to cool the temperature of the guestroom.',
      }),
    ),
    airConditioningException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Air conditioning exception.' },
      ),
    ),
    bathtub: Type.Optional(
      Type.Boolean({
        description:
          'Bathtub. A fixed plumbing feature set on the floor and consisting of a large container that accommodates the body of an adult for the purpose of seated bathing. Includes knobs or fixtures to control the temperature of the water, a faucet through which the water flows, and a drain that can be closed for filling and opened for draining.',
      }),
    ),
    bathtubException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bathtub exception.' },
      ),
    ),
    bidet: Type.Optional(
      Type.Boolean({
        description:
          'Bidet. A plumbing fixture attached to a toilet or a low, fixed sink designed for the purpose of washing after toilet use.',
      }),
    ),
    bidetException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bidet exception.' },
      ),
    ),
    dryer: Type.Optional(
      Type.Boolean({ description: 'Dryer. An electrical machine designed to dry clothing.' }),
    ),
    dryerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dryer exception.' },
      ),
    ),
    electronicRoomKey: Type.Optional(
      Type.Boolean({
        description:
          'Electronic room key. A card coded by the check-in computer that is read by the lock on the hotel guestroom door to allow for entry.',
      }),
    ),
    electronicRoomKeyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Electronic room key exception.' },
      ),
    ),
    fireplace: Type.Optional(
      Type.Boolean({
        description:
          'Fireplace. A framed opening (aka hearth) at the base of a chimney in which logs or an electrical fire feature are burned to provide a relaxing ambiance or to heat the room. Often made of bricks or stone.',
      }),
    ),
    fireplaceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Fireplace exception.' },
      ),
    ),
    hairdryer: Type.Optional(
      Type.Boolean({
        description:
          "Hairdryer. A handheld electric appliance that blows temperature-controlled air for the purpose of drying wet hair. Can be mounted to a bathroom wall or a freestanding device stored in the guestroom's bathroom or closet.",
      }),
    ),
    hairdryerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hairdryer exception.' },
      ),
    ),
    heating: Type.Optional(
      Type.Boolean({
        description:
          'Heating. An electrical machine used to warm the temperature of the guestroom.',
      }),
    ),
    heatingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Heating exception.' },
      ),
    ),
    inunitSafe: Type.Optional(
      Type.Boolean({
        description:
          'In-unit safe. A strong fireproof cabinet with a programmable lock, used for the protected storage of valuables in a guestroom. Often built into a closet.',
      }),
    ),
    inunitSafeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'In-unit safe exception.' },
      ),
    ),
    inunitWifiAvailable: Type.Optional(
      Type.Boolean({
        description:
          'In-unit Wifi available. Guests can wirelessly connect to the Internet in the guestroom. Can be free or for a fee.',
      }),
    ),
    inunitWifiAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'In-unit Wifi available exception.' },
      ),
    ),
    ironingEquipment: Type.Optional(
      Type.Boolean({
        description:
          'Ironing equipment. A device, usually with a flat metal base, that is heated to smooth, finish, or press clothes and a flat, padded, cloth-covered surface on which the clothes are worked.',
      }),
    ),
    ironingEquipmentException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Ironing equipment exception.' },
      ),
    ),
    payPerViewMovies: Type.Optional(
      Type.Boolean({
        description:
          'Pay per view movies. Televisions with channels that offer films that can be viewed for a fee, and have an interface to allow the viewer to accept the terms and approve payment.',
      }),
    ),
    payPerViewMoviesException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pay per view movies exception.' },
      ),
    ),
    privateBathroom: Type.Optional(
      Type.Boolean({
        description:
          'Private bathroom. A bathroom designated for the express use of the guests staying in a specific guestroom.',
      }),
    ),
    privateBathroomException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Private bathroom exception.' },
      ),
    ),
    shower: Type.Optional(
      Type.Boolean({
        description:
          "Shower. A fixed plumbing fixture for standing bathing that features a tall spray spout or faucet through which water flows, a knob or knobs that control the water's temperature, and a drain in the floor.",
      }),
    ),
    showerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Shower exception.' },
      ),
    ),
    toilet: Type.Optional(
      Type.Boolean({
        description:
          'Toilet. A fixed bathroom feature connected to a sewer or septic system and consisting of a water-flushed bowl with a seat, as well as a device that elicites the water-flushing action. Used for the process and disposal of human waste.',
      }),
    ),
    toiletException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Toilet exception.' },
      ),
    ),
    tv: Type.Optional(
      Type.Boolean({ description: 'TV. A television is available in the guestroom.' }),
    ),
    tvCasting: Type.Optional(
      Type.Boolean({
        description:
          "TV casting. A television equipped with a device through which the video entertainment accessed on a personal computer, phone or tablet can be wirelessly delivered to and viewed on the guestroom's television.",
      }),
    ),
    tvCastingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'TV exception.' },
      ),
    ),
    tvException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'TV exception.' },
      ),
    ),
    tvStreaming: Type.Optional(
      Type.Boolean({
        description:
          'TV streaming. Televisions that embed a range of web-based apps to allow for watching media from those apps.',
      }),
    ),
    tvStreamingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'TV streaming exception.' },
      ),
    ),
    universalPowerAdapters: Type.Optional(
      Type.Boolean({
        description:
          'Universal power adapters. A power supply for electronic devices which plugs into a wall for the purpose of converting AC to a single DC voltage. Also know as AC adapter or charger.',
      }),
    ),
    universalPowerAdaptersException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Universal power adapters exception.' },
      ),
    ),
    washer: Type.Optional(
      Type.Boolean({
        description:
          'Washer. An electrical machine connected to a running water source designed to launder clothing.',
      }),
    ),
    washerException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Washer exception.' },
      ),
    ),
  },
  { ref: 'LivingAreaFeatures', description: 'Features in the living area.' },
)

export type LivingAreaFeatures = Static<typeof LivingAreaFeaturesSchema>

export const LivingAreaLayoutSchema = Type.Object(
  {
    balcony: Type.Optional(
      Type.Boolean({
        description:
          'Balcony. An outdoor platform attached to a building and surrounded by a short wall, fence or other safety railing. The balcony is accessed through a door in a guestroom or suite and is for use by the guest staying in that room. May or may not include seating or outdoor furniture. Is not located on the ground floor. Also lanai.',
      }),
    ),
    balconyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Balcony exception.' },
      ),
    ),
    livingAreaSqMeters: Type.Optional(
      Type.Number({
        description:
          "Living area sq meters. The measurement in meters of the area of a guestroom's living space.",
      }),
    ),
    livingAreaSqMetersException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Living area sq meters exception.' },
      ),
    ),
    loft: Type.Optional(
      Type.Boolean({
        description:
          'Loft. A three-walled upper area accessed by stairs or a ladder that overlooks the lower area of a room.',
      }),
    ),
    loftException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Loft exception.' },
      ),
    ),
    nonSmoking: Type.Optional(
      Type.Boolean({
        description:
          'Non smoking. A guestroom in which the smoking of cigarettes, cigars and pipes is prohibited.',
      }),
    ),
    nonSmokingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Non smoking exception.' },
      ),
    ),
    patio: Type.Optional(
      Type.Boolean({
        description:
          'Patio. A paved, outdoor area with seating attached to and accessed through a ground-floor guestroom for use by the occupants of the guestroom.',
      }),
    ),
    patioException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Patio exception.' },
      ),
    ),
    stairs: Type.Optional(
      Type.Boolean({
        description:
          'Stairs. There are steps leading from one level or story to another in the unit.',
      }),
    ),
    stairsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Stairs exception.' },
      ),
    ),
  },
  { ref: 'LivingAreaLayout', description: 'Information about the layout of the living area.' },
)

export type LivingAreaLayout = Static<typeof LivingAreaLayoutSchema>

export const LivingAreaSleepingSchema = Type.Object(
  {
    bedsCount: Type.Optional(
      Type.Integer({
        description:
          'Beds count. The number of permanent beds present in a guestroom. Does not include rollaway beds, cribs or sofabeds.',
      }),
    ),
    bedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Beds count exception.' },
      ),
    ),
    bunkBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Bunk beds count. The number of furniture pieces in which one framed mattress is fixed directly above another by means of a physical frame. This allows one person(s) to sleep in the bottom bunk and one person(s) to sleep in the top bunk. Also known as double decker bed.',
      }),
    ),
    bunkBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bunk beds count exception.' },
      ),
    ),
    cribsCount: Type.Optional(
      Type.Integer({
        description:
          'Cribs count. The number of small beds for an infant or toddler that the guestroom can obtain. The bed is surrounded by a high railing to prevent the child from falling or climbing out of the bed',
      }),
    ),
    cribsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cribs count exception.' },
      ),
    ),
    doubleBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Double beds count. The number of medium beds measuring 53"W x 75"L (135cm x 191cm). Also known as full size bed.',
      }),
    ),
    doubleBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Double beds count exception.' },
      ),
    ),
    featherPillows: Type.Optional(
      Type.Boolean({
        description:
          'Feather pillows. The option for guests to obtain bed pillows that are stuffed with the feathers and down of ducks or geese.',
      }),
    ),
    featherPillowsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Feather pillows exception.' },
      ),
    ),
    hypoallergenicBedding: Type.Optional(
      Type.Boolean({
        description:
          'Hypoallergenic bedding. Bedding such as linens, pillows, mattress covers and/or mattresses that are made of materials known to be resistant to allergens such as mold, dust and dander.',
      }),
    ),
    hypoallergenicBeddingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hypoallergenic bedding exception.' },
      ),
    ),
    kingBedsCount: Type.Optional(
      Type.Integer({
        description:
          'King beds count. The number of large beds measuring 76"W x 80"L (193cm x 102cm). Most often meant to accompany two people. Includes California king and super king.',
      }),
    ),
    kingBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'King beds count exception.' },
      ),
    ),
    memoryFoamPillows: Type.Optional(
      Type.Boolean({
        description:
          'Memory foam pillows. The option for guests to obtain bed pillows that are stuffed with a man-made foam that responds to body heat by conforming to the body closely, and then recovers its shape when the pillow cools down.',
      }),
    ),
    memoryFoamPillowsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Memory foam pillows exception.' },
      ),
    ),
    otherBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Other beds count. The number of beds that are not standard mattress and boxspring setups such as Japanese tatami mats, trundle beds, air mattresses and cots.',
      }),
    ),
    otherBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Other beds count exception.' },
      ),
    ),
    queenBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Queen beds count. The number of medium-large beds measuring 60"W x 80"L (152cm x 102cm).',
      }),
    ),
    queenBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Queen beds count exception.' },
      ),
    ),
    rollAwayBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Roll away beds count. The number of mattresses on wheeled frames that can be folded in half and rolled away for easy storage that the guestroom can obtain upon request.',
      }),
    ),
    rollAwayBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Roll away beds count exception.' },
      ),
    ),
    singleOrTwinBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Single or twin count beds. The number of smaller beds measuring 38"W x 75"L (97cm x 191cm) that can accommodate one adult.',
      }),
    ),
    singleOrTwinBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Single or twin beds count exception.' },
      ),
    ),
    sofaBedsCount: Type.Optional(
      Type.Integer({
        description:
          'Sofa beds count. The number of specially designed sofas that can be made to serve as a bed by lowering its hinged upholstered back to horizontal position or by pulling out a concealed mattress.',
      }),
    ),
    sofaBedsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Sofa beds count exception.' },
      ),
    ),
    syntheticPillows: Type.Optional(
      Type.Boolean({
        description:
          'Synthetic pillows. The option for guests to obtain bed pillows stuffed with polyester material crafted to reproduce the feel of a pillow stuffed with down and feathers.',
      }),
    ),
    syntheticPillowsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Synthetic pillows exception.' },
      ),
    ),
  },
  {
    ref: 'LivingAreaSleeping',
    description: 'Information about sleeping features in the living area.',
  },
)

export type LivingAreaSleeping = Static<typeof LivingAreaSleepingSchema>

export const LivingAreaSchema = Type.Object(
  {
    accessibility: Type.Optional(LivingAreaAccessibilitySchema),
    eating: Type.Optional(LivingAreaEatingSchema),
    features: Type.Optional(LivingAreaFeaturesSchema),
    layout: Type.Optional(LivingAreaLayoutSchema),
    sleeping: Type.Optional(LivingAreaSleepingSchema),
  },
  {
    ref: 'LivingArea',
    description:
      'An individual room, such as kitchen, bathroom, bedroom, within a bookable guest unit.',
  },
)

export type LivingArea = Static<typeof LivingAreaSchema>

export const ViewsFromUnitSchema = Type.Object(
  {
    beachView: Type.Optional(
      Type.Boolean({
        description:
          'Beach view. A guestroom that features a window through which guests can see the beach.',
      }),
    ),
    beachViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Beach view exception.' },
      ),
    ),
    cityView: Type.Optional(
      Type.Boolean({
        description:
          'City view. A guestroom that features a window through which guests can see the buildings, parks and/or streets of the city.',
      }),
    ),
    cityViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'City view exception.' },
      ),
    ),
    gardenView: Type.Optional(
      Type.Boolean({
        description:
          'Garden view. A guestroom that features a window through which guests can see a garden.',
      }),
    ),
    gardenViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Garden view exception.' },
      ),
    ),
    lakeView: Type.Optional(Type.Boolean({ description: 'Lake view.' })),
    lakeViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Lake view exception.' },
      ),
    ),
    landmarkView: Type.Optional(
      Type.Boolean({
        description:
          'Landmark view. A guestroom that features a window through which guests can see a landmark such as the countryside, a golf course, the forest, a park, a rain forst, a mountain or a slope.',
      }),
    ),
    landmarkViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Landmark view exception.' },
      ),
    ),
    oceanView: Type.Optional(
      Type.Boolean({
        description:
          'Ocean view. A guestroom that features a window through which guests can see the ocean.',
      }),
    ),
    oceanViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Ocean view exception.' },
      ),
    ),
    poolView: Type.Optional(
      Type.Boolean({
        description:
          "Pool view. A guestroom that features a window through which guests can see the hotel's swimming pool.",
      }),
    ),
    poolViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pool view exception.' },
      ),
    ),
    valleyView: Type.Optional(
      Type.Boolean({
        description:
          'Valley view. A guestroom that features a window through which guests can see over a valley.',
      }),
    ),
    valleyViewException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Valley view exception.' },
      ),
    ),
  },
  { ref: 'ViewsFromUnit', description: 'Views available from the guest unit itself.' },
)

export type ViewsFromUnit = Static<typeof ViewsFromUnitSchema>

export const GuestUnitFeaturesSchema = Type.Object(
  {
    bungalowOrVilla: Type.Optional(
      Type.Boolean({
        description:
          'Bungalow or villa. An independent structure that is part of a hotel or resort that is rented to one party for a vacation stay. The hotel or resort may be completely comprised of bungalows or villas, or they may be one of several guestroom options. Guests in the bungalows or villas most often have the same, if not more, amenities and services offered to guests in other guestroom types.',
      }),
    ),
    bungalowOrVillaException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Bungalow or villa exception.' },
      ),
    ),
    connectingUnitAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Connecting unit available. A guestroom type that features access to an adjacent guestroom for the purpose of booking both rooms. Most often used by families who need more than one room to accommodate the number of people in their group.',
      }),
    ),
    connectingUnitAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Connecting unit available exception.' },
      ),
    ),
    executiveFloor: Type.Optional(
      Type.Boolean({
        description:
          "Executive floor. A floor of the hotel where the guestrooms are only bookable by members of the hotel's frequent guest membership program. Benefits of this room class include access to a designated lounge which may or may not feature free breakfast, cocktails or other perks specific to members of the program.",
      }),
    ),
    executiveFloorException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Executive floor exception.' },
      ),
    ),
    maxAdultOccupantsCount: Type.Optional(
      Type.Integer({
        description:
          'Max adult occupants count. The total number of adult guests allowed to stay overnight in the guestroom.',
      }),
    ),
    maxAdultOccupantsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Max adult occupants count exception.' },
      ),
    ),
    maxChildOccupantsCount: Type.Optional(
      Type.Integer({
        description:
          'Max child occupants count. The total number of children allowed to stay overnight in the room.',
      }),
    ),
    maxChildOccupantsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Max child occupants count exception.' },
      ),
    ),
    maxOccupantsCount: Type.Optional(
      Type.Integer({
        description:
          'Max occupants count. The total number of guests allowed to stay overnight in the guestroom.',
      }),
    ),
    maxOccupantsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Max occupants count exception.' },
      ),
    ),
    privateHome: Type.Optional(
      Type.Boolean({
        description:
          "Private home. A privately owned home (house, townhouse, apartment, cabin, bungalow etc) that may or not serve as the owner's residence, but is rented out in its entirety or by the room(s) to paying guest(s) for vacation stays. Not for lease-based, long-term residency.",
      }),
    ),
    privateHomeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Private home exception.' },
      ),
    ),
    suite: Type.Optional(
      Type.Boolean({
        description:
          'Suite. A guestroom category that implies both a bedroom area and a separate living area. There may or may not be full walls and doors separating the two areas, but regardless, they are very distinct. Does not mean a couch or chair in a bedroom.',
      }),
    ),
    suiteException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Suite exception.' },
      ),
    ),
    tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNIT_TIER_UNSPECIFIED'),
          Type.Literal('STANDARD_UNIT'),
          Type.Literal('DELUXE_UNIT'),
        ],
        {
          description:
            'Tier. Classification of the unit based on available features/amenities. A non-standard tier is only permitted if at least one other unit type falls under the standard tier.',
        },
      ),
    ),
    tierException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Tier exception.' },
      ),
    ),
    totalLivingAreas: Type.Optional(LivingAreaSchema),
    views: Type.Optional(ViewsFromUnitSchema),
  },
  { ref: 'GuestUnitFeatures', description: 'Features and available amenities in the guest unit.' },
)

export type GuestUnitFeatures = Static<typeof GuestUnitFeaturesSchema>

export const GuestUnitTypeSchema = Type.Object(
  {
    codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Unit or room code identifiers for a single GuestUnitType. Each code must be unique within a Lodging instance.',
      }),
    ),
    features: Type.Optional(GuestUnitFeaturesSchema),
    label: Type.Optional(
      Type.String({
        description:
          'Required. Short, English label or name of the GuestUnitType. Target <50 chars.',
      }),
    ),
  },
  {
    ref: 'GuestUnitType',
    description: 'A specific type of unit primarily defined by its features.',
  },
)

export type GuestUnitType = Static<typeof GuestUnitTypeSchema>

export const IncreasedFoodSafetySchema = Type.Object(
  {
    diningAreasAdditionalSanitation: Type.Optional(
      Type.Boolean({ description: 'Additional sanitation in dining areas.' }),
    ),
    diningAreasAdditionalSanitationException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dining areas additional sanitation exception.' },
      ),
    ),
    disposableFlatware: Type.Optional(Type.Boolean({ description: 'Disposable flatware.' })),
    disposableFlatwareException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Disposable flatware exception.' },
      ),
    ),
    foodPreparationAndServingAdditionalSafety: Type.Optional(
      Type.Boolean({ description: 'Additional safety measures during food prep and serving.' }),
    ),
    foodPreparationAndServingAdditionalSafetyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Food preparation and serving additional safety exception.' },
      ),
    ),
    individualPackagedMeals: Type.Optional(
      Type.Boolean({ description: 'Individually-packaged meals.' }),
    ),
    individualPackagedMealsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Individual packaged meals exception.' },
      ),
    ),
    singleUseFoodMenus: Type.Optional(Type.Boolean({ description: 'Single-use menus.' })),
    singleUseFoodMenusException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Single use food menus exception.' },
      ),
    ),
  },
  {
    ref: 'IncreasedFoodSafety',
    description: 'Increased food safety measures implemented by the hotel during COVID-19.',
  },
)

export type IncreasedFoodSafety = Static<typeof IncreasedFoodSafetySchema>

export const MinimizedContactSchema = Type.Object(
  {
    contactlessCheckinCheckout: Type.Optional(
      Type.Boolean({ description: 'No-contact check-in and check-out.' }),
    ),
    contactlessCheckinCheckoutException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Contactless check-in check-out exception.' },
      ),
    ),
    digitalGuestRoomKeys: Type.Optional(
      Type.Boolean({ description: 'Keyless mobile entry to guest rooms.' }),
    ),
    digitalGuestRoomKeysException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Digital guest room keys exception.' },
      ),
    ),
    housekeepingScheduledRequestOnly: Type.Optional(
      Type.Boolean({ description: 'Housekeeping scheduled by request only.' }),
    ),
    housekeepingScheduledRequestOnlyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Housekeeping scheduled request only exception.' },
      ),
    ),
    noHighTouchItemsCommonAreas: Type.Optional(
      Type.Boolean({
        description: 'High-touch items, such as magazines, removed from common areas.',
      }),
    ),
    noHighTouchItemsCommonAreasException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'No high touch items common areas exception.' },
      ),
    ),
    noHighTouchItemsGuestRooms: Type.Optional(
      Type.Boolean({
        description: 'High-touch items, such as decorative pillows, removed from guest rooms.',
      }),
    ),
    noHighTouchItemsGuestRoomsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'No high touch items guest rooms exception.' },
      ),
    ),
    plasticKeycardsDisinfected: Type.Optional(
      Type.Boolean({ description: 'Plastic key cards are disinfected or discarded.' }),
    ),
    plasticKeycardsDisinfectedException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Plastic keycards disinfected exception.' },
      ),
    ),
    roomBookingsBuffer: Type.Optional(
      Type.Boolean({ description: 'Buffer maintained between room bookings.' }),
    ),
    roomBookingsBufferException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Room bookings buffer exception.' },
      ),
    ),
  },
  {
    ref: 'MinimizedContact',
    description: 'Minimized contact measures implemented by the hotel during COVID-19.',
  },
)

export type MinimizedContact = Static<typeof MinimizedContactSchema>

export const PersonalProtectionSchema = Type.Object(
  {
    commonAreasOfferSanitizingItems: Type.Optional(
      Type.Boolean({
        description: 'Hand-sanitizer and/or sanitizing wipes are offered in common areas.',
      }),
    ),
    commonAreasOfferSanitizingItemsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Common areas offer sanitizing items exception.' },
      ),
    ),
    faceMaskRequired: Type.Optional(
      Type.Boolean({ description: 'Masks required on the property.' }),
    ),
    faceMaskRequiredException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Face mask required exception.' },
      ),
    ),
    guestRoomHygieneKitsAvailable: Type.Optional(
      Type.Boolean({
        description: 'In-room hygiene kits with masks, hand sanitizer, and/or antibacterial wipes.',
      }),
    ),
    guestRoomHygieneKitsAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Guest room hygiene kits available exception.' },
      ),
    ),
    protectiveEquipmentAvailable: Type.Optional(
      Type.Boolean({ description: 'Masks and/or gloves available for guests.' }),
    ),
    protectiveEquipmentAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Protective equipment available exception.' },
      ),
    ),
  },
  {
    ref: 'PersonalProtection',
    description: 'Personal protection measures implemented by the hotel during COVID-19.',
  },
)

export type PersonalProtection = Static<typeof PersonalProtectionSchema>

export const PhysicalDistancingSchema = Type.Object(
  {
    commonAreasPhysicalDistancingArranged: Type.Optional(
      Type.Boolean({ description: 'Common areas arranged to maintain physical distancing.' }),
    ),
    commonAreasPhysicalDistancingArrangedException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Common areas physical distancing arranged exception.' },
      ),
    ),
    physicalDistancingRequired: Type.Optional(
      Type.Boolean({ description: 'Physical distancing required.' }),
    ),
    physicalDistancingRequiredException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Physical distancing required exception.' },
      ),
    ),
    safetyDividers: Type.Optional(
      Type.Boolean({ description: 'Safety dividers at front desk and other locations.' }),
    ),
    safetyDividersException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Safety dividers exception.' },
      ),
    ),
    sharedAreasLimitedOccupancy: Type.Optional(
      Type.Boolean({ description: 'Guest occupancy limited within shared facilities.' }),
    ),
    sharedAreasLimitedOccupancyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Shared areas limited occupancy exception.' },
      ),
    ),
    wellnessAreasHavePrivateSpaces: Type.Optional(
      Type.Boolean({ description: 'Private spaces designated in spa and wellness areas.' }),
    ),
    wellnessAreasHavePrivateSpacesException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Wellness areas have private spaces exception.' },
      ),
    ),
  },
  {
    ref: 'PhysicalDistancing',
    description: 'Physical distancing measures implemented by the hotel during COVID-19.',
  },
)

export type PhysicalDistancing = Static<typeof PhysicalDistancingSchema>

export const HealthAndSafetySchema = Type.Object(
  {
    enhancedCleaning: Type.Optional(EnhancedCleaningSchema),
    increasedFoodSafety: Type.Optional(IncreasedFoodSafetySchema),
    minimizedContact: Type.Optional(MinimizedContactSchema),
    personalProtection: Type.Optional(PersonalProtectionSchema),
    physicalDistancing: Type.Optional(PhysicalDistancingSchema),
  },
  {
    ref: 'HealthAndSafety',
    description: 'Health and safety measures implemented by the hotel during COVID-19.',
  },
)

export type HealthAndSafety = Static<typeof HealthAndSafetySchema>

export const HousekeepingSchema = Type.Object(
  {
    dailyHousekeeping: Type.Optional(
      Type.Boolean({
        description:
          "Daily housekeeping. Guest units are cleaned by hotel staff daily during guest's stay.",
      }),
    ),
    dailyHousekeepingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Daily housekeeping exception.' },
      ),
    ),
    housekeepingAvailable: Type.Optional(
      Type.Boolean({
        description:
          "Housekeeping available. Guest units are cleaned by hotel staff during guest's stay. Schedule may vary from daily, weekly, or specific days of the week.",
      }),
    ),
    housekeepingAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Housekeeping available exception.' },
      ),
    ),
    turndownService: Type.Optional(
      Type.Boolean({
        description:
          'Turndown service. Hotel staff enters guest units to prepare the bed for sleep use. May or may not include some light housekeeping. May or may not include an evening snack or candy. Also known as evening service.',
      }),
    ),
    turndownServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Turndown service exception.' },
      ),
    ),
  },
  {
    ref: 'Housekeeping',
    description:
      'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
  },
)

export type Housekeeping = Static<typeof HousekeepingSchema>

export const LodgingMetadataSchema = Type.Object(
  {
    updateTime: Type.Optional(
      Type.String({
        description:
          'Required. The latest time at which the Lodging data is asserted to be true in the real world. This is not necessarily the time at which the request is made.',
      }),
    ),
  },
  { ref: 'LodgingMetadata', description: 'Metadata for the Lodging.' },
)

export type LodgingMetadata = Static<typeof LodgingMetadataSchema>

export const ParkingSchema = Type.Object(
  {
    electricCarChargingStations: Type.Optional(
      Type.Boolean({
        description:
          'Electric car charging stations. Electric power stations, usually located outdoors, into which guests plug their electric cars to receive a charge.',
      }),
    ),
    electricCarChargingStationsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Electric car charging stations exception.' },
      ),
    ),
    freeParking: Type.Optional(
      Type.Boolean({
        description:
          'Free parking. The hotel allows the cars of guests to be parked for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff. Free parking must be available to all guests (limited conditions does not apply).',
      }),
    ),
    freeParkingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free parking exception.' },
      ),
    ),
    freeSelfParking: Type.Optional(
      Type.Boolean({
        description:
          'Free self parking. Guests park their own cars for free. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply.',
      }),
    ),
    freeSelfParkingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free self parking exception.' },
      ),
    ),
    freeValetParking: Type.Optional(
      Type.Boolean({
        description:
          'Free valet parking. Hotel staff member parks the cars of guests. Parking with this service is free.',
      }),
    ),
    freeValetParkingException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free valet parking exception.' },
      ),
    ),
    parkingAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Parking available. The hotel allows the cars of guests to be parked. Can be free or for a fee. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Parking may be performed by the guest or by hotel staff.',
      }),
    ),
    parkingAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Parking available exception.' },
      ),
    ),
    selfParkingAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Self parking available. Guests park their own cars. Parking facility may be an outdoor lot or an indoor garage, but must be onsite. Nearby parking does not apply. Can be free or for a fee.',
      }),
    ),
    selfParkingAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Self parking available exception.' },
      ),
    ),
    valetParkingAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Valet parking available. Hotel staff member parks the cars of guests. Parking with this service can be free or for a fee.',
      }),
    ),
    valetParkingAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Valet parking available exception.' },
      ),
    ),
  },
  { ref: 'Parking', description: 'Parking options at the property.' },
)

export type Parking = Static<typeof ParkingSchema>

export const PetsSchema = Type.Object(
  {
    catsAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Cats allowed. Domesticated felines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      }),
    ),
    catsAllowedException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cats allowed exception.' },
      ),
    ),
    dogsAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Dogs allowed. Domesticated canines are permitted at the property and allowed to stay in the guest room of their owner. May or may not require a fee.',
      }),
    ),
    dogsAllowedException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dogs allowed exception.' },
      ),
    ),
    petsAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Pets allowed. Household animals are allowed at the property and in the specific guest room of their owner. May or may not include dogs, cats, reptiles and/or fish. May or may not require a fee. Service animals are not considered to be pets, so not governed by this policy.',
      }),
    ),
    petsAllowedException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pets allowed exception.' },
      ),
    ),
    petsAllowedFree: Type.Optional(
      Type.Boolean({
        description:
          'Pets allowed free. Household animals are allowed at the property and in the specific guest room of their owner for free. May or may not include dogs, cats, reptiles, and/or fish.',
      }),
    ),
    petsAllowedFreeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pets allowed free exception.' },
      ),
    ),
  },
  { ref: 'Pets', description: 'Policies regarding guest-owned animals.' },
)

export type Pets = Static<typeof PetsSchema>

export const PaymentOptionsSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Boolean({ description: 'Cash. The hotel accepts payment by paper/coin currency.' }),
    ),
    cashException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cash exception.' },
      ),
    ),
    cheque: Type.Optional(
      Type.Boolean({
        description:
          "Cheque. The hotel accepts a printed document issued by the guest's bank in the guest's name as a form of payment.",
      }),
    ),
    chequeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cheque exception.' },
      ),
    ),
    creditCard: Type.Optional(
      Type.Boolean({
        description:
          'Credit card. The hotel accepts payment by a card issued by a bank or credit card company. Also known as charge card, debit card, bank card, or charge plate.',
      }),
    ),
    creditCardException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Credit card exception.' },
      ),
    ),
    debitCard: Type.Optional(
      Type.Boolean({
        description:
          "Debit card. The hotel accepts a bank-issued card that immediately deducts the charged funds from the guest's bank account upon processing.",
      }),
    ),
    debitCardException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Debit card exception.' },
      ),
    ),
    mobileNfc: Type.Optional(
      Type.Boolean({
        description:
          "Mobile nfc. The hotel has the compatible computer hardware terminal that reads and charges a payment app on the guest's smartphone without requiring the two devices to make physical contact. Also known as Apple Pay, Google Pay, Samsung Pay.",
      }),
    ),
    mobileNfcException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mobile nfc exception.' },
      ),
    ),
  },
  { ref: 'PaymentOptions', description: 'Forms of payment accepted at the property.' },
)

export type PaymentOptions = Static<typeof PaymentOptionsSchema>

export const PoliciesSchema = Type.Object(
  {
    allInclusiveAvailable: Type.Optional(
      Type.Boolean({
        description:
          'All inclusive available. The hotel offers a rate option that includes the cost of the room, meals, activities, and other amenities that might otherwise be charged separately.',
      }),
    ),
    allInclusiveAvailableException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'All inclusive available exception.' },
      ),
    ),
    allInclusiveOnly: Type.Optional(
      Type.Boolean({
        description:
          'All inclusive only. The only rate option offered by the hotel is a rate that includes the cost of the room, meals, activities and other amenities that might otherwise be charged separately.',
      }),
    ),
    allInclusiveOnlyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'All inclusive only exception.' },
      ),
    ),
    checkinTime: Type.Optional(TimeOfDaySchema),
    checkinTimeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Check-in time exception.' },
      ),
    ),
    checkoutTime: Type.Optional(TimeOfDaySchema),
    checkoutTimeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Check-out time exception.' },
      ),
    ),
    kidsStayFree: Type.Optional(
      Type.Boolean({
        description:
          "Kids stay free. The children of guests are allowed to stay in the room/suite of a parent or adult without an additional fee. The policy may or may not stipulate a limit of the child's age or the overall number of children allowed.",
      }),
    ),
    kidsStayFreeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Kids stay free exception.' },
      ),
    ),
    maxChildAge: Type.Optional(
      Type.Integer({
        description:
          'Max child age. The hotel allows children up to a certain age to stay in the room/suite of a parent or adult without an additional fee.',
      }),
    ),
    maxChildAgeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Max child age exception.' },
      ),
    ),
    maxKidsStayFreeCount: Type.Optional(
      Type.Integer({
        description:
          'Max kids stay free count. The hotel allows a specific, defined number of children to stay in the room/suite of a parent or adult without an additional fee.',
      }),
    ),
    maxKidsStayFreeCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Max kids stay free count exception.' },
      ),
    ),
    paymentOptions: Type.Optional(PaymentOptionsSchema),
    smokeFreeProperty: Type.Optional(
      Type.Boolean({
        description:
          'Smoke free property. Smoking is not allowed inside the building, on balconies, or in outside spaces. Hotels that offer a designated area for guests to smoke are not considered smoke-free properties.',
      }),
    ),
    smokeFreePropertyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Smoke free property exception.' },
      ),
    ),
  },
  { ref: 'Policies', description: 'Property rules that impact guests.' },
)

export type Policies = Static<typeof PoliciesSchema>

export const PoolsSchema = Type.Object(
  {
    adultPool: Type.Optional(
      Type.Boolean({
        description:
          'Adult pool. A pool restricted for use by adults only. Can be indoors or outdoors.',
      }),
    ),
    adultPoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Adult pool exception.' },
      ),
    ),
    hotTub: Type.Optional(
      Type.Boolean({
        description:
          'Hot tub. A man-made pool containing bubbling water maintained at a higher temperature and circulated by aerating jets for the purpose of soaking, relaxation and hydrotherapy. Can be indoors or outdoors. Not used for active swimming. Also known as Jacuzzi. Hot tub must be in a common area where all guests can access it. Does not apply to room-specific hot tubs that are only accessible to guest occupying that room.',
      }),
    ),
    hotTubException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hot tub exception.' },
      ),
    ),
    indoorPool: Type.Optional(
      Type.Boolean({
        description:
          'Indoor pool. A pool located inside the hotel and available for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    indoorPoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Indoor pool exception.' },
      ),
    ),
    indoorPoolsCount: Type.Optional(
      Type.Integer({
        description: 'Indoor pools count. The sum of all indoor pools at the hotel.',
      }),
    ),
    indoorPoolsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Indoor pools count exception.' },
      ),
    ),
    lazyRiver: Type.Optional(
      Type.Boolean({
        description:
          'Lazy river. A man-made pool or several interconnected recreational pools built to mimic the shape and current of a winding river where guests float in the water on inflated rubber tubes. Can be indoors or outdoors.',
      }),
    ),
    lazyRiverException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Lazy river exception.' },
      ),
    ),
    lifeguard: Type.Optional(
      Type.Boolean({
        description:
          "Lifeguard. A trained member of the hotel staff stationed by the hotel's indoor or outdoor swimming area and responsible for the safety of swimming guests.",
      }),
    ),
    lifeguardException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Lifeguard exception.' },
      ),
    ),
    outdoorPool: Type.Optional(
      Type.Boolean({
        description:
          'Outdoor pool. A pool located outside on the grounds of the hotel and available for guests to use for swimming, soaking or recreation. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    outdoorPoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Outdoor pool exception.' },
      ),
    ),
    outdoorPoolsCount: Type.Optional(
      Type.Integer({
        description: 'Outdoor pools count. The sum of all outdoor pools at the hotel.',
      }),
    ),
    outdoorPoolsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Outdoor pools count exception.' },
      ),
    ),
    pool: Type.Optional(
      Type.Boolean({
        description:
          'Pool. The presence of a pool, either indoors or outdoors, for guests to use for swimming and/or soaking. Use may or may not be restricted to adults and/or children.',
      }),
    ),
    poolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pool exception.' },
      ),
    ),
    poolsCount: Type.Optional(
      Type.Integer({ description: 'Pools count. The sum of all pools at the hotel.' }),
    ),
    poolsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Pools count exception.' },
      ),
    ),
    wadingPool: Type.Optional(
      Type.Boolean({
        description:
          'Wading pool. A shallow pool designed for small children to play in. Can be indoors or outdoors. Also known as kiddie pool.',
      }),
    ),
    wadingPoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Wading pool exception.' },
      ),
    ),
    waterPark: Type.Optional(
      Type.Boolean({
        description:
          'Water park. An aquatic recreation area with a large pool or series of pools that has features such as a water slide or tube, wavepool, fountains, rope swings, and/or obstacle course. Can be indoors or outdoors. Also known as adventure pool.',
      }),
    ),
    waterParkException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Water park exception.' },
      ),
    ),
    waterslide: Type.Optional(
      Type.Boolean({
        description:
          'Waterslide. A continuously wetted chute positioned by an indoor or outdoor pool which people slide down into the water.',
      }),
    ),
    waterslideException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Waterslide exception.' },
      ),
    ),
    wavePool: Type.Optional(
      Type.Boolean({
        description:
          "Wave pool. A large indoor or outdoor pool with a machine that produces water currents to mimic the ocean's crests.",
      }),
    ),
    wavePoolException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Wave pool exception.' },
      ),
    ),
  },
  {
    ref: 'Pools',
    description: 'Swimming pool or recreational water facilities available at the hotel.',
  },
)

export type Pools = Static<typeof PoolsSchema>

export const PropertySchema = Type.Object(
  {
    builtYear: Type.Optional(
      Type.Integer({
        description: 'Built year. The year that construction of the property was completed.',
      }),
    ),
    builtYearException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Built year exception.' },
      ),
    ),
    floorsCount: Type.Optional(
      Type.Integer({
        description:
          'Floors count. The number of stories the building has from the ground floor to the top floor that are accessible to guests.',
      }),
    ),
    floorsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Floors count exception.' },
      ),
    ),
    lastRenovatedYear: Type.Optional(
      Type.Integer({
        description:
          'Last renovated year. The year when the most recent renovation of the property was completed. Renovation may include all or any combination of the following: the units, the public spaces, the exterior, or the interior.',
      }),
    ),
    lastRenovatedYearException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Last renovated year exception.' },
      ),
    ),
    roomsCount: Type.Optional(
      Type.Integer({
        description:
          'Rooms count. The total number of rooms and suites bookable by guests for an overnight stay. Does not include event space, public spaces, conference rooms, fitness rooms, business centers, spa, salon, restaurants/bars, or shops.',
      }),
    ),
    roomsCountException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Rooms count exception.' },
      ),
    ),
  },
  {
    ref: 'Property',
    description:
      "General factual information about the property's physical structure and important dates.",
  },
)

export type Property = Static<typeof PropertySchema>

export const LanguagesSpokenSchema = Type.Object(
  {
    arabicSpoken: Type.Optional(
      Type.Boolean({ description: 'Arabic. At least one staff member speaks Arabic.' }),
    ),
    arabicSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Arabic exception.' },
      ),
    ),
    cantoneseSpoken: Type.Optional(
      Type.Boolean({ description: 'Cantonese. At least one staff member speaks Cantonese.' }),
    ),
    cantoneseSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Cantonese exception.' },
      ),
    ),
    dutchSpoken: Type.Optional(
      Type.Boolean({ description: 'Dutch. At least one staff member speaks Dutch.' }),
    ),
    dutchSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Dutch exception.' },
      ),
    ),
    englishSpoken: Type.Optional(
      Type.Boolean({ description: 'English. At least one staff member speaks English.' }),
    ),
    englishSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'English exception.' },
      ),
    ),
    filipinoSpoken: Type.Optional(
      Type.Boolean({ description: 'Filipino. At least one staff member speaks Filipino.' }),
    ),
    filipinoSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Filipino exception.' },
      ),
    ),
    frenchSpoken: Type.Optional(
      Type.Boolean({ description: 'French. At least one staff member speaks French.' }),
    ),
    frenchSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'French exception.' },
      ),
    ),
    germanSpoken: Type.Optional(
      Type.Boolean({ description: 'German. At least one staff member speaks German.' }),
    ),
    germanSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'German exception.' },
      ),
    ),
    hindiSpoken: Type.Optional(
      Type.Boolean({ description: 'Hindi. At least one staff member speaks Hindi.' }),
    ),
    hindiSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Hindi exception.' },
      ),
    ),
    indonesianSpoken: Type.Optional(
      Type.Boolean({ description: 'Indonesian. At least one staff member speaks Indonesian.' }),
    ),
    indonesianSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Indonesian exception.' },
      ),
    ),
    italianSpoken: Type.Optional(
      Type.Boolean({ description: 'Italian. At least one staff member speaks Italian.' }),
    ),
    italianSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Italian exception.' },
      ),
    ),
    japaneseSpoken: Type.Optional(
      Type.Boolean({ description: 'Japanese. At least one staff member speaks Japanese.' }),
    ),
    japaneseSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Japanese exception.' },
      ),
    ),
    koreanSpoken: Type.Optional(
      Type.Boolean({ description: 'Korean. At least one staff member speaks Korean.' }),
    ),
    koreanSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Korean exception.' },
      ),
    ),
    mandarinSpoken: Type.Optional(
      Type.Boolean({ description: 'Mandarin. At least one staff member speaks Mandarin.' }),
    ),
    mandarinSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Mandarin exception.' },
      ),
    ),
    portugueseSpoken: Type.Optional(
      Type.Boolean({ description: 'Portuguese. At least one staff member speaks Portuguese.' }),
    ),
    portugueseSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Portuguese exception.' },
      ),
    ),
    russianSpoken: Type.Optional(
      Type.Boolean({ description: 'Russian. At least one staff member speaks Russian.' }),
    ),
    russianSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Russian exception.' },
      ),
    ),
    spanishSpoken: Type.Optional(
      Type.Boolean({ description: 'Spanish. At least one staff member speaks Spanish.' }),
    ),
    spanishSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Spanish exception.' },
      ),
    ),
    vietnameseSpoken: Type.Optional(
      Type.Boolean({ description: 'Vietnamese. At least one staff member speaks Vietnamese.' }),
    ),
    vietnameseSpokenException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Vietnamese exception.' },
      ),
    ),
  },
  { ref: 'LanguagesSpoken', description: 'Languages spoken by at least one staff member.' },
)

export type LanguagesSpoken = Static<typeof LanguagesSpokenSchema>

export const ServicesSchema = Type.Object(
  {
    baggageStorage: Type.Optional(
      Type.Boolean({
        description:
          'Baggage storage. A provision for guests to leave their bags at the hotel when they arrive for their stay before the official check-in time. May or may not apply for guests who wish to leave their bags after check-out and before departing the locale. Also known as bag dropoff.',
      }),
    ),
    baggageStorageException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Baggage storage exception.' },
      ),
    ),
    concierge: Type.Optional(
      Type.Boolean({
        description:
          'Concierge. Hotel staff member(s) responsible for facilitating an easy, comfortable stay through making reservations for meals, sourcing theater tickets, arranging tours, finding a doctor, making recommendations, and answering questions.',
      }),
    ),
    conciergeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Concierge exception.' },
      ),
    ),
    convenienceStore: Type.Optional(
      Type.Boolean({
        description:
          'Convenience store. A shop at the hotel primarily selling snacks, drinks, non-prescription medicines, health and beauty aids, magazines and newspapers.',
      }),
    ),
    convenienceStoreException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Convenience store exception.' },
      ),
    ),
    currencyExchange: Type.Optional(
      Type.Boolean({
        description:
          "Currency exchange. A staff member or automated machine tasked with the transaction of providing the native currency of the hotel's locale in exchange for the foreign currency provided by a guest.",
      }),
    ),
    currencyExchangeException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Currency exchange exception.' },
      ),
    ),
    elevator: Type.Optional(
      Type.Boolean({
        description:
          'Elevator. A passenger elevator that transports guests from one story to another. Also known as lift.',
      }),
    ),
    elevatorException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Elevator exception.' },
      ),
    ),
    frontDesk: Type.Optional(
      Type.Boolean({
        description:
          'Front desk. A counter or desk in the lobby or the immediate interior of the hotel where a member of the staff greets guests and processes the information related to their stay (including check-in and check-out). May or may not be manned and open 24/7.',
      }),
    ),
    frontDeskException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Front desk exception.' },
      ),
    ),
    fullServiceLaundry: Type.Optional(
      Type.Boolean({
        description:
          'Full service laundry. Laundry and dry cleaning facilitated and handled by the hotel on behalf of the guest. Does not include the provision for guests to do their own laundry in on-site machines.',
      }),
    ),
    fullServiceLaundryException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Full service laundry exception.' },
      ),
    ),
    giftShop: Type.Optional(
      Type.Boolean({
        description:
          'Gift shop. An on-site store primarily selling souvenirs, mementos and other gift items. May or may not also sell sundries, magazines and newspapers, clothing, or snacks.',
      }),
    ),
    giftShopException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Gift shop exception.' },
      ),
    ),
    languagesSpoken: Type.Optional(LanguagesSpokenSchema),
    selfServiceLaundry: Type.Optional(
      Type.Boolean({
        description:
          'Self service laundry. On-site clothes washers and dryers accessible to guests for the purpose of washing and drying their own clothes. May or may not require payment to use the machines.',
      }),
    ),
    selfServiceLaundryException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Self service laundry exception.' },
      ),
    ),
    socialHour: Type.Optional(
      Type.Boolean({
        description:
          'Social hour. A reception with complimentary soft drinks, tea, coffee, wine and/or cocktails in the afternoon or evening. Can be hosted by hotel staff or guests may serve themselves. Also known as wine hour. The availability of coffee/tea in the lobby throughout the day does not constitute a social or wine hour.',
      }),
    ),
    socialHourException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Social hour exception.' },
      ),
    ),
    twentyFourHourFrontDesk: Type.Optional(
      Type.Boolean({ description: '24hr front desk. Front desk is staffed 24 hours a day.' }),
    ),
    twentyFourHourFrontDeskException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: '24hr front desk exception.' },
      ),
    ),
    wakeUpCalls: Type.Optional(
      Type.Boolean({
        description:
          'Wake up calls. By direction of the guest, a hotel staff member will phone the guest unit at the requested hour. Also known as morning call.',
      }),
    ),
    wakeUpCallsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Wake up calls exception.' },
      ),
    ),
  },
  {
    ref: 'Services',
    description:
      'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
  },
)

export type Services = Static<typeof ServicesSchema>

export const TransportationSchema = Type.Object(
  {
    airportShuttle: Type.Optional(
      Type.Boolean({
        description:
          "Airport shuttle. The hotel provides guests with a chauffeured van or bus to and from the airport. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them. Applies if the hotel has a third-party shuttle service (office/desk etc.) within the hotel. As long as hotel provides this service, it doesn't matter if it's directly with them or a third party they work with. Does not apply if guest has to coordinate with an entity outside/other than the hotel.",
      }),
    ),
    airportShuttleException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Airport shuttle exception.' },
      ),
    ),
    carRentalOnProperty: Type.Optional(
      Type.Boolean({
        description:
          'Car rental on property. A branch of a rental car company with a processing desk in the hotel. Available cars for rent may be awaiting at the hotel or in a nearby lot.',
      }),
    ),
    carRentalOnPropertyException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Car rental on property exception.' },
      ),
    ),
    freeAirportShuttle: Type.Optional(
      Type.Boolean({
        description:
          'Free airport shuttle. Airport shuttle is free to guests. Must be free to all guests without any conditions.',
      }),
    ),
    freeAirportShuttleException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free airport shuttle exception.' },
      ),
    ),
    freePrivateCarService: Type.Optional(
      Type.Boolean({
        description: 'Free private car service. Private chauffeured car service is free to guests.',
      }),
    ),
    freePrivateCarServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free private car service exception.' },
      ),
    ),
    localShuttle: Type.Optional(
      Type.Boolean({
        description:
          'Local shuttle. A car, van or bus provided by the hotel to transport guests to destinations within a specified range of distance around the hotel. Usually shopping and/or convention centers, downtown districts, or beaches. Can be free or for a fee.',
      }),
    ),
    localShuttleException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Local shuttle exception.' },
      ),
    ),
    privateCarService: Type.Optional(
      Type.Boolean({
        description:
          'Private car service. Hotel provides a private chauffeured car to transport guests to destinations. Passengers in the car are either alone or are known to one another and have requested the car together. Service can be free or for a fee and travel distance is usually limited to a specific range. Not a taxi.',
      }),
    ),
    privateCarServiceException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Private car service exception.' },
      ),
    ),
    transfer: Type.Optional(
      Type.Boolean({
        description:
          'Transfer. Hotel provides a shuttle service or car service to take guests to and from the nearest airport or train station. Can be free or for a fee. Guests may share the vehicle with other guests unknown to them.',
      }),
    ),
    transferException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Transfer exception.' },
      ),
    ),
  },
  {
    ref: 'Transportation',
    description: 'Vehicles or vehicular services facilitated or owned by the property.',
  },
)

export type Transportation = Static<typeof TransportationSchema>

export const WellnessSchema = Type.Object(
  {
    doctorOnCall: Type.Optional(
      Type.Boolean({
        description:
          'Doctor on call. The hotel has a contract with a medical professional who provides services to hotel guests should they fall ill during their stay. The doctor may or may not have an on-site office or be at the hotel at all times.',
      }),
    ),
    doctorOnCallException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Doctor on call exception.' },
      ),
    ),
    ellipticalMachine: Type.Optional(
      Type.Boolean({
        description:
          'Elliptical machine. An electric, stationary fitness machine with pedals that simulates climbing, walking or running and provides a user-controlled range of speeds and tensions. May not have arm-controlled levers to work out the upper body as well. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    ellipticalMachineException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Elliptical machine exception.' },
      ),
    ),
    fitnessCenter: Type.Optional(
      Type.Boolean({
        description:
          'Fitness center. A room or building at the hotel containing equipment to promote physical activity, such as treadmills, elliptical machines, stationary bikes, weight machines, free weights, and/or stretching mats. Use of the fitness center can be free or for a fee. May or may not be staffed. May or may not offer instructor-led classes in various styles of physical conditioning. May or may not be open 24/7. May or may not include locker rooms and showers. Also known as health club, gym, fitness room, health center.',
      }),
    ),
    fitnessCenterException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Fitness center exception.' },
      ),
    ),
    freeFitnessCenter: Type.Optional(
      Type.Boolean({
        description: 'Free fitness center. Guests may use the fitness center for free.',
      }),
    ),
    freeFitnessCenterException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free fitness center exception.' },
      ),
    ),
    freeWeights: Type.Optional(
      Type.Boolean({
        description:
          'Free weights. Individual handheld fitness equipment of varied weights used for upper body strength training or bodybuilding. Also known as barbells, dumbbells, or kettlebells. Often stored on a rack with the weights arranged from light to heavy. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    freeWeightsException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Free weights exception.' },
      ),
    ),
    massage: Type.Optional(
      Type.Boolean({
        description:
          "Massage. A service provided by a trained massage therapist involving the physical manipulation of a guest's muscles in order to achieve relaxation or pain relief.",
      }),
    ),
    massageException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Massage exception.' },
      ),
    ),
    salon: Type.Optional(
      Type.Boolean({
        description:
          'Salon. A room at the hotel where professionals provide hair styling services such as shampooing, blow drying, hair dos, hair cutting and hair coloring. Also known as hairdresser or beauty salon.',
      }),
    ),
    salonException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Salon exception.' },
      ),
    ),
    sauna: Type.Optional(
      Type.Boolean({
        description:
          'Sauna. A wood-paneled room heated to a high temperature where guests sit on built-in wood benches for the purpose of perspiring and relaxing their muscles. Can be dry or slightly wet heat. Not a steam room.',
      }),
    ),
    saunaException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Sauna exception.' },
      ),
    ),
    spa: Type.Optional(
      Type.Boolean({
        description:
          'Spa. A designated area, room or building at the hotel offering health and beauty treatment through such means as steam baths, exercise equipment, and massage. May also offer facials, nail care, and hair care. Services are usually available by appointment and for an additional fee. Does not apply if hotel only offers a steam room; must offer other beauty and/or health treatments as well.',
      }),
    ),
    spaException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Spa exception.' },
      ),
    ),
    treadmill: Type.Optional(
      Type.Boolean({
        description:
          'Treadmill. An electric stationary fitness machine that simulates a moving path to promote walking or running within a range of user-controlled speeds and inclines. Also known as running machine. Commonly found in a gym, fitness room, health center, or health club.',
      }),
    ),
    treadmillException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Treadmill exception.' },
      ),
    ),
    weightMachine: Type.Optional(
      Type.Boolean({
        description:
          'Weight machine. Non-electronic fitness equipment designed for the user to target the exertion of different muscles. Usually incorporates a padded seat, a stack of flat weights and various bars and pulleys. May be designed for toning a specific part of the body or may involve different user-controlled settings, hardware and pulleys so as to provide an overall workout in one machine. Commonly found in a gym, fitness center, fitness room, or health club.',
      }),
    ),
    weightMachineException: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXCEPTION_UNSPECIFIED'),
          Type.Literal('UNDER_CONSTRUCTION'),
          Type.Literal('DEPENDENT_ON_SEASON'),
          Type.Literal('DEPENDENT_ON_DAY_OF_WEEK'),
        ],
        { description: 'Weight machine exception.' },
      ),
    ),
  },
  {
    ref: 'Wellness',
    description:
      'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
  },
)

export type Wellness = Static<typeof WellnessSchema>

export const LodgingSchema = Type.Object(
  {
    accessibility: Type.Optional(AccessibilitySchema),
    activities: Type.Optional(ActivitiesSchema),
    allUnits: Type.Optional(GuestUnitFeaturesSchema),
    business: Type.Optional(BusinessSchema),
    commonLivingArea: Type.Optional(LivingAreaSchema),
    connectivity: Type.Optional(ConnectivitySchema),
    families: Type.Optional(FamiliesSchema),
    foodAndDrink: Type.Optional(FoodAndDrinkSchema),
    guestUnits: Type.Optional(
      Type.Array(GuestUnitTypeSchema, {
        description: 'Individual GuestUnitTypes that are available in this Lodging.',
      }),
    ),
    healthAndSafety: Type.Optional(HealthAndSafetySchema),
    housekeeping: Type.Optional(HousekeepingSchema),
    metadata: Type.Optional(LodgingMetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/lodging`',
      }),
    ),
    parking: Type.Optional(ParkingSchema),
    pets: Type.Optional(PetsSchema),
    policies: Type.Optional(PoliciesSchema),
    pools: Type.Optional(PoolsSchema),
    property: Type.Optional(PropertySchema),
    services: Type.Optional(ServicesSchema),
    someUnits: Type.Optional(GuestUnitFeaturesSchema),
    transportation: Type.Optional(TransportationSchema),
    wellness: Type.Optional(WellnessSchema),
  },
  { ref: 'Lodging', description: 'Lodging of a location that provides accomodations.' },
)

export type Lodging = Static<typeof LodgingSchema>

export const GetGoogleUpdatedLodgingResponseSchema = Type.Object(
  {
    diffMask: Type.Optional(
      Type.String({
        description:
          'Required. The fields in the Lodging that have been updated by Google. Repeated field items are not individually specified.',
      }),
    ),
    lodging: Type.Optional(LodgingSchema),
  },
  {
    ref: 'GetGoogleUpdatedLodgingResponse',
    description: 'Response message for LodgingService.GetGoogleUpdatedLodging',
  },
)

export type GetGoogleUpdatedLodgingResponse = Static<typeof GetGoogleUpdatedLodgingResponseSchema>

export const GoogleLocationSchema = Type.Object(
  {
    location: Type.Optional(LocationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of this GoogleLocation, in the format `googleLocations/{googleLocationId}`.',
      }),
    ),
    requestAdminRightsUrl: Type.Optional(
      Type.String({
        description:
          'A URL that will redirect the user to the request admin rights UI. This field is only present if the location has already been claimed by any user, including the current user.',
      }),
    ),
  },
  {
    ref: 'GoogleLocation',
    description:
      'Represents a Location that is present on Google. This can be a location that has been claimed by the user, someone else, or could be unclaimed.',
  },
)

export type GoogleLocation = Static<typeof GoogleLocationSchema>

export const GoogleUpdatedLocationSchema = Type.Object(
  {
    diffMask: Type.Optional(Type.String({ description: 'The fields that Google updated.' })),
    location: Type.Optional(LocationSchema),
  },
  {
    ref: 'GoogleUpdatedLocation',
    description: 'Represents a location that was modified by Google.',
  },
)

export type GoogleUpdatedLocation = Static<typeof GoogleUpdatedLocationSchema>

export const InsuranceNetworkSchema = Type.Object(
  {
    networkId: Type.Optional(
      Type.String({
        description: 'Required. The id of this insurance network generated by Google.',
      }),
    ),
    networkNames: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. A map of network display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      }),
    ),
    payerNames: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. A map of payer display names in requested languages where the language is the key and localized display name is the value. The display name in English is set by default.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_STATE_UNSPECIFIED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('PENDING_ADD'),
          Type.Literal('PENDING_DELETE'),
          Type.Literal('NOT_ACCEPTED'),
        ],
        { description: 'Output only. The state of this insurance network.', readOnly: true },
      ),
    ),
  },
  { ref: 'InsuranceNetwork', description: 'A single insurance network. Next id: 5' },
)

export type InsuranceNetwork = Static<typeof InsuranceNetworkSchema>

export const HealthProviderAttributesSchema = Type.Object(
  {
    insuranceNetworks: Type.Optional(
      Type.Array(InsuranceNetworkSchema, {
        description: 'Optional. A list of insurance networks accpected by this location.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/healthProviderAttributes`',
      }),
    ),
  },
  {
    ref: 'HealthProviderAttributes',
    description: 'The Health provider attributes linked with this location.',
  },
)

export type HealthProviderAttributes = Static<typeof HealthProviderAttributesSchema>

export const TargetLocationSchema = Type.Object(
  {
    locationAddress: Type.Optional(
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
    name: Type.Optional(Type.String({ description: 'The resource name for the invitation.' })),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMIN_ROLE_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('CO_OWNER'),
          Type.Literal('MANAGER'),
          Type.Literal('COMMUNITY_MANAGER'),
        ],
        { description: 'The invited role on the account.' },
      ),
    ),
    targetAccount: Type.Optional(AccountSchema),
    targetLocation: Type.Optional(TargetLocationSchema),
  },
  { ref: 'Invitation', description: 'Output only. Represents a pending invitation.' },
)

export type Invitation = Static<typeof InvitationSchema>

export const ListAccountAdminsResponseSchema = Type.Object(
  {
    admins: Type.Optional(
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

export const ListAnswersResponseSchema = Type.Object(
  {
    answers: Type.Optional(Type.Array(AnswerSchema, { description: 'The requested answers.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total number of answers posted for this question across all pages.',
      }),
    ),
  },
  {
    ref: 'ListAnswersResponse',
    description: 'Response message for QuestionsAndAnswers.ListAnswers',
  },
)

export type ListAnswersResponse = Static<typeof ListAnswersResponseSchema>

export const ListAttributeMetadataResponseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(AttributeMetadataSchema, {
        description: 'A collection of attribute metadata for the available attributes.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of attributes exceeded the requested page size, this field will be populated with a token to fetch the next page of attributes on a subsequent call to `attributes.list`. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
  },
  {
    ref: 'ListAttributeMetadataResponse',
    description: 'Response message for Locations.ListAttributeMetadata.',
  },
)

export type ListAttributeMetadataResponse = Static<typeof ListAttributeMetadataResponseSchema>

export const ListBusinessCategoriesResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(CategorySchema, {
        description:
          "The categories. Categories are BASIC view. They don't contain any ServiceType information.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of categories exceeded the requested page size, this field will be populated with a token to fetch the next page of categories on a subsequent call to `ListBusinessCategories`.',
      }),
    ),
    totalCategoryCount: Type.Optional(
      Type.Integer({ description: 'The total number of categories for the request parameters.' }),
    ),
  },
  { ref: 'ListBusinessCategoriesResponse' },
)

export type ListBusinessCategoriesResponse = Static<typeof ListBusinessCategoriesResponseSchema>

export const MediaItemDataRefSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'The unique ID for this media item\'s binary data. Used to upload the photo data with [UpdateMedia] and when creating a new media item from those bytes with CreateMediaItem. Example of uploading bytes: `curl -X POST -T{path_to_file} "http://mybusiness.googleapis.com/upload/v1/media/{resource_name}?upload_type=media"` For CreateMediaItem calls, set this as the `MediaItem` `data_ref`.',
      }),
    ),
  },
  {
    ref: 'MediaItemDataRef',
    description:
      'Reference to the photo binary data of a `MediaItem` uploaded through the Google My Business API. Create a data ref using StartUploadMediaItemData, and use this ref when uploading bytes to [UpdateMedia] and subsequently calling CreateMediaItem.',
  },
)

export type MediaItemDataRef = Static<typeof MediaItemDataRefSchema>

export const MediaInsightsSchema = Type.Object(
  {
    viewCount: Type.Optional(
      Type.String({
        description: 'Output only. The number of times the media item has been viewed.',
      }),
    ),
  },
  { ref: 'MediaInsights', description: 'Insights and statistics for the media item.' },
)

export type MediaInsights = Static<typeof MediaInsightsSchema>

export const LocationAssociationSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATEGORY_UNSPECIFIED'),
          Type.Literal('COVER'),
          Type.Literal('PROFILE'),
          Type.Literal('LOGO'),
          Type.Literal('EXTERIOR'),
          Type.Literal('INTERIOR'),
          Type.Literal('PRODUCT'),
          Type.Literal('AT_WORK'),
          Type.Literal('FOOD_AND_DRINK'),
          Type.Literal('MENU'),
          Type.Literal('COMMON_AREA'),
          Type.Literal('ROOMS'),
          Type.Literal('TEAMS'),
          Type.Literal('ADDITIONAL'),
        ],
        { description: 'The category that this location photo belongs to.' },
      ),
    ),
    priceListItemId: Type.Optional(
      Type.String({
        description: 'The ID of a price list item that this location photo is associated with.',
      }),
    ),
  },
  {
    ref: 'LocationAssociation',
    description: 'How the media item is associated with its location.',
  },
)

export type LocationAssociation = Static<typeof LocationAssociationSchema>

export const MediaItemSchema = Type.Object(
  {
    attribution: Type.Optional(AttributionSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation time of this media item.' }),
    ),
    dataRef: Type.Optional(MediaItemDataRefSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
      }),
    ),
    dimensions: Type.Optional(DimensionsSchema),
    googleUrl: Type.Optional(
      Type.String({
        description:
          'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
      }),
    ),
    insights: Type.Optional(MediaInsightsSchema),
    locationAssociation: Type.Optional(LocationAssociationSchema),
    mediaFormat: Type.Optional(
      Type.Union(
        [Type.Literal('MEDIA_FORMAT_UNSPECIFIED'), Type.Literal('PHOTO'), Type.Literal('VIDEO')],
        {
          description:
            'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
      }),
    ),
    sourceUrl: Type.Optional(
      Type.String({
        description:
          'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
      }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({
        description:
          'Output only. Where provided, the URL of a thumbnail image for this media item.',
      }),
    ),
  },
  { ref: 'MediaItem', description: 'A single media item.' },
)

export type MediaItem = Static<typeof MediaItemSchema>

export const ListCustomerMediaItemsResponseSchema = Type.Object(
  {
    mediaItems: Type.Optional(
      Type.Array(MediaItemSchema, { description: 'The returned list of media items.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListCustomerMediaItems.',
      }),
    ),
    totalMediaItemCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of media items for this location, irrespective of pagination. This number is approximate, particularly when there are multiple pages of results.',
      }),
    ),
  },
  {
    ref: 'ListCustomerMediaItemsResponse',
    description: 'Response message for Media.ListCustomerMediaItems.',
  },
)

export type ListCustomerMediaItemsResponse = Static<typeof ListCustomerMediaItemsResponseSchema>

export const ListInsuranceNetworksResponseSchema = Type.Object(
  {
    networks: Type.Optional(
      Type.Array(InsuranceNetworkSchema, {
        description: 'A list of insurance networks that are supported by Google.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more insurance networks than the requested page size, then this field is populated with a token to fetch the next page of insurance networks on a subsequent call to ListInsuranceNetworks.',
      }),
    ),
  },
  {
    ref: 'ListInsuranceNetworksResponse',
    description: 'Response message for InsuranceNetworkService.ListInsuranceNetworks',
  },
)

export type ListInsuranceNetworksResponse = Static<typeof ListInsuranceNetworksResponseSchema>

export const ListInvitationsResponseSchema = Type.Object(
  {
    invitations: Type.Optional(
      Type.Array(InvitationSchema, {
        description:
          'A collection of location invitations that are pending for the account. The number of invitations listed here cannot exceed 1000.',
      }),
    ),
  },
  {
    ref: 'ListInvitationsResponse',
    description: 'Response message for AccessControl.ListInvitations.',
  },
)

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const TimeIntervalSchema = Type.Object(
  {
    endDate: Type.Optional(DateSchema),
    endTime: Type.Optional(TimeOfDaySchema),
    startDate: Type.Optional(DateSchema),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'TimeInterval',
    description: 'An interval of time, inclusive. It must contain all fields to be valid.',
  },
)

export type TimeInterval = Static<typeof TimeIntervalSchema>

export const LocalPostEventSchema = Type.Object(
  {
    schedule: Type.Optional(TimeIntervalSchema),
    title: Type.Optional(Type.String({ description: 'Name of the event.' })),
  },
  {
    ref: 'LocalPostEvent',
    description: 'All the information pertaining to an event featured in a local post.',
  },
)

export type LocalPostEvent = Static<typeof LocalPostEventSchema>

export const LocalPostOfferSchema = Type.Object(
  {
    couponCode: Type.Optional(
      Type.String({ description: 'Optional. Offer code that is usable in store or online.' }),
    ),
    redeemOnlineUrl: Type.Optional(
      Type.String({ description: 'Optional. Online link to redeem offer.' }),
    ),
    termsConditions: Type.Optional(
      Type.String({ description: 'Optional. Offer terms and conditions.' }),
    ),
  },
  { ref: 'LocalPostOffer', description: 'Specific fields for offer posts.' },
)

export type LocalPostOffer = Static<typeof LocalPostOfferSchema>

export const LocalPostSchema = Type.Object(
  {
    alertType: Type.Optional(
      Type.Union([Type.Literal('ALERT_TYPE_UNSPECIFIED'), Type.Literal('COVID_19')], {
        description:
          'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
      }),
    ),
    callToAction: Type.Optional(CallToActionSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Time of the creation of the post.' }),
    ),
    event: Type.Optional(LocalPostEventSchema),
    languageCode: Type.Optional(Type.String({ description: 'The language of the local post.' })),
    media: Type.Optional(
      Type.Array(MediaItemSchema, {
        description:
          'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
      }),
    ),
    offer: Type.Optional(LocalPostOfferSchema),
    searchUrl: Type.Optional(
      Type.String({
        description:
          'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCAL_POST_STATE_UNSPECIFIED'),
          Type.Literal('REJECTED'),
          Type.Literal('LIVE'),
          Type.Literal('PROCESSING'),
        ],
        {
          description:
            'Output only. The state of the post, indicating what part of its lifecycle it is in.',
        },
      ),
    ),
    summary: Type.Optional(Type.String({ description: 'Description/body of the local post.' })),
    topicType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCAL_POST_TOPIC_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('EVENT'),
          Type.Literal('OFFER'),
          Type.Literal('ALERT'),
        ],
        { description: 'Required. The topic type of the post: standard, event, offer, or alert.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time of the last modification of the post made by the user.',
      }),
    ),
  },
  {
    ref: 'LocalPost',
    description:
      'Represents a [local post](https://support.google.com/business/answer/7662907) for a location.',
  },
)

export type LocalPost = Static<typeof LocalPostSchema>

export const ListLocalPostsResponseSchema = Type.Object(
  {
    localPosts: Type.Optional(
      Type.Array(LocalPostSchema, { description: 'The returned list of local posts.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more local posts than the requested page size, then this field is populated with a token to fetch the next page of local posts on a subsequent call to `ListLocalPosts`.',
      }),
    ),
  },
  { ref: 'ListLocalPostsResponse', description: 'Response message for ListLocalPosts' },
)

export type ListLocalPostsResponse = Static<typeof ListLocalPostsResponseSchema>

export const ListLocationAdminsResponseSchema = Type.Object(
  {
    admins: Type.Optional(
      Type.Array(AdminSchema, { description: 'A collection of Admin instances.' }),
    ),
  },
  {
    ref: 'ListLocationAdminsResponse',
    description: 'Response message for AccessControl.ListLocationAdmins.',
  },
)

export type ListLocationAdminsResponse = Static<typeof ListLocationAdminsResponseSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(Type.Array(LocationSchema, { description: 'The locations.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of locations exceeded the requested page size, this field is populated with a token to fetch the next page of locations on a subsequent call to `ListLocations`. If there are no more locations, this field is not present in the response.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The approximate number of Locations in the list irrespective of pagination.',
      }),
    ),
  },
  { ref: 'ListLocationsResponse', description: 'Response message for Locations.ListLocations.' },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const ListMediaItemsResponseSchema = Type.Object(
  {
    mediaItems: Type.Optional(
      Type.Array(MediaItemSchema, { description: 'The returned list of media items.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there are more media items than the requested page size, then this field is populated with a token to fetch the next page of media items on a subsequent call to ListMediaItems.',
      }),
    ),
    totalMediaItemCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of media items for this location, irrespective of pagination.',
      }),
    ),
  },
  { ref: 'ListMediaItemsResponse', description: 'Response message for Media.ListMediaItems.' },
)

export type ListMediaItemsResponse = Static<typeof ListMediaItemsResponseSchema>

export const QuestionSchema = Type.Object(
  {
    author: Type.Optional(AuthorSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The timestamp for when the question was written.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      }),
    ),
    topAnswers: Type.Optional(
      Type.Array(AnswerSchema, {
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
      }),
    ),
    totalAnswerCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The total number of answers posted for this question.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the question was last modified.',
      }),
    ),
    upvoteCount: Type.Optional(
      Type.Integer({ description: 'Output only. The number of upvotes for the question.' }),
    ),
  },
  { ref: 'Question', description: 'Represents a single question and some of its answers.' },
)

export type Question = Static<typeof QuestionSchema>

export const ListQuestionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      }),
    ),
    questions: Type.Optional(
      Type.Array(QuestionSchema, { description: 'The requested questions,' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total number of questions posted for this location across all pages.',
      }),
    ),
  },
  {
    ref: 'ListQuestionsResponse',
    description: 'Response message for QuestionsAndAnswers.ListQuestions',
  },
)

export type ListQuestionsResponse = Static<typeof ListQuestionsResponseSchema>

export const ListRecommendedGoogleLocationsResponseSchema = Type.Object(
  {
    googleLocations: Type.Optional(
      Type.Array(GoogleLocationSchema, {
        description:
          'The locations recommended to a Business Profile account. Each of these represents a GoogleLocation that is present on Maps. The locations are sorted in decreasing order of relevance to the Business Profile account.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'During pagination, if there are more locations available to be fetched in the next page, this field is populated with a token to fetch the next page of locations in a subsequent call. If there are no more locations to be fetched, this field is not present in the response.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description:
          'The total number of recommended locations for this Business Profile account, irrespective of pagination.',
      }),
    ),
  },
  {
    ref: 'ListRecommendedGoogleLocationsResponse',
    description:
      'Response message for GoogleLocations.ListRecommendedGoogleLocations. It also contains some locations that have been claimed by other Business Profile users since the last time they were recommended to this Business Profile account.',
  },
)

export type ListRecommendedGoogleLocationsResponse = Static<
  typeof ListRecommendedGoogleLocationsResponseSchema
>

export const ListReviewsResponseSchema = Type.Object(
  {
    averageRating: Type.Optional(
      Type.Number({
        description:
          'The average star rating of all reviews for this location on a scale of 1 to 5, where 5 is the highest rating.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of reviews exceeded the requested page size, this field is populated with a token to fetch the next page of reviews on a subsequent call to ListReviews. If there are no more reviews, this field is not present in the response.',
      }),
    ),
    reviews: Type.Optional(Type.Array(ReviewSchema, { description: 'The reviews.' })),
    totalReviewCount: Type.Optional(
      Type.Integer({ description: 'The total number of reviews for this location.' }),
    ),
  },
  { ref: 'ListReviewsResponse', description: 'Response message for Reviews.ListReviews.' },
)

export type ListReviewsResponse = Static<typeof ListReviewsResponseSchema>

export const ListVerificationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of verifications exceeded the requested page size, this field will be populated with a token to fetch the next page of verification on a subsequent call. If there are no more attributes, this field will not be present in the response.',
      }),
    ),
    verifications: Type.Optional(
      Type.Array(VerificationSchema, { description: 'List of the verifications.' }),
    ),
  },
  {
    ref: 'ListVerificationsResponse',
    description: 'Response message for Verifications.ListVerifications.',
  },
)

export type ListVerificationsResponse = Static<typeof ListVerificationsResponseSchema>

export const MetricValueSchema = Type.Object(
  {
    dimensionalValues: Type.Optional(
      Type.Array(DimensionalMetricValueSchema, {
        description: 'Dimensional values for this metric.',
      }),
    ),
    metric: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('ALL'),
          Type.Literal('QUERIES_DIRECT'),
          Type.Literal('QUERIES_INDIRECT'),
          Type.Literal('QUERIES_CHAIN'),
          Type.Literal('VIEWS_MAPS'),
          Type.Literal('VIEWS_SEARCH'),
          Type.Literal('ACTIONS_WEBSITE'),
          Type.Literal('ACTIONS_PHONE'),
          Type.Literal('ACTIONS_DRIVING_DIRECTIONS'),
          Type.Literal('PHOTOS_VIEWS_MERCHANT'),
          Type.Literal('PHOTOS_VIEWS_CUSTOMERS'),
          Type.Literal('PHOTOS_COUNT_MERCHANT'),
          Type.Literal('PHOTOS_COUNT_CUSTOMERS'),
          Type.Literal('LOCAL_POST_VIEWS_SEARCH'),
          Type.Literal('LOCAL_POST_ACTIONS_CALL_TO_ACTION'),
        ],
        { description: 'The metric for which the value applies.' },
      ),
    ),
    totalValue: Type.Optional(DimensionalMetricValueSchema),
  },
  { ref: 'MetricValue', description: 'A value for a single Metric from a starting time.' },
)

export type MetricValue = Static<typeof MetricValueSchema>

export const LocalPostMetricsSchema = Type.Object(
  {
    localPostName: Type.Optional(Type.String()),
    metricValues: Type.Optional(
      Type.Array(MetricValueSchema, { description: 'A list of values for the requested metrics.' }),
    ),
  },
  { ref: 'LocalPostMetrics', description: 'All the metrics requested for a Local Post.' },
)

export type LocalPostMetrics = Static<typeof LocalPostMetricsSchema>

export const RegionCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'Number of driving-direction requests from this region.' }),
    ),
    label: Type.Optional(Type.String({ description: 'Human-readable label for the region.' })),
    latlng: Type.Optional(LatLngSchema),
  },
  { ref: 'RegionCount', description: 'A region with its associated request count.' },
)

export type RegionCount = Static<typeof RegionCountSchema>

export const TopDirectionSourcesSchema = Type.Object(
  {
    dayCount: Type.Optional(
      Type.Integer({ description: 'The number of days data is aggregated over.' }),
    ),
    regionCounts: Type.Optional(
      Type.Array(RegionCountSchema, {
        description: 'Regions sorted in descending order by count.',
      }),
    ),
  },
  {
    ref: 'TopDirectionSources',
    description: 'Top regions where driving-direction requests originated from.',
  },
)

export type TopDirectionSources = Static<typeof TopDirectionSourcesSchema>

export const LocationDrivingDirectionMetricsSchema = Type.Object(
  {
    locationName: Type.Optional(
      Type.String({ description: 'The location resource name this metric value belongs to.' }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description: "Time zone (IANA timezone IDs, for example, 'Europe/London') of the location.",
      }),
    ),
    topDirectionSources: Type.Optional(
      Type.Array(TopDirectionSourcesSchema, {
        description:
          'Driving-direction requests by source region. By convention, these are sorted by count with at most 10 results.',
      }),
    ),
  },
  {
    ref: 'LocationDrivingDirectionMetrics',
    description:
      'A location indexed with the regions that people usually come from. This is captured by counting how many driving-direction requests to this location are from each region.',
  },
)

export type LocationDrivingDirectionMetrics = Static<typeof LocationDrivingDirectionMetricsSchema>

export const LocationMetricsSchema = Type.Object(
  {
    locationName: Type.Optional(
      Type.String({ description: 'The location resource name these values belong to.' }),
    ),
    metricValues: Type.Optional(
      Type.Array(MetricValueSchema, { description: 'A list of values for the requested metrics.' }),
    ),
    timeZone: Type.Optional(Type.String({ description: 'IANA timezone for the location.' })),
  },
  {
    ref: 'LocationMetrics',
    description:
      'A series of Metrics and BreakdownMetrics associated with a Location over some time range.',
  },
)

export type LocationMetrics = Static<typeof LocationMetricsSchema>

export const NotificationsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. The notifications resource name.' }),
    ),
    notificationTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NOTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_UPDATE'),
          Type.Literal('NEW_REVIEW'),
          Type.Literal('UPDATED_REVIEW'),
          Type.Literal('NEW_CUSTOMER_MEDIA'),
          Type.Literal('NEW_QUESTION'),
          Type.Literal('UPDATED_QUESTION'),
          Type.Literal('NEW_ANSWER'),
          Type.Literal('UPDATED_ANSWER'),
          Type.Literal('UPDATED_LOCATION_STATE'),
        ]),
        {
          description:
            'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
        },
      ),
    ),
    topicName: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
      }),
    ),
  },
  {
    ref: 'Notifications',
    description:
      'A Google Cloud Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification settings resource per-account.',
  },
)

export type Notifications = Static<typeof NotificationsSchema>

export const PhoneInputSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
      }),
    ),
  },
  { ref: 'PhoneInput', description: 'Input for PHONE_CALL/SMS verification.' },
)

export type PhoneInput = Static<typeof PhoneInputSchema>

export const ReportGoogleLocationRequestSchema = Type.Object(
  {
    locationGroupName: Type.Optional(
      Type.String({
        description:
          'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
      }),
    ),
    reportReasonBadLocation: Type.Optional(
      Type.Union(
        [
          Type.Literal('BAD_LOCATION_REASON_UNSPECIFIED'),
          Type.Literal('NOT_A_LOCATION'),
          Type.Literal('PERMANENTLY_CLOSED'),
          Type.Literal('DOES_NOT_EXIST'),
          Type.Literal('SPAM'),
          Type.Literal('NOT_A_BUSINESS'),
          Type.Literal('MOVED'),
          Type.Literal('DUPLICATE'),
        ],
        {
          description:
            'The reason for which the user is reporting this location when the issue is with the location itself.',
        },
      ),
    ),
    reportReasonBadRecommendation: Type.Optional(
      Type.Union(
        [
          Type.Literal('BAD_RECOMMENDATION_REASON_UNSPECIFIED'),
          Type.Literal('NOT_A_STORE_FRONT'),
          Type.Literal('NOT_PART_OF_SUGGESTED_CHAIN'),
          Type.Literal('IRRELEVANT'),
        ],
        {
          description:
            'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
        },
      ),
    ),
    reportReasonElaboration: Type.Optional(
      Type.String({
        description:
          'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
      }),
    ),
    reportReasonLanguageCode: Type.Optional(
      Type.String({
        description: 'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
      }),
    ),
  },
  {
    ref: 'ReportGoogleLocationRequest',
    description: 'Request message for reporting a GoogleLocation.',
  },
)

export type ReportGoogleLocationRequest = Static<typeof ReportGoogleLocationRequestSchema>

export const ReportLocalPostInsightsRequestSchema = Type.Object(
  {
    basicRequest: Type.Optional(BasicMetricsRequestSchema),
    localPostNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
      }),
    ),
  },
  {
    ref: 'ReportLocalPostInsightsRequest',
    description: 'Request message for Insights.ReportLocalPostInsights',
  },
)

export type ReportLocalPostInsightsRequest = Static<typeof ReportLocalPostInsightsRequestSchema>

export const ReportLocalPostInsightsResponseSchema = Type.Object(
  {
    localPostMetrics: Type.Optional(
      Type.Array(LocalPostMetricsSchema, {
        description: 'One entry per requested post corresponding to this location.',
      }),
    ),
    name: Type.Optional(Type.String()),
    timeZone: Type.Optional(
      Type.String({
        description: "Time zone (IANA timezone IDs, eg, 'Europe/London') of the location.",
      }),
    ),
  },
  {
    ref: 'ReportLocalPostInsightsResponse',
    description: 'Response message for Insights.ReportLocalPostInsights',
  },
)

export type ReportLocalPostInsightsResponse = Static<typeof ReportLocalPostInsightsResponseSchema>

export const ReportLocationInsightsRequestSchema = Type.Object(
  {
    basicRequest: Type.Optional(BasicMetricsRequestSchema),
    drivingDirectionsRequest: Type.Optional(DrivingDirectionMetricsRequestSchema),
    locationNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of locations to fetch insights for, specified by their names.',
      }),
    ),
  },
  {
    ref: 'ReportLocationInsightsRequest',
    description: 'Request message for Insights.ReportLocationInsights.',
  },
)

export type ReportLocationInsightsRequest = Static<typeof ReportLocationInsightsRequestSchema>

export const ReportLocationInsightsResponseSchema = Type.Object(
  {
    locationDrivingDirectionMetrics: Type.Optional(
      Type.Array(LocationDrivingDirectionMetricsSchema, {
        description: 'A collection of values for driving direction-related metrics.',
      }),
    ),
    locationMetrics: Type.Optional(
      Type.Array(LocationMetricsSchema, {
        description: 'A collection of metric values by location.',
      }),
    ),
  },
  {
    ref: 'ReportLocationInsightsResponse',
    description: 'Response message for `Insights.ReportLocationInsights`.',
  },
)

export type ReportLocationInsightsResponse = Static<typeof ReportLocationInsightsResponseSchema>

export const SearchChainsResponseSchema = Type.Object(
  {
    chains: Type.Optional(
      Type.Array(ChainSchema, {
        description:
          'Chains that match the queried chain_display_name in SearchChainsRequest. If there are no matches, this field will be empty. Results are listed in order of relevance.',
      }),
    ),
  },
  { ref: 'SearchChainsResponse', description: 'Response message for Locations.SearchChains.' },
)

export type SearchChainsResponse = Static<typeof SearchChainsResponseSchema>

export const SearchGoogleLocationsRequestSchema = Type.Object(
  {
    location: Type.Optional(LocationSchema),
    query: Type.Optional(
      Type.String({
        description:
          'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      }),
    ),
    resultCount: Type.Optional(
      Type.Integer({
        description:
          'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      }),
    ),
  },
  {
    ref: 'SearchGoogleLocationsRequest',
    description: 'Request message for GoogleLocations.SearchGoogleLocations.',
  },
)

export type SearchGoogleLocationsRequest = Static<typeof SearchGoogleLocationsRequestSchema>

export const SearchGoogleLocationsResponseSchema = Type.Object(
  {
    googleLocations: Type.Optional(
      Type.Array(GoogleLocationSchema, {
        description:
          'A collection of GoogleLocations that are potential matches to the specified request, listed in order from most to least accuracy.',
      }),
    ),
  },
  {
    ref: 'SearchGoogleLocationsResponse',
    description: 'Response message for GoogleLocations.SearchGoogleLocations.',
  },
)

export type SearchGoogleLocationsResponse = Static<typeof SearchGoogleLocationsResponseSchema>

export const StructuredServiceItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of structured service item. The character limit is 300.',
      }),
    ),
    serviceTypeId: Type.Optional(
      Type.String({
        description:
          'Required. The `service_type_id` field is a Google provided unique ID that can be found in `ServiceTypeMetadata`. This information is provided by BatchGetBusinessCategories rpc service.',
      }),
    ),
  },
  {
    ref: 'StructuredServiceItem',
    description:
      'Represents a structured service offered by the merchant. For eg: toilet_installation.',
  },
)

export type StructuredServiceItem = Static<typeof StructuredServiceItemSchema>

export const ServiceItemSchema = Type.Object(
  {
    freeFormServiceItem: Type.Optional(FreeFormServiceItemSchema),
    isOffered: Type.Optional(
      Type.Boolean({
        description:
          'Optional. This field decides whether or not the input service is offered by the merchant.',
      }),
    ),
    price: Type.Optional(MoneySchema),
    structuredServiceItem: Type.Optional(StructuredServiceItemSchema),
  },
  {
    ref: 'ServiceItem',
    description:
      'A message that describes a single service item. It is used to describe the type of service that the merchant provides. For example, haircut can be a service.',
  },
)

export type ServiceItem = Static<typeof ServiceItemSchema>

export const ServiceListSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}/serviceList`',
      }),
    ),
    serviceItems: Type.Optional(
      Type.Array(ServiceItemSchema, {
        description:
          'Service items that are contained within this service list. Duplicated service items will be removed automatically.',
      }),
    ),
  },
  { ref: 'ServiceList', description: 'A service list containing one or more service items.' },
)

export type ServiceList = Static<typeof ServiceListSchema>

export const StartUploadMediaItemDataRequestSchema = Type.Object(
  {},
  {
    ref: 'StartUploadMediaItemDataRequest',
    description: 'Request message for Media.StartUploadMediaItemData.',
  },
)

export type StartUploadMediaItemDataRequest = Static<typeof StartUploadMediaItemDataRequestSchema>

export const TransferLocationRequestSchema = Type.Object(
  {
    toAccount: Type.Optional(
      Type.String({
        description:
          'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
      }),
    ),
  },
  {
    ref: 'TransferLocationRequest',
    description: 'Request message for Locations.TransferLocation.',
  },
)

export type TransferLocationRequest = Static<typeof TransferLocationRequestSchema>

export const UpsertAnswerRequestSchema = Type.Object(
  { answer: Type.Optional(AnswerSchema) },
  {
    ref: 'UpsertAnswerRequest',
    description: 'Request message for QuestionsAndAnswers.UpsertAnswer',
  },
)

export type UpsertAnswerRequest = Static<typeof UpsertAnswerRequestSchema>

export const VerifyLocationRequestSchema = Type.Object(
  {
    addressInput: Type.Optional(AddressInputSchema),
    context: Type.Optional(ServiceBusinessContextSchema),
    emailInput: Type.Optional(EmailInputSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP 47 language code representing the language that is to be used for the verification process.',
      }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('ADDRESS'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('SMS'),
          Type.Literal('AUTO'),
        ],
        { description: 'Verification method.' },
      ),
    ),
    phoneInput: Type.Optional(PhoneInputSchema),
  },
  {
    ref: 'VerifyLocationRequest',
    description: 'Request message for Verifications.VerifyLocation.',
  },
)

export type VerifyLocationRequest = Static<typeof VerifyLocationRequestSchema>

export const VerifyLocationResponseSchema = Type.Object(
  { verification: Type.Optional(VerificationSchema) },
  {
    ref: 'VerifyLocationResponse',
    description: 'Response message for Verifications.VerifyLocation.',
  },
)

export type VerifyLocationResponse = Static<typeof VerifyLocationResponseSchema>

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
