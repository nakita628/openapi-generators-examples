import { t } from 'elysia'

export const _400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
          description: t.Optional(t.Literal('The value of a field is invalid.')),
        },
        { title: 'INVALID_PARAMETER_VALUE' },
      ),
    ),
  ),
})

export const _401Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_ACCOUNT_STATUS')),
          description: t.Optional(t.Literal('Account validations failed for the user.')),
        },
        { title: 'INVALID_ACCOUNT_STATUS' },
      ),
    ),
  ),
})

export const _403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('PERMISSION_DENIED')),
          description: t.Optional(
            t.Literal(
              'You do not have permission to access or perform operations on this resource.',
            ),
          ),
        },
        { title: 'PERMISSION_DENIED' },
      ),
    ),
  ),
})

export const _404Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_RESOURCE_ID')),
          description: t.Optional(
            t.Literal(
              'Specified resource ID does not exist. Please check the resource ID and try again.',
            ),
          ),
        },
        { title: 'INVALID_RESOURCE_ID' },
      ),
    ),
  ),
})

export const _422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('DUPLICATE_RESOURCE_IDENTIFIER')),
            description: t.Optional(t.Literal('Identifier must be unique.')),
          },
          { title: 'DUPLICATE_RESOURCE_IDENTIFIER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('COUNTRY_NOT_SUPPORTED')),
            description: t.Optional(t.Literal('This merchant country is not currently supported.')),
          },
          { title: 'COUNTRY_NOT_SUPPORTED' },
        ),
      ]),
    ),
  ),
})

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'INTERNAL_SERVER_ERROR',
      message: 'An internal server error occurred.',
      debug_id: '90957fca61718',
      links: [
        {
          href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
          rel: 'information_link',
        },
      ],
    },
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorDefaultSchema = t.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { description: 'The default error response.' },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
  readOnly: true,
})

