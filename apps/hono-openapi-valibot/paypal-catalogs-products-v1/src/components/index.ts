import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '400' }),
)

export type _400 = v.InferOutput<typeof _400Schema>

export const _401Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_ACCOUNT_STATUS'),
              description: v.literal('Account validations failed for the user.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '401' }),
)

export type _401 = v.InferOutput<typeof _401Schema>

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '403' }),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _404Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_RESOURCE_ID'),
              description: v.literal(
                'Specified resource ID does not exist. Please check the resource ID and try again.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '404' }),
)

export type _404 = v.InferOutput<typeof _404Schema>

export const _422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('DUPLICATE_RESOURCE_IDENTIFIER'),
              description: v.literal('Identifier must be unique.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('COUNTRY_NOT_SUPPORTED'),
              description: v.literal('This merchant country is not currently supported.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '422' }),
)

export type _422 = v.InferOutput<typeof _422Schema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    v.description(
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'date_time' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.optional(ErrorLocationSchema),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INVALID_REQUEST'),
        message: v.literal(
          'Request is not well-formed, syntactically incorrect, or violates schema.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('AUTHENTICATION_FAILURE'),
        message: v.literal(
          'Authentication failed due to missing authorization header, or invalid authentication credentials.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
    ),
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('NOT_AUTHORIZED'),
        message: v.literal('Authorization failed due to insufficient permissions.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The client is not authorized to access this resource, although it may have valid credentials. ',
    ),
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_NOT_FOUND'),
        message: v.literal('The specified resource does not exist.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
    ),
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_CONFLICT'),
        message: v.literal('The server has detected a conflict while processing this request.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('The server has detected a conflict while processing this request.'),
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
        message: v.literal("The server does not support the request payload's media type."),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description("The server does not support the request payload's media type."),
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNPROCESSABLE_ENTITY'),
        message: v.literal(
          'The requested action could not be performed, semantically incorrect, or failed business validation.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
    ),
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INTERNAL_SERVER_ERROR'),
        message: v.literal('An internal server error occurred.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    ),
    v.metadata({
      examples: [
        {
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
      ],
    }),
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('SERVICE_UNAVAILABLE'),
        message: v.literal('Service Unavailable.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    ),
    v.metadata({
      examples: [
        {
          name: 'SERVICE_UNAVAILABLE',
          message: 'Service Unavailable.',
          debug_id: '90957fca61718',
          information_link:
            'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.string(),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.string(),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.array(LinkDescriptionSchema),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const PatchSchema = v.pipe(
  v.pipe(
    v.object({
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('The operation.'),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The value to apply. The <code>remove</code> operation does not require a value.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
          ),
        ),
      ),
    }),
    v.description('The JSON patch object to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchRequestSchema = v.pipe(
  v.pipe(
    v.array(PatchSchema),
    v.description('An array of JSON patch objects to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch_request' }),
)

export type PatchRequest = v.InferOutput<typeof PatchRequestSchema>

export const ProductCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The product category.'),
  ),
  v.metadata({ ref: 'product_category' }),
)

export type ProductCategory = v.InferOutput<typeof ProductCategorySchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50)),
          v.description('The ID of the product.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The product name.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The product description.'),
        ),
      ),
      type: v.pipe(
        v.optional(v.picklist(['PHYSICAL', 'DIGITAL', 'SERVICE']), 'PHYSICAL'),
        v.description(
          'The product type. Indicates whether the product is physical or digital goods, or a service.',
        ),
      ),
      category: v.optional(ProductCategorySchema),
      image_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The image URL for the product.'),
        ),
      ),
      home_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The home page URL for the product.'),
        ),
      ),
      create_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the product was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      update_time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the product was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(LinkDescriptionListSchema),
    }),
    v.description('The product details.'),
  ),
  v.metadata({ ref: 'product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductCollectionElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50)),
          v.description('The ID of the product.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The product name.'),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The product description.'),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the product was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The details for a product in the collection response.'),
  ),
  v.metadata({ ref: 'product_collection_element' }),
)

export type ProductCollectionElement = v.InferOutput<typeof ProductCollectionElementSchema>

export const ProductCollectionElementListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ProductCollectionElementSchema), v.minLength(1), v.maxLength(32767)),
    v.description('An array of products.'),
  ),
  v.metadata({ ref: 'product_collection_element_list' }),
)

export type ProductCollectionElementList = v.InferOutput<typeof ProductCollectionElementListSchema>

export const ProductCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        products: ProductCollectionElementListSchema,
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500000000)),
          v.description('The total number of items.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)),
          v.description('The total number of pages.'),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The list of products, with details.'),
  ),
  v.metadata({ ref: 'product_collection' }),
)

export type ProductCollection = v.InferOutput<typeof ProductCollectionSchema>

export const ProductRequestPOSTSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50)),
          v.description(
            'The ID of the product. You can specify the SKU for the product. If you omit the ID, the system generates it. System-generated IDs have the `PROD-` prefix.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The product name.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The product description.'),
        ),
      ),
      type: v.pipe(
        v.optional(v.picklist(['PHYSICAL', 'DIGITAL', 'SERVICE']), 'PHYSICAL'),
        v.description(
          'The product type. Indicates whether the product is physical or digital goods, or a service.',
        ),
      ),
      category: v.optional(ProductCategorySchema),
      image_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The image URL for the product.'),
        ),
      ),
      home_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The home page URL for the product.'),
        ),
      ),
    }),
    v.description('The create product request details.'),
  ),
  v.metadata({ ref: 'product_request_POST' }),
)

export type ProductRequestPOST = v.InferOutput<typeof ProductRequestPOSTSchema>

export const ProductsCreate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Input identifier must not use system prefix(PROD-).'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MIN_LENGTH'),
              description: v.literal('The value of a field is too short.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('The value of a field is too long.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'products.create-400' }),
)

export type ProductsCreate400 = v.InferOutput<typeof ProductsCreate400Schema>

export const ProductsPatch400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('A required field is missing.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('UNSUPPORTED_PATCH_OPERATION'),
              description: v.literal('The specified patch operation not supported for this field.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PATCH_PATH'),
              description: v.literal('The specified field cannot be patched.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'The value of a field does not conform to the expected format.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('The value of a field is invalid.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'products.patch-400' }),
)

export type ProductsPatch400 = v.InferOutput<typeof ProductsPatch400Schema>

export const ProductsPatch422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_ACCOUNT_CLOSED'),
              description: v.literal('User account locked or closed.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('DUPLICATE_RESOURCE_IDENTIFIER'),
              description: v.literal('Identifier must be unique.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'products.patch-422' }),
)

export type ProductsPatch422 = v.InferOutput<typeof ProductsPatch422Schema>

export const PreferParamsSchema = resolver(v.optional(v.string(), 'return=minimal'))
export const PaypalRequestIdParamsSchema = resolver(v.string())
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(20),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100000),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ProductIdParamsSchema = resolver(v.string())

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: { 'https://uri.paypal.com/services/subscriptions': 'Create and manage products' },
    },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: resolver(ErrorDefaultSchema) } },
}