export const PatchSchema = t.Object(
  {
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'The operation.',
      default: undefined,
    }),
    path: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([
          t.Number({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Integer({
            maximum: 9007199254740991,
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.String({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Boolean({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Array(t.Unknown(), {
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Object(
            {},
            {
              title: 'Patch Value',
              description:
                'The value to apply. The <code>remove</code> operation does not require a value.',
            },
          ),
        ]),
        t.Null(),
      ]),
    ),
    from: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { title: 'Patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export const PatchRequestSchema = t.Array(PatchSchema, {
  title: 'Patch Request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export const ProductCategorySchema = t.UnionEnum(
  [
    'AC_REFRIGERATION_REPAIR',
    'ACADEMIC_SOFTWARE',
    'ACCESSORIES',
    'ACCOUNTING',
    'ADULT',
    'ADVERTISING',
    'AFFILIATED_AUTO_RENTAL',
    'AGENCIES',
    'AGGREGATORS',
    'AGRICULTURAL_COOPERATIVE_FOR_MAIL_ORDER',
    'AIR_CARRIERS_AIRLINES',
    'AIRLINES',
    'AIRPORTS_FLYING_FIELDS',
    'ALCOHOLIC_BEVERAGES',
    'AMUSEMENT_PARKS_CARNIVALS',
    'ANIMATION',
    'ANTIQUES',
    'APPLIANCES',
    'AQUARIAMS_SEAQUARIUMS_DOLPHINARIUMS',
    'ARCHITECTURAL_ENGINEERING_AND_SURVEYING_SERVICES',
    'ART_AND_CRAFT_SUPPLIES',
    'ART_DEALERS_AND_GALLERIES',
    'ARTIFACTS_GRAVE_RELATED_AND_NATIVE_AMERICAN_CRAFTS',
    'ARTS_AND_CRAFTS',
    'ARTS_CRAFTS_AND_COLLECTIBLES',
    'AUDIO_BOOKS',
    'AUTO_ASSOCIATIONS_CLUBS',
    'AUTO_DEALER_USED_ONLY',
    'AUTO_RENTALS',
    'AUTO_SERVICE',
    'AUTOMATED_FUEL_DISPENSERS',
    'AUTOMOBILE_ASSOCIATIONS',
    'AUTOMOTIVE',
    'AUTOMOTIVE_REPAIR_SHOPS_NON_DEALER',
    'AUTOMOTIVE_TOP_AND_BODY_SHOPS',
    'AVIATION',
    'BABIES_CLOTHING_AND_SUPPLIES',
    'BABY',
    'BANDS_ORCHESTRAS_ENTERTAINERS',
    'BARBIES',
    'BATH_AND_BODY',
    'BATTERIES',
    'BEAN_BABIES',
    'BEAUTY',
    'BEAUTY_AND_FRAGRANCES',
    'BED_AND_BATH',
    'BICYCLE_SHOPS_SALES_AND_SERVICE',
    'BICYCLES_AND_ACCESSORIES',
    'BILLIARD_POOL_ESTABLISHMENTS',
    'BOAT_DEALERS',
    'BOAT_RENTALS_AND_LEASING',
    'BOATING_SAILING_AND_ACCESSORIES',
    'BOOKS',
    'BOOKS_AND_MAGAZINES',
    'BOOKS_MANUSCRIPTS',
    'BOOKS_PERIODICALS_AND_NEWSPAPERS',
    'BOWLING_ALLEYS',
    'BULLETIN_BOARD',
    'BUS_LINE',
    'BUS_LINES_CHARTERS_TOUR_BUSES',
    'BUSINESS',
    'BUSINESS_AND_SECRETARIAL_SCHOOLS',
    'BUYING_AND_SHOPPING_SERVICES_AND_CLUBS',
    'CABLE_SATELLITE_AND_OTHER_PAY_TELEVISION_AND_RADIO_SERVICES',
    'CABLE_SATELLITE_AND_OTHER_PAY_TV_AND_RADIO',
    'CAMERA_AND_PHOTOGRAPHIC_SUPPLIES',
    'CAMERAS',
    'CAMERAS_AND_PHOTOGRAPHY',
    'CAMPER_RECREATIONAL_AND_UTILITY_TRAILER_DEALERS',
    'CAMPING_AND_OUTDOORS',
    'CAMPING_AND_SURVIVAL',
    'CAR_AND_TRUCK_DEALERS',
    'CAR_AND_TRUCK_DEALERS_USED_ONLY',
    'CAR_AUDIO_AND_ELECTRONICS',
    'CAR_RENTAL_AGENCY',
    'CATALOG_MERCHANT',
    'CATALOG_RETAIL_MERCHANT',
    'CATERING_SERVICES',
    'CHARITY',
    'CHECK_CASHIER',
    'CHILD_CARE_SERVICES',
    'CHILDREN_BOOKS',
    'CHIROPODISTS_PODIATRISTS',
    'CHIROPRACTORS',
    'CIGAR_STORES_AND_STANDS',
    'CIVIC_SOCIAL_FRATERNAL_ASSOCIATIONS',
    'CIVIL_SOCIAL_FRAT_ASSOCIATIONS',
    'CLOTHING',
    'CLOTHING_ACCESSORIES_AND_SHOES',
    'CLOTHING_RENTAL',
    'COFFEE_AND_TEA',
    'COIN_OPERATED_BANKS_AND_CASINOS',
    'COLLECTIBLES',
    'COLLECTION_AGENCY',
    'COLLEGES_AND_UNIVERSITIES',
    'COMMERCIAL_EQUIPMENT',
    'COMMERCIAL_FOOTWEAR',
    'COMMERCIAL_PHOTOGRAPHY',
    'COMMERCIAL_PHOTOGRAPHY_ART_AND_GRAPHICS',
    'COMMERCIAL_SPORTS_PROFESSIONA',
    'COMMODITIES_AND_FUTURES_EXCHANGE',
    'COMPUTER_AND_DATA_PROCESSING_SERVICES',
    'COMPUTER_HARDWARE_AND_SOFTWARE',
    'COMPUTER_MAINTENANCE_REPAIR_AND_SERVICES_NOT_ELSEWHERE_CLAS',
    'CONSTRUCTION',
    'CONSTRUCTION_MATERIALS_NOT_ELSEWHERE_CLASSIFIED',
    'CONSULTING_SERVICES',
    'CONSUMER_CREDIT_REPORTING_AGENCIES',
    'CONVALESCENT_HOMES',
    'COSMETIC_STORES',
    'COUNSELING_SERVICES_DEBT_MARRIAGE_PERSONAL',
    'COUNTERFEIT_CURRENCY_AND_STAMPS',
    'COUNTERFEIT_ITEMS',
    'COUNTRY_CLUBS',
    'COURIER_SERVICES',
    'COURIER_SERVICES_AIR_AND_GROUND_AND_FREIGHT_FORWARDERS',
    'COURT_COSTS_ALIMNY_CHILD_SUPT',
    'COURT_COSTS_INCLUDING_ALIMONY_AND_CHILD_SUPPORT_COURTS_OF_LAW',
    'CREDIT_CARDS',
    'CREDIT_UNION',
    'CULTURE_AND_RELIGION',
    'DAIRY_PRODUCTS_STORES',
    'DANCE_HALLS_STUDIOS_AND_SCHOOLS',
    'DECORATIVE',
    'DENTAL',
    'DENTISTS_AND_ORTHODONTISTS',
    'DEPARTMENT_STORES',
    'DESKTOP_PCS',
    'DEVICES',
    'DIECAST_TOYS_VEHICLES',
    'DIGITAL_GAMES',
    'DIGITAL_MEDIA_BOOKS_MOVIES_MUSIC',
    'DIRECT_MARKETING',
    'DIRECT_MARKETING_CATALOG_MERCHANT',
    'DIRECT_MARKETING_INBOUND_TELE',
    'DIRECT_MARKETING_OUTBOUND_TELE',
    'DIRECT_MARKETING_SUBSCRIPTION',
    'DISCOUNT_STORES',
    'DOOR_TO_DOOR_SALES',
    'DRAPERY_WINDOW_COVERING_AND_UPHOLSTERY',
    'DRINKING_PLACES',
    'DRUGSTORE',
    'DURABLE_GOODS',
    'ECOMMERCE_DEVELOPMENT',
    'ECOMMERCE_SERVICES',
    'EDUCATIONAL_AND_TEXTBOOKS',
    'ELECTRIC_RAZOR_STORES',
    'ELECTRICAL_AND_SMALL_APPLIANCE_REPAIR',
    'ELECTRICAL_CONTRACTORS',
    'ELECTRICAL_PARTS_AND_EQUIPMENT',
    'ELECTRONIC_CASH',
    'ELEMENTARY_AND_SECONDARY_SCHOOLS',
    'EMPLOYMENT',
    'ENTERTAINERS',
    'ENTERTAINMENT_AND_MEDIA',
    'EQUIP_TOOL_FURNITURE_AND_APPLIANCE_RENTAL_AND_LEASING',
    'ESCROW',
    'EVENT_AND_WEDDING_PLANNING',
    'EXERCISE_AND_FITNESS',
    'EXERCISE_EQUIPMENT',
    'EXTERMINATING_AND_DISINFECTING_SERVICES',
    'FABRICS_AND_SEWING',
    'FAMILY_CLOTHING_STORES',
    'FASHION_JEWELRY',
    'FAST_FOOD_RESTAURANTS',
    'FICTION_AND_NONFICTION',
    'FINANCE_COMPANY',
    'FINANCIAL_AND_INVESTMENT_ADVICE',
    'FINANCIAL_INSTITUTIONS_MERCHANDISE_AND_SERVICES',
    'FIREARM_ACCESSORIES',
    'FIREARMS_WEAPONS_AND_KNIVES',
    'FIREPLACE_AND_FIREPLACE_SCREENS',
    'FIREWORKS',
    'FISHING',
    'FLORISTS',
    'FLOWERS',
    'FOOD_DRINK_AND_NUTRITION',
    'FOOD_PRODUCTS',
    'FOOD_RETAIL_AND_SERVICE',
    'FRAGRANCES_AND_PERFUMES',
    'FREEZER_AND_LOCKER_MEAT_PROVISIONERS',
    'FUEL_DEALERS_FUEL_OIL_WOOD_AND_COAL',
    'FUEL_DEALERS_NON_AUTOMOTIVE',
    'FUNERAL_SERVICES_AND_CREMATORIES',
    'FURNISHING_AND_DECORATING',
    'FURNITURE',
    'FURRIERS_AND_FUR_SHOPS',
    'GADGETS_AND_OTHER_ELECTRONICS',
    'GAMBLING',
    'GAME_SOFTWARE',
    'GAMES',
    'GARDEN_SUPPLIES',
    'GENERAL',
    'GENERAL_CONTRACTORS',
    'GENERAL_GOVERNMENT',
    'GENERAL_SOFTWARE',
    'GENERAL_TELECOM',
    'GIFTS_AND_FLOWERS',
    'GLASS_PAINT_AND_WALLPAPER_STORES',
    'GLASSWARE_CRYSTAL_STORES',
    'GOVERNMENT',
    'GOVERNMENT_IDS_AND_LICENSES',
    'GOVERNMENT_LICENSED_ON_LINE_CASINOS_ON_LINE_GAMBLING',
    'GOVERNMENT_OWNED_LOTTERIES',
    'GOVERNMENT_SERVICES',
    'GRAPHIC_AND_COMMERCIAL_DESIGN',
    'GREETING_CARDS',
    'GROCERY_STORES_AND_SUPERMARKETS',
    'HARDWARE_AND_TOOLS',
    'HARDWARE_EQUIPMENT_AND_SUPPLIES',
    'HAZARDOUS_RESTRICTED_AND_PERISHABLE_ITEMS',
    'HEALTH_AND_BEAUTY_SPAS',
    'HEALTH_AND_NUTRITION',
    'HEALTH_AND_PERSONAL_CARE',
    'HEARING_AIDS_SALES_AND_SUPPLIES',
    'HEATING_PLUMBING_AC',
    'HIGH_RISK_MERCHANT',
    'HIRING_SERVICES',
    'HOBBIES_TOYS_AND_GAMES',
    'HOME_AND_GARDEN',
    'HOME_AUDIO',
    'HOME_DECOR',
    'HOME_ELECTRONICS',
    'HOSPITALS',
    'HOTELS_MOTELS_INNS_RESORTS',
    'HOUSEWARES',
    'HUMAN_PARTS_AND_REMAINS',
    'HUMOROUS_GIFTS_AND_NOVELTIES',
    'HUNTING',
    'IDS_LICENSES_AND_PASSPORTS',
    'ILLEGAL_DRUGS_AND_PARAPHERNALIA',
    'INDUSTRIAL',
    'INDUSTRIAL_AND_MANUFACTURING_SUPPLIES',
    'INSURANCE_AUTO_AND_HOME',
    'INSURANCE_DIRECT',
    'INSURANCE_LIFE_AND_ANNUITY',
    'INSURANCE_SALES_UNDERWRITING',
    'INSURANCE_UNDERWRITING_PREMIUMS',
    'INTERNET_AND_NETWORK_SERVICES',
    'INTRA_COMPANY_PURCHASES',
    'LABORATORIES_DENTAL_MEDICAL',
    'LANDSCAPING',
    'LANDSCAPING_AND_HORTICULTURAL_SERVICES',
    'LAUNDRY_CLEANING_SERVICES',
    'LEGAL',
    'LEGAL_SERVICES_AND_ATTORNEYS',
    'LOCAL_DELIVERY_SERVICE',
    'LOCKSMITH',
    'LODGING_AND_ACCOMMODATIONS',
    'LOTTERY_AND_CONTESTS',
    'LUGGAGE_AND_LEATHER_GOODS',
    'LUMBER_AND_BUILDING_MATERIALS',
    'MAGAZINES',
    'MAINTENANCE_AND_REPAIR_SERVICES',
    'MAKEUP_AND_COSMETICS',
    'MANUAL_CASH_DISBURSEMENTS',
    'MASSAGE_PARLORS',
    'MEDICAL',
    'MEDICAL_AND_PHARMACEUTICAL',
    'MEDICAL_CARE',
    'MEDICAL_EQUIPMENT_AND_SUPPLIES',
    'MEDICAL_SERVICES',
    'MEETING_PLANNERS',
    'MEMBERSHIP_CLUBS_AND_ORGANIZATIONS',
    'MEMBERSHIP_COUNTRY_CLUBS_GOLF',
    'MEMORABILIA',
    'MEN_AND_BOY_CLOTHING_AND_ACCESSORY_STORES',
    'MEN_CLOTHING',
    'MERCHANDISE',
    'METAPHYSICAL',
    'MILITARIA',
    'MILITARY_AND_CIVIL_SERVICE_UNIFORMS',
    'MISC._AUTOMOTIVE_AIRCRAFT_AND_FARM_EQUIPMENT_DEALERS',
    'MISC._GENERAL_MERCHANDISE',
    'MISCELLANEOUS_GENERAL_SERVICES',
    'MISCELLANEOUS_REPAIR_SHOPS_AND_RELATED_SERVICES',
    'MODEL_KITS',
    'MONEY_TRANSFER_MEMBER_FINANCIAL_INSTITUTION',
    'MONEY_TRANSFER_MERCHANT',
    'MOTION_PICTURE_THEATERS',
    'MOTOR_FREIGHT_CARRIERS_AND_TRUCKING',
    'MOTOR_HOME_AND_RECREATIONAL_VEHICLE_RENTAL',
    'MOTOR_HOMES_DEALERS',
    'MOTOR_VEHICLE_SUPPLIES_AND_NEW_PARTS',
    'MOTORCYCLE_DEALERS',
    'MOTORCYCLES',
    'MOVIE',
    'MOVIE_TICKETS',
    'MOVING_AND_STORAGE',
    'MULTI_LEVEL_MARKETING',
    'MUSIC_CDS_CASSETTES_AND_ALBUMS',
    'MUSIC_STORE_INSTRUMENTS_AND_SHEET_MUSIC',
    'NETWORKING',
    'NEW_AGE',
    'NEW_PARTS_AND_SUPPLIES_MOTOR_VEHICLE',
    'NEWS_DEALERS_AND_NEWSTANDS',
    'NON_DURABLE_GOODS',
    'NON_FICTION',
    'NON_PROFIT_POLITICAL_AND_RELIGION',
    'NONPROFIT',
    'NOVELTIES',
    'OEM_SOFTWARE',
    'OFFICE_SUPPLIES_AND_EQUIPMENT',
    'ONLINE_DATING',
    'ONLINE_GAMING',
    'ONLINE_GAMING_CURRENCY',
    'ONLINE_SERVICES',
    'OOUTBOUND_TELEMARKETING_MERCH',
    'OPHTHALMOLOGISTS_OPTOMETRIST',
    'OPTICIANS_AND_DISPENSING',
    'ORTHOPEDIC_GOODS_PROSTHETICS',
    'OSTEOPATHS',
    'OTHER',
    'PACKAGE_TOUR_OPERATORS',
    'PAINTBALL',
    'PAINTS_VARNISHES_AND_SUPPLIES',
    'PARKING_LOTS_AND_GARAGES',
    'PARTS_AND_ACCESSORIES',
    'PAWN_SHOPS',
    'PAYCHECK_LENDER_OR_CASH_ADVANCE',
    'PERIPHERALS',
    'PERSONALIZED_GIFTS',
    'PET_SHOPS_PET_FOOD_AND_SUPPLIES',
    'PETROLEUM_AND_PETROLEUM_PRODUCTS',
    'PETS_AND_ANIMALS',
    'PHOTOFINISHING_LABORATORIES_PHOTO_DEVELOPING',
    'PHOTOGRAPHIC_STUDIOS_PORTRAITS',
    'PHOTOGRAPHY',
    'PHYSICAL_GOOD',
    'PICTURE_VIDEO_PRODUCTION',
    'PIECE_GOODS_NOTIONS_AND_OTHER_DRY_GOODS',
    'PLANTS_AND_SEEDS',
    'PLUMBING_AND_HEATING_EQUIPMENTS_AND_SUPPLIES',
    'POLICE_RELATED_ITEMS',
    'POLITICAL_ORGANIZATIONS',
    'POSTAL_SERVICES_GOVERNMENT_ONLY',
    'POSTERS',
    'PREPAID_AND_STORED_VALUE_CARDS',
    'PRESCRIPTION_DRUGS',
    'PROMOTIONAL_ITEMS',
    'PUBLIC_WAREHOUSING_AND_STORAGE',
    'PUBLISHING_AND_PRINTING',
    'PUBLISHING_SERVICES',
    'RADAR_DECTORS',
    'RADIO_TELEVISION_AND_STEREO_REPAIR',
    'REAL_ESTATE',
    'REAL_ESTATE_AGENT',
    'REAL_ESTATE_AGENTS_AND_MANAGERS_RENTALS',
    'RELIGION_AND_SPIRITUALITY_FOR_PROFIT',
    'RELIGIOUS',
    'RELIGIOUS_ORGANIZATIONS',
    'REMITTANCE',
    'RENTAL_PROPERTY_MANAGEMENT',
    'RESIDENTIAL',
    'RETAIL',
    'RETAIL_FINE_JEWELRY_AND_WATCHES',
    'REUPHOLSTERY_AND_FURNITURE_REPAIR',
    'RINGS',
    'ROOFING_SIDING_SHEET_METAL',
    'RUGS_AND_CARPETS',
    'SCHOOLS_AND_COLLEGES',
    'SCIENCE_FICTION',
    'SCRAPBOOKING',
    'SCULPTURES',
    'SECURITIES_BROKERS_AND_DEALERS',
    'SECURITY_AND_SURVEILLANCE',
    'SECURITY_AND_SURVEILLANCE_EQUIPMENT',
    'SECURITY_BROKERS_AND_DEALERS',
    'SEMINARS',
    'SERVICE_STATIONS',
    'SERVICES',
    'SEWING_NEEDLEWORK_FABRIC_AND_PIECE_GOODS_STORES',
    'SHIPPING_AND_PACKING',
    'SHOE_REPAIR_HAT_CLEANING',
    'SHOE_STORES',
    'SHOES',
    'SNOWMOBILE_DEALERS',
    'SOFTWARE',
    'SPECIALTY_AND_MISC._FOOD_STORES',
    'SPECIALTY_CLEANING_POLISHING_AND_SANITATION_PREPARATIONS',
    'SPECIALTY_OR_RARE_PETS',
    'SPORT_GAMES_AND_TOYS',
    'SPORTING_AND_RECREATIONAL_CAMPS',
    'SPORTING_GOODS',
    'SPORTS_AND_OUTDOORS',
    'SPORTS_AND_RECREATION',
    'STAMP_AND_COIN',
    'STATIONARY_PRINTING_AND_WRITING_PAPER',
    'STENOGRAPHIC_AND_SECRETARIAL_SUPPORT_SERVICES',
    'STOCKS_BONDS_SECURITIES_AND_RELATED_CERTIFICATES',
    'STORED_VALUE_CARDS',
    'SUPPLIES',
    'SUPPLIES_AND_TOYS',
    'SURVEILLANCE_EQUIPMENT',
    'SWIMMING_POOLS_AND_SPAS',
    'SWIMMING_POOLS_SALES_SUPPLIES_SERVICES',
    'TAILORS_AND_ALTERATIONS',
    'TAX_PAYMENTS',
    'TAX_PAYMENTS_GOVERNMENT_AGENCIES',
    'TAXICABS_AND_LIMOUSINES',
    'TELECOMMUNICATION_SERVICES',
    'TELEPHONE_CARDS',
    'TELEPHONE_EQUIPMENT',
    'TELEPHONE_SERVICES',
    'THEATER',
    'TIRE_RETREADING_AND_REPAIR',
    'TOLL_OR_BRIDGE_FEES',
    'TOOLS_AND_EQUIPMENT',
    'TOURIST_ATTRACTIONS_AND_EXHIBITS',
    'TOWING_SERVICE',
    'TOYS_AND_GAMES',
    'TRADE_AND_VOCATIONAL_SCHOOLS',
    'TRADEMARK_INFRINGEMENT',
    'TRAILER_PARKS_AND_CAMPGROUNDS',
    'TRAINING_SERVICES',
    'TRANSPORTATION_SERVICES',
    'TRAVEL',
    'TRUCK_AND_UTILITY_TRAILER_RENTALS',
    'TRUCK_STOP',
    'TYPESETTING_PLATE_MAKING_AND_RELATED_SERVICES',
    'USED_MERCHANDISE_AND_SECONDHAND_STORES',
    'USED_PARTS_MOTOR_VEHICLE',
    'UTILITIES',
    'UTILITIES_ELECTRIC_GAS_WATER_SANITARY',
    'VARIETY_STORES',
    'VEHICLE_SALES',
    'VEHICLE_SERVICE_AND_ACCESSORIES',
    'VIDEO_EQUIPMENT',
    'VIDEO_GAME_ARCADES_ESTABLISH',
    'VIDEO_GAMES_AND_SYSTEMS',
    'VIDEO_TAPE_RENTAL_STORES',
    'VINTAGE_AND_COLLECTIBLE_VEHICLES',
    'VINTAGE_AND_COLLECTIBLES',
    'VITAMINS_AND_SUPPLEMENTS',
    'VOCATIONAL_AND_TRADE_SCHOOLS',
    'WATCH_CLOCK_AND_JEWELRY_REPAIR',
    'WEB_HOSTING_AND_DESIGN',
    'WELDING_REPAIR',
    'WHOLESALE_CLUBS',
    'WHOLESALE_FLORIST_SUPPLIERS',
    'WHOLESALE_PRESCRIPTION_DRUGS',
    'WILDLIFE_PRODUCTS',
    'WIRE_TRANSFER',
    'WIRE_TRANSFER_AND_MONEY_ORDER',
    'WOMEN_ACCESSORY_SPECIALITY',
    'WOMEN_CLOTHING',
  ],
  { title: 'Product Category', description: 'The product category.', default: undefined },
)

export const ProductSchema = t.Object(
  {
    id: t.Optional(
      t.String({ minLength: 6, maxLength: 50, description: 'The ID of the product.' }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 127, description: 'The product name.' })),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['PHYSICAL', 'DIGITAL', 'SERVICE'], {
        description:
          'The product type. Indicates whether the product is physical or digital goods, or a service.',
        default: 'PHYSICAL',
      }),
    ),
    category: t.Optional(ProductCategorySchema),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The image URL for the product.',
      }),
    ),
    home_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The home page URL for the product.',
      }),
    ),
    create_time: t.ReadonlyOptional(DateTimeSchema),
    update_time: t.ReadonlyOptional(DateTimeSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Product Details', description: 'The product details.' },
)

export const ProductCollectionElementSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        minLength: 6,
        maxLength: 50,
        description: 'The ID of the product.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 127, description: 'The product name.' })),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    create_time: t.ReadonlyOptional(DateTimeSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Product Element',
    description: 'The details for a product in the collection response.',
  },
)

export const ProductCollectionElementListSchema = t.Array(ProductCollectionElementSchema, {
  minItems: 1,
  maxItems: 32767,
  description: 'An array of products.',
})

export const ProductCollectionSchema = t.Object(
  {
    products: t.Optional(ProductCollectionElementListSchema),
    total_items: t.Optional(
      t.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: t.Optional(
      t.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Product Collection', description: 'The list of products, with details.' },
)

export const ProductRequestPOSTSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 50,
        description:
          'The ID of the product. You can specify the SKU for the product. If you omit the ID, the system generates it. System-generated IDs have the `PROD-` prefix.',
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 127, description: 'The product name.' }),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    type: t.UnionEnum(['PHYSICAL', 'DIGITAL', 'SERVICE'], {
      description:
        'The product type. Indicates whether the product is physical or digital goods, or a service.',
      default: 'PHYSICAL',
    }),
    category: t.Optional(ProductCategorySchema),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The image URL for the product.',
      }),
    ),
    home_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The home page URL for the product.',
      }),
    ),
  },
  { title: 'Create Product Request', description: 'The create product request details.' },
)

export const ProductsCreate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('Input identifier must not use system prefix(PROD-).'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MIN_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too short.')),
          },
          { title: 'INVALID_STRING_MIN_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
      ]),
    ),
  ),
})

export const ProductsPatch400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: t.Optional(
              t.Literal('The specified patch operation not supported for this field.'),
            ),
          },
          { title: 'UNSUPPORTED_PATCH_OPERATION' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PATCH_PATH')),
            description: t.Optional(t.Literal('The specified field cannot be patched.')),
          },
          { title: 'INVALID_PATCH_PATH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
      ]),
    ),
  ),
})

export const ProductsPatch422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('DUPLICATE_RESOURCE_IDENTIFIER')),
            description: t.Optional(t.Literal('Identifier must be unique.')),
          },
          { title: 'DUPLICATE_RESOURCE_IDENTIFIER' },
        ),
      ]),
    ),
  ),
})
