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

export const _400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _401Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ACCOUNT_STATUS')),
            description: Type.Optional(Type.Literal('Account validations failed for the user.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '401' },
)

export type _401 = Static<typeof _401Schema>

export const _403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '403' },
)

export type _403 = Static<typeof _403Schema>

export const _404Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_RESOURCE_ID')),
            description: Type.Optional(
              Type.Literal(
                'Specified resource ID does not exist. Please check the resource ID and try again.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '404' },
)

export type _404 = Static<typeof _404Schema>

export const _422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('DUPLICATE_RESOURCE_IDENTIFIER')),
            description: Type.Optional(Type.Literal('Identifier must be unique.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('COUNTRY_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('This merchant country is not currently supported.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '422' },
)

export type _422 = Static<typeof _422Schema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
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
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  },
)

export type Error503 = Static<typeof Error503Schema>

export const ErrorDefaultSchema = Type.Union(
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
  { ref: 'error_default', description: 'The default error response.' },
)

export type ErrorDefault = Static<typeof ErrorDefaultSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const PatchSchema = Type.Object(
  {
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('move'),
        Type.Literal('copy'),
        Type.Literal('test'),
      ],
      { description: 'The operation.' },
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The value to apply. The <code>remove</code> operation does not require a value.',
        }),
        Type.Null(),
      ]),
    ),
    from: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { ref: 'patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export type Patch = Static<typeof PatchSchema>

export const PatchRequestSchema = Type.Array(PatchSchema, {
  ref: 'patch_request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export type PatchRequest = Static<typeof PatchRequestSchema>

export const ProductCategorySchema = Type.Union(
  [
    Type.Literal('AC_REFRIGERATION_REPAIR'),
    Type.Literal('ACADEMIC_SOFTWARE'),
    Type.Literal('ACCESSORIES'),
    Type.Literal('ACCOUNTING'),
    Type.Literal('ADULT'),
    Type.Literal('ADVERTISING'),
    Type.Literal('AFFILIATED_AUTO_RENTAL'),
    Type.Literal('AGENCIES'),
    Type.Literal('AGGREGATORS'),
    Type.Literal('AGRICULTURAL_COOPERATIVE_FOR_MAIL_ORDER'),
    Type.Literal('AIR_CARRIERS_AIRLINES'),
    Type.Literal('AIRLINES'),
    Type.Literal('AIRPORTS_FLYING_FIELDS'),
    Type.Literal('ALCOHOLIC_BEVERAGES'),
    Type.Literal('AMUSEMENT_PARKS_CARNIVALS'),
    Type.Literal('ANIMATION'),
    Type.Literal('ANTIQUES'),
    Type.Literal('APPLIANCES'),
    Type.Literal('AQUARIAMS_SEAQUARIUMS_DOLPHINARIUMS'),
    Type.Literal('ARCHITECTURAL_ENGINEERING_AND_SURVEYING_SERVICES'),
    Type.Literal('ART_AND_CRAFT_SUPPLIES'),
    Type.Literal('ART_DEALERS_AND_GALLERIES'),
    Type.Literal('ARTIFACTS_GRAVE_RELATED_AND_NATIVE_AMERICAN_CRAFTS'),
    Type.Literal('ARTS_AND_CRAFTS'),
    Type.Literal('ARTS_CRAFTS_AND_COLLECTIBLES'),
    Type.Literal('AUDIO_BOOKS'),
    Type.Literal('AUTO_ASSOCIATIONS_CLUBS'),
    Type.Literal('AUTO_DEALER_USED_ONLY'),
    Type.Literal('AUTO_RENTALS'),
    Type.Literal('AUTO_SERVICE'),
    Type.Literal('AUTOMATED_FUEL_DISPENSERS'),
    Type.Literal('AUTOMOBILE_ASSOCIATIONS'),
    Type.Literal('AUTOMOTIVE'),
    Type.Literal('AUTOMOTIVE_REPAIR_SHOPS_NON_DEALER'),
    Type.Literal('AUTOMOTIVE_TOP_AND_BODY_SHOPS'),
    Type.Literal('AVIATION'),
    Type.Literal('BABIES_CLOTHING_AND_SUPPLIES'),
    Type.Literal('BABY'),
    Type.Literal('BANDS_ORCHESTRAS_ENTERTAINERS'),
    Type.Literal('BARBIES'),
    Type.Literal('BATH_AND_BODY'),
    Type.Literal('BATTERIES'),
    Type.Literal('BEAN_BABIES'),
    Type.Literal('BEAUTY'),
    Type.Literal('BEAUTY_AND_FRAGRANCES'),
    Type.Literal('BED_AND_BATH'),
    Type.Literal('BICYCLE_SHOPS_SALES_AND_SERVICE'),
    Type.Literal('BICYCLES_AND_ACCESSORIES'),
    Type.Literal('BILLIARD_POOL_ESTABLISHMENTS'),
    Type.Literal('BOAT_DEALERS'),
    Type.Literal('BOAT_RENTALS_AND_LEASING'),
    Type.Literal('BOATING_SAILING_AND_ACCESSORIES'),
    Type.Literal('BOOKS'),
    Type.Literal('BOOKS_AND_MAGAZINES'),
    Type.Literal('BOOKS_MANUSCRIPTS'),
    Type.Literal('BOOKS_PERIODICALS_AND_NEWSPAPERS'),
    Type.Literal('BOWLING_ALLEYS'),
    Type.Literal('BULLETIN_BOARD'),
    Type.Literal('BUS_LINE'),
    Type.Literal('BUS_LINES_CHARTERS_TOUR_BUSES'),
    Type.Literal('BUSINESS'),
    Type.Literal('BUSINESS_AND_SECRETARIAL_SCHOOLS'),
    Type.Literal('BUYING_AND_SHOPPING_SERVICES_AND_CLUBS'),
    Type.Literal('CABLE_SATELLITE_AND_OTHER_PAY_TELEVISION_AND_RADIO_SERVICES'),
    Type.Literal('CABLE_SATELLITE_AND_OTHER_PAY_TV_AND_RADIO'),
    Type.Literal('CAMERA_AND_PHOTOGRAPHIC_SUPPLIES'),
    Type.Literal('CAMERAS'),
    Type.Literal('CAMERAS_AND_PHOTOGRAPHY'),
    Type.Literal('CAMPER_RECREATIONAL_AND_UTILITY_TRAILER_DEALERS'),
    Type.Literal('CAMPING_AND_OUTDOORS'),
    Type.Literal('CAMPING_AND_SURVIVAL'),
    Type.Literal('CAR_AND_TRUCK_DEALERS'),
    Type.Literal('CAR_AND_TRUCK_DEALERS_USED_ONLY'),
    Type.Literal('CAR_AUDIO_AND_ELECTRONICS'),
    Type.Literal('CAR_RENTAL_AGENCY'),
    Type.Literal('CATALOG_MERCHANT'),
    Type.Literal('CATALOG_RETAIL_MERCHANT'),
    Type.Literal('CATERING_SERVICES'),
    Type.Literal('CHARITY'),
    Type.Literal('CHECK_CASHIER'),
    Type.Literal('CHILD_CARE_SERVICES'),
    Type.Literal('CHILDREN_BOOKS'),
    Type.Literal('CHIROPODISTS_PODIATRISTS'),
    Type.Literal('CHIROPRACTORS'),
    Type.Literal('CIGAR_STORES_AND_STANDS'),
    Type.Literal('CIVIC_SOCIAL_FRATERNAL_ASSOCIATIONS'),
    Type.Literal('CIVIL_SOCIAL_FRAT_ASSOCIATIONS'),
    Type.Literal('CLOTHING'),
    Type.Literal('CLOTHING_ACCESSORIES_AND_SHOES'),
    Type.Literal('CLOTHING_RENTAL'),
    Type.Literal('COFFEE_AND_TEA'),
    Type.Literal('COIN_OPERATED_BANKS_AND_CASINOS'),
    Type.Literal('COLLECTIBLES'),
    Type.Literal('COLLECTION_AGENCY'),
    Type.Literal('COLLEGES_AND_UNIVERSITIES'),
    Type.Literal('COMMERCIAL_EQUIPMENT'),
    Type.Literal('COMMERCIAL_FOOTWEAR'),
    Type.Literal('COMMERCIAL_PHOTOGRAPHY'),
    Type.Literal('COMMERCIAL_PHOTOGRAPHY_ART_AND_GRAPHICS'),
    Type.Literal('COMMERCIAL_SPORTS_PROFESSIONA'),
    Type.Literal('COMMODITIES_AND_FUTURES_EXCHANGE'),
    Type.Literal('COMPUTER_AND_DATA_PROCESSING_SERVICES'),
    Type.Literal('COMPUTER_HARDWARE_AND_SOFTWARE'),
    Type.Literal('COMPUTER_MAINTENANCE_REPAIR_AND_SERVICES_NOT_ELSEWHERE_CLAS'),
    Type.Literal('CONSTRUCTION'),
    Type.Literal('CONSTRUCTION_MATERIALS_NOT_ELSEWHERE_CLASSIFIED'),
    Type.Literal('CONSULTING_SERVICES'),
    Type.Literal('CONSUMER_CREDIT_REPORTING_AGENCIES'),
    Type.Literal('CONVALESCENT_HOMES'),
    Type.Literal('COSMETIC_STORES'),
    Type.Literal('COUNSELING_SERVICES_DEBT_MARRIAGE_PERSONAL'),
    Type.Literal('COUNTERFEIT_CURRENCY_AND_STAMPS'),
    Type.Literal('COUNTERFEIT_ITEMS'),
    Type.Literal('COUNTRY_CLUBS'),
    Type.Literal('COURIER_SERVICES'),
    Type.Literal('COURIER_SERVICES_AIR_AND_GROUND_AND_FREIGHT_FORWARDERS'),
    Type.Literal('COURT_COSTS_ALIMNY_CHILD_SUPT'),
    Type.Literal('COURT_COSTS_INCLUDING_ALIMONY_AND_CHILD_SUPPORT_COURTS_OF_LAW'),
    Type.Literal('CREDIT_CARDS'),
    Type.Literal('CREDIT_UNION'),
    Type.Literal('CULTURE_AND_RELIGION'),
    Type.Literal('DAIRY_PRODUCTS_STORES'),
    Type.Literal('DANCE_HALLS_STUDIOS_AND_SCHOOLS'),
    Type.Literal('DECORATIVE'),
    Type.Literal('DENTAL'),
    Type.Literal('DENTISTS_AND_ORTHODONTISTS'),
    Type.Literal('DEPARTMENT_STORES'),
    Type.Literal('DESKTOP_PCS'),
    Type.Literal('DEVICES'),
    Type.Literal('DIECAST_TOYS_VEHICLES'),
    Type.Literal('DIGITAL_GAMES'),
    Type.Literal('DIGITAL_MEDIA_BOOKS_MOVIES_MUSIC'),
    Type.Literal('DIRECT_MARKETING'),
    Type.Literal('DIRECT_MARKETING_CATALOG_MERCHANT'),
    Type.Literal('DIRECT_MARKETING_INBOUND_TELE'),
    Type.Literal('DIRECT_MARKETING_OUTBOUND_TELE'),
    Type.Literal('DIRECT_MARKETING_SUBSCRIPTION'),
    Type.Literal('DISCOUNT_STORES'),
    Type.Literal('DOOR_TO_DOOR_SALES'),
    Type.Literal('DRAPERY_WINDOW_COVERING_AND_UPHOLSTERY'),
    Type.Literal('DRINKING_PLACES'),
    Type.Literal('DRUGSTORE'),
    Type.Literal('DURABLE_GOODS'),
    Type.Literal('ECOMMERCE_DEVELOPMENT'),
    Type.Literal('ECOMMERCE_SERVICES'),
    Type.Literal('EDUCATIONAL_AND_TEXTBOOKS'),
    Type.Literal('ELECTRIC_RAZOR_STORES'),
    Type.Literal('ELECTRICAL_AND_SMALL_APPLIANCE_REPAIR'),
    Type.Literal('ELECTRICAL_CONTRACTORS'),
    Type.Literal('ELECTRICAL_PARTS_AND_EQUIPMENT'),
    Type.Literal('ELECTRONIC_CASH'),
    Type.Literal('ELEMENTARY_AND_SECONDARY_SCHOOLS'),
    Type.Literal('EMPLOYMENT'),
    Type.Literal('ENTERTAINERS'),
    Type.Literal('ENTERTAINMENT_AND_MEDIA'),
    Type.Literal('EQUIP_TOOL_FURNITURE_AND_APPLIANCE_RENTAL_AND_LEASING'),
    Type.Literal('ESCROW'),
    Type.Literal('EVENT_AND_WEDDING_PLANNING'),
    Type.Literal('EXERCISE_AND_FITNESS'),
    Type.Literal('EXERCISE_EQUIPMENT'),
    Type.Literal('EXTERMINATING_AND_DISINFECTING_SERVICES'),
    Type.Literal('FABRICS_AND_SEWING'),
    Type.Literal('FAMILY_CLOTHING_STORES'),
    Type.Literal('FASHION_JEWELRY'),
    Type.Literal('FAST_FOOD_RESTAURANTS'),
    Type.Literal('FICTION_AND_NONFICTION'),
    Type.Literal('FINANCE_COMPANY'),
    Type.Literal('FINANCIAL_AND_INVESTMENT_ADVICE'),
    Type.Literal('FINANCIAL_INSTITUTIONS_MERCHANDISE_AND_SERVICES'),
    Type.Literal('FIREARM_ACCESSORIES'),
    Type.Literal('FIREARMS_WEAPONS_AND_KNIVES'),
    Type.Literal('FIREPLACE_AND_FIREPLACE_SCREENS'),
    Type.Literal('FIREWORKS'),
    Type.Literal('FISHING'),
    Type.Literal('FLORISTS'),
    Type.Literal('FLOWERS'),
    Type.Literal('FOOD_DRINK_AND_NUTRITION'),
    Type.Literal('FOOD_PRODUCTS'),
    Type.Literal('FOOD_RETAIL_AND_SERVICE'),
    Type.Literal('FRAGRANCES_AND_PERFUMES'),
    Type.Literal('FREEZER_AND_LOCKER_MEAT_PROVISIONERS'),
    Type.Literal('FUEL_DEALERS_FUEL_OIL_WOOD_AND_COAL'),
    Type.Literal('FUEL_DEALERS_NON_AUTOMOTIVE'),
    Type.Literal('FUNERAL_SERVICES_AND_CREMATORIES'),
    Type.Literal('FURNISHING_AND_DECORATING'),
    Type.Literal('FURNITURE'),
    Type.Literal('FURRIERS_AND_FUR_SHOPS'),
    Type.Literal('GADGETS_AND_OTHER_ELECTRONICS'),
    Type.Literal('GAMBLING'),
    Type.Literal('GAME_SOFTWARE'),
    Type.Literal('GAMES'),
    Type.Literal('GARDEN_SUPPLIES'),
    Type.Literal('GENERAL'),
    Type.Literal('GENERAL_CONTRACTORS'),
    Type.Literal('GENERAL_GOVERNMENT'),
    Type.Literal('GENERAL_SOFTWARE'),
    Type.Literal('GENERAL_TELECOM'),
    Type.Literal('GIFTS_AND_FLOWERS'),
    Type.Literal('GLASS_PAINT_AND_WALLPAPER_STORES'),
    Type.Literal('GLASSWARE_CRYSTAL_STORES'),
    Type.Literal('GOVERNMENT'),
    Type.Literal('GOVERNMENT_IDS_AND_LICENSES'),
    Type.Literal('GOVERNMENT_LICENSED_ON_LINE_CASINOS_ON_LINE_GAMBLING'),
    Type.Literal('GOVERNMENT_OWNED_LOTTERIES'),
    Type.Literal('GOVERNMENT_SERVICES'),
    Type.Literal('GRAPHIC_AND_COMMERCIAL_DESIGN'),
    Type.Literal('GREETING_CARDS'),
    Type.Literal('GROCERY_STORES_AND_SUPERMARKETS'),
    Type.Literal('HARDWARE_AND_TOOLS'),
    Type.Literal('HARDWARE_EQUIPMENT_AND_SUPPLIES'),
    Type.Literal('HAZARDOUS_RESTRICTED_AND_PERISHABLE_ITEMS'),
    Type.Literal('HEALTH_AND_BEAUTY_SPAS'),
    Type.Literal('HEALTH_AND_NUTRITION'),
    Type.Literal('HEALTH_AND_PERSONAL_CARE'),
    Type.Literal('HEARING_AIDS_SALES_AND_SUPPLIES'),
    Type.Literal('HEATING_PLUMBING_AC'),
    Type.Literal('HIGH_RISK_MERCHANT'),
    Type.Literal('HIRING_SERVICES'),
    Type.Literal('HOBBIES_TOYS_AND_GAMES'),
    Type.Literal('HOME_AND_GARDEN'),
    Type.Literal('HOME_AUDIO'),
    Type.Literal('HOME_DECOR'),
    Type.Literal('HOME_ELECTRONICS'),
    Type.Literal('HOSPITALS'),
    Type.Literal('HOTELS_MOTELS_INNS_RESORTS'),
    Type.Literal('HOUSEWARES'),
    Type.Literal('HUMAN_PARTS_AND_REMAINS'),
    Type.Literal('HUMOROUS_GIFTS_AND_NOVELTIES'),
    Type.Literal('HUNTING'),
    Type.Literal('IDS_LICENSES_AND_PASSPORTS'),
    Type.Literal('ILLEGAL_DRUGS_AND_PARAPHERNALIA'),
    Type.Literal('INDUSTRIAL'),
    Type.Literal('INDUSTRIAL_AND_MANUFACTURING_SUPPLIES'),
    Type.Literal('INSURANCE_AUTO_AND_HOME'),
    Type.Literal('INSURANCE_DIRECT'),
    Type.Literal('INSURANCE_LIFE_AND_ANNUITY'),
    Type.Literal('INSURANCE_SALES_UNDERWRITING'),
    Type.Literal('INSURANCE_UNDERWRITING_PREMIUMS'),
    Type.Literal('INTERNET_AND_NETWORK_SERVICES'),
    Type.Literal('INTRA_COMPANY_PURCHASES'),
    Type.Literal('LABORATORIES_DENTAL_MEDICAL'),
    Type.Literal('LANDSCAPING'),
    Type.Literal('LANDSCAPING_AND_HORTICULTURAL_SERVICES'),
    Type.Literal('LAUNDRY_CLEANING_SERVICES'),
    Type.Literal('LEGAL'),
    Type.Literal('LEGAL_SERVICES_AND_ATTORNEYS'),
    Type.Literal('LOCAL_DELIVERY_SERVICE'),
    Type.Literal('LOCKSMITH'),
    Type.Literal('LODGING_AND_ACCOMMODATIONS'),
    Type.Literal('LOTTERY_AND_CONTESTS'),
    Type.Literal('LUGGAGE_AND_LEATHER_GOODS'),
    Type.Literal('LUMBER_AND_BUILDING_MATERIALS'),
    Type.Literal('MAGAZINES'),
    Type.Literal('MAINTENANCE_AND_REPAIR_SERVICES'),
    Type.Literal('MAKEUP_AND_COSMETICS'),
    Type.Literal('MANUAL_CASH_DISBURSEMENTS'),
    Type.Literal('MASSAGE_PARLORS'),
    Type.Literal('MEDICAL'),
    Type.Literal('MEDICAL_AND_PHARMACEUTICAL'),
    Type.Literal('MEDICAL_CARE'),
    Type.Literal('MEDICAL_EQUIPMENT_AND_SUPPLIES'),
    Type.Literal('MEDICAL_SERVICES'),
    Type.Literal('MEETING_PLANNERS'),
    Type.Literal('MEMBERSHIP_CLUBS_AND_ORGANIZATIONS'),
    Type.Literal('MEMBERSHIP_COUNTRY_CLUBS_GOLF'),
    Type.Literal('MEMORABILIA'),
    Type.Literal('MEN_AND_BOY_CLOTHING_AND_ACCESSORY_STORES'),
    Type.Literal('MEN_CLOTHING'),
    Type.Literal('MERCHANDISE'),
    Type.Literal('METAPHYSICAL'),
    Type.Literal('MILITARIA'),
    Type.Literal('MILITARY_AND_CIVIL_SERVICE_UNIFORMS'),
    Type.Literal('MISC._AUTOMOTIVE_AIRCRAFT_AND_FARM_EQUIPMENT_DEALERS'),
    Type.Literal('MISC._GENERAL_MERCHANDISE'),
    Type.Literal('MISCELLANEOUS_GENERAL_SERVICES'),
    Type.Literal('MISCELLANEOUS_REPAIR_SHOPS_AND_RELATED_SERVICES'),
    Type.Literal('MODEL_KITS'),
    Type.Literal('MONEY_TRANSFER_MEMBER_FINANCIAL_INSTITUTION'),
    Type.Literal('MONEY_TRANSFER_MERCHANT'),
    Type.Literal('MOTION_PICTURE_THEATERS'),
    Type.Literal('MOTOR_FREIGHT_CARRIERS_AND_TRUCKING'),
    Type.Literal('MOTOR_HOME_AND_RECREATIONAL_VEHICLE_RENTAL'),
    Type.Literal('MOTOR_HOMES_DEALERS'),
    Type.Literal('MOTOR_VEHICLE_SUPPLIES_AND_NEW_PARTS'),
    Type.Literal('MOTORCYCLE_DEALERS'),
    Type.Literal('MOTORCYCLES'),
    Type.Literal('MOVIE'),
    Type.Literal('MOVIE_TICKETS'),
    Type.Literal('MOVING_AND_STORAGE'),
    Type.Literal('MULTI_LEVEL_MARKETING'),
    Type.Literal('MUSIC_CDS_CASSETTES_AND_ALBUMS'),
    Type.Literal('MUSIC_STORE_INSTRUMENTS_AND_SHEET_MUSIC'),
    Type.Literal('NETWORKING'),
    Type.Literal('NEW_AGE'),
    Type.Literal('NEW_PARTS_AND_SUPPLIES_MOTOR_VEHICLE'),
    Type.Literal('NEWS_DEALERS_AND_NEWSTANDS'),
    Type.Literal('NON_DURABLE_GOODS'),
    Type.Literal('NON_FICTION'),
    Type.Literal('NON_PROFIT_POLITICAL_AND_RELIGION'),
    Type.Literal('NONPROFIT'),
    Type.Literal('NOVELTIES'),
    Type.Literal('OEM_SOFTWARE'),
    Type.Literal('OFFICE_SUPPLIES_AND_EQUIPMENT'),
    Type.Literal('ONLINE_DATING'),
    Type.Literal('ONLINE_GAMING'),
    Type.Literal('ONLINE_GAMING_CURRENCY'),
    Type.Literal('ONLINE_SERVICES'),
    Type.Literal('OOUTBOUND_TELEMARKETING_MERCH'),
    Type.Literal('OPHTHALMOLOGISTS_OPTOMETRIST'),
    Type.Literal('OPTICIANS_AND_DISPENSING'),
    Type.Literal('ORTHOPEDIC_GOODS_PROSTHETICS'),
    Type.Literal('OSTEOPATHS'),
    Type.Literal('OTHER'),
    Type.Literal('PACKAGE_TOUR_OPERATORS'),
    Type.Literal('PAINTBALL'),
    Type.Literal('PAINTS_VARNISHES_AND_SUPPLIES'),
    Type.Literal('PARKING_LOTS_AND_GARAGES'),
    Type.Literal('PARTS_AND_ACCESSORIES'),
    Type.Literal('PAWN_SHOPS'),
    Type.Literal('PAYCHECK_LENDER_OR_CASH_ADVANCE'),
    Type.Literal('PERIPHERALS'),
    Type.Literal('PERSONALIZED_GIFTS'),
    Type.Literal('PET_SHOPS_PET_FOOD_AND_SUPPLIES'),
    Type.Literal('PETROLEUM_AND_PETROLEUM_PRODUCTS'),
    Type.Literal('PETS_AND_ANIMALS'),
    Type.Literal('PHOTOFINISHING_LABORATORIES_PHOTO_DEVELOPING'),
    Type.Literal('PHOTOGRAPHIC_STUDIOS_PORTRAITS'),
    Type.Literal('PHOTOGRAPHY'),
    Type.Literal('PHYSICAL_GOOD'),
    Type.Literal('PICTURE_VIDEO_PRODUCTION'),
    Type.Literal('PIECE_GOODS_NOTIONS_AND_OTHER_DRY_GOODS'),
    Type.Literal('PLANTS_AND_SEEDS'),
    Type.Literal('PLUMBING_AND_HEATING_EQUIPMENTS_AND_SUPPLIES'),
    Type.Literal('POLICE_RELATED_ITEMS'),
    Type.Literal('POLITICAL_ORGANIZATIONS'),
    Type.Literal('POSTAL_SERVICES_GOVERNMENT_ONLY'),
    Type.Literal('POSTERS'),
    Type.Literal('PREPAID_AND_STORED_VALUE_CARDS'),
    Type.Literal('PRESCRIPTION_DRUGS'),
    Type.Literal('PROMOTIONAL_ITEMS'),
    Type.Literal('PUBLIC_WAREHOUSING_AND_STORAGE'),
    Type.Literal('PUBLISHING_AND_PRINTING'),
    Type.Literal('PUBLISHING_SERVICES'),
    Type.Literal('RADAR_DECTORS'),
    Type.Literal('RADIO_TELEVISION_AND_STEREO_REPAIR'),
    Type.Literal('REAL_ESTATE'),
    Type.Literal('REAL_ESTATE_AGENT'),
    Type.Literal('REAL_ESTATE_AGENTS_AND_MANAGERS_RENTALS'),
    Type.Literal('RELIGION_AND_SPIRITUALITY_FOR_PROFIT'),
    Type.Literal('RELIGIOUS'),
    Type.Literal('RELIGIOUS_ORGANIZATIONS'),
    Type.Literal('REMITTANCE'),
    Type.Literal('RENTAL_PROPERTY_MANAGEMENT'),
    Type.Literal('RESIDENTIAL'),
    Type.Literal('RETAIL'),
    Type.Literal('RETAIL_FINE_JEWELRY_AND_WATCHES'),
    Type.Literal('REUPHOLSTERY_AND_FURNITURE_REPAIR'),
    Type.Literal('RINGS'),
    Type.Literal('ROOFING_SIDING_SHEET_METAL'),
    Type.Literal('RUGS_AND_CARPETS'),
    Type.Literal('SCHOOLS_AND_COLLEGES'),
    Type.Literal('SCIENCE_FICTION'),
    Type.Literal('SCRAPBOOKING'),
    Type.Literal('SCULPTURES'),
    Type.Literal('SECURITIES_BROKERS_AND_DEALERS'),
    Type.Literal('SECURITY_AND_SURVEILLANCE'),
    Type.Literal('SECURITY_AND_SURVEILLANCE_EQUIPMENT'),
    Type.Literal('SECURITY_BROKERS_AND_DEALERS'),
    Type.Literal('SEMINARS'),
    Type.Literal('SERVICE_STATIONS'),
    Type.Literal('SERVICES'),
    Type.Literal('SEWING_NEEDLEWORK_FABRIC_AND_PIECE_GOODS_STORES'),
    Type.Literal('SHIPPING_AND_PACKING'),
    Type.Literal('SHOE_REPAIR_HAT_CLEANING'),
    Type.Literal('SHOE_STORES'),
    Type.Literal('SHOES'),
    Type.Literal('SNOWMOBILE_DEALERS'),
    Type.Literal('SOFTWARE'),
    Type.Literal('SPECIALTY_AND_MISC._FOOD_STORES'),
    Type.Literal('SPECIALTY_CLEANING_POLISHING_AND_SANITATION_PREPARATIONS'),
    Type.Literal('SPECIALTY_OR_RARE_PETS'),
    Type.Literal('SPORT_GAMES_AND_TOYS'),
    Type.Literal('SPORTING_AND_RECREATIONAL_CAMPS'),
    Type.Literal('SPORTING_GOODS'),
    Type.Literal('SPORTS_AND_OUTDOORS'),
    Type.Literal('SPORTS_AND_RECREATION'),
    Type.Literal('STAMP_AND_COIN'),
    Type.Literal('STATIONARY_PRINTING_AND_WRITING_PAPER'),
    Type.Literal('STENOGRAPHIC_AND_SECRETARIAL_SUPPORT_SERVICES'),
    Type.Literal('STOCKS_BONDS_SECURITIES_AND_RELATED_CERTIFICATES'),
    Type.Literal('STORED_VALUE_CARDS'),
    Type.Literal('SUPPLIES'),
    Type.Literal('SUPPLIES_AND_TOYS'),
    Type.Literal('SURVEILLANCE_EQUIPMENT'),
    Type.Literal('SWIMMING_POOLS_AND_SPAS'),
    Type.Literal('SWIMMING_POOLS_SALES_SUPPLIES_SERVICES'),
    Type.Literal('TAILORS_AND_ALTERATIONS'),
    Type.Literal('TAX_PAYMENTS'),
    Type.Literal('TAX_PAYMENTS_GOVERNMENT_AGENCIES'),
    Type.Literal('TAXICABS_AND_LIMOUSINES'),
    Type.Literal('TELECOMMUNICATION_SERVICES'),
    Type.Literal('TELEPHONE_CARDS'),
    Type.Literal('TELEPHONE_EQUIPMENT'),
    Type.Literal('TELEPHONE_SERVICES'),
    Type.Literal('THEATER'),
    Type.Literal('TIRE_RETREADING_AND_REPAIR'),
    Type.Literal('TOLL_OR_BRIDGE_FEES'),
    Type.Literal('TOOLS_AND_EQUIPMENT'),
    Type.Literal('TOURIST_ATTRACTIONS_AND_EXHIBITS'),
    Type.Literal('TOWING_SERVICE'),
    Type.Literal('TOYS_AND_GAMES'),
    Type.Literal('TRADE_AND_VOCATIONAL_SCHOOLS'),
    Type.Literal('TRADEMARK_INFRINGEMENT'),
    Type.Literal('TRAILER_PARKS_AND_CAMPGROUNDS'),
    Type.Literal('TRAINING_SERVICES'),
    Type.Literal('TRANSPORTATION_SERVICES'),
    Type.Literal('TRAVEL'),
    Type.Literal('TRUCK_AND_UTILITY_TRAILER_RENTALS'),
    Type.Literal('TRUCK_STOP'),
    Type.Literal('TYPESETTING_PLATE_MAKING_AND_RELATED_SERVICES'),
    Type.Literal('USED_MERCHANDISE_AND_SECONDHAND_STORES'),
    Type.Literal('USED_PARTS_MOTOR_VEHICLE'),
    Type.Literal('UTILITIES'),
    Type.Literal('UTILITIES_ELECTRIC_GAS_WATER_SANITARY'),
    Type.Literal('VARIETY_STORES'),
    Type.Literal('VEHICLE_SALES'),
    Type.Literal('VEHICLE_SERVICE_AND_ACCESSORIES'),
    Type.Literal('VIDEO_EQUIPMENT'),
    Type.Literal('VIDEO_GAME_ARCADES_ESTABLISH'),
    Type.Literal('VIDEO_GAMES_AND_SYSTEMS'),
    Type.Literal('VIDEO_TAPE_RENTAL_STORES'),
    Type.Literal('VINTAGE_AND_COLLECTIBLE_VEHICLES'),
    Type.Literal('VINTAGE_AND_COLLECTIBLES'),
    Type.Literal('VITAMINS_AND_SUPPLEMENTS'),
    Type.Literal('VOCATIONAL_AND_TRADE_SCHOOLS'),
    Type.Literal('WATCH_CLOCK_AND_JEWELRY_REPAIR'),
    Type.Literal('WEB_HOSTING_AND_DESIGN'),
    Type.Literal('WELDING_REPAIR'),
    Type.Literal('WHOLESALE_CLUBS'),
    Type.Literal('WHOLESALE_FLORIST_SUPPLIERS'),
    Type.Literal('WHOLESALE_PRESCRIPTION_DRUGS'),
    Type.Literal('WILDLIFE_PRODUCTS'),
    Type.Literal('WIRE_TRANSFER'),
    Type.Literal('WIRE_TRANSFER_AND_MONEY_ORDER'),
    Type.Literal('WOMEN_ACCESSORY_SPECIALITY'),
    Type.Literal('WOMEN_CLOTHING'),
  ],
  { ref: 'product_category', description: 'The product category.' },
)

export type ProductCategory = Static<typeof ProductCategorySchema>

export const ProductSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ minLength: 6, maxLength: 50, description: 'The ID of the product.' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 127, description: 'The product name.' }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('PHYSICAL'), Type.Literal('DIGITAL'), Type.Literal('SERVICE')], {
        description:
          'The product type. Indicates whether the product is physical or digital goods, or a service.',
        default: 'PHYSICAL',
      }),
    ),
    category: Type.Optional(ProductCategorySchema),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The image URL for the product.',
      }),
    ),
    home_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The home page URL for the product.',
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    update_time: Type.Optional(DateTimeSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'product', description: 'The product details.' },
)

export type Product = Static<typeof ProductSchema>

export const ProductCollectionElementSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 50,
        description: 'The ID of the product.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 127, description: 'The product name.' }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'product_collection_element',
    description: 'The details for a product in the collection response.',
  },
)

export type ProductCollectionElement = Static<typeof ProductCollectionElementSchema>

export const ProductCollectionElementListSchema = Type.Array(ProductCollectionElementSchema, {
  ref: 'product_collection_element_list',
  minItems: 1,
  maxItems: 32767,
  description: 'An array of products.',
})

export type ProductCollectionElementList = Static<typeof ProductCollectionElementListSchema>

export const ProductCollectionSchema = Type.Object(
  {
    products: Type.Optional(ProductCollectionElementListSchema),
    total_items: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'product_collection', description: 'The list of products, with details.' },
)

export type ProductCollection = Static<typeof ProductCollectionSchema>

export const ProductRequestPOSTSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 50,
        description:
          'The ID of the product. You can specify the SKU for the product. If you omit the ID, the system generates it. System-generated IDs have the `PROD-` prefix.',
      }),
    ),
    name: Type.String({ minLength: 1, maxLength: 127, description: 'The product name.' }),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 256, description: 'The product description.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('PHYSICAL'), Type.Literal('DIGITAL'), Type.Literal('SERVICE')], {
        description:
          'The product type. Indicates whether the product is physical or digital goods, or a service.',
        default: 'PHYSICAL',
      }),
    ),
    category: Type.Optional(ProductCategorySchema),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The image URL for the product.',
      }),
    ),
    home_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The home page URL for the product.',
      }),
    ),
  },
  { ref: 'product_request_POST', description: 'The create product request details.' },
)

export type ProductRequestPOST = Static<typeof ProductRequestPOSTSchema>

export const ProductsCreate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('Input identifier must not use system prefix(PROD-).'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MIN_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too short.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'products.create-400' },
)

export type ProductsCreate400 = Static<typeof ProductsCreate400Schema>

export const ProductsPatch400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: Type.Optional(
              Type.Literal('The specified patch operation not supported for this field.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PATCH_PATH')),
            description: Type.Optional(Type.Literal('The specified field cannot be patched.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'products.patch-400' },
)

export type ProductsPatch400 = Static<typeof ProductsPatch400Schema>

export const ProductsPatch422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('DUPLICATE_RESOURCE_IDENTIFIER')),
            description: Type.Optional(Type.Literal('Identifier must be unique.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'products.patch-422' },
)

export type ProductsPatch422 = Static<typeof ProductsPatch422Schema>

export const PreferParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'return=minimal' }))),
)
export const PaypalRequestIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 20,
          () => 'must be <= 20',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100000,
          () => 'must be <= 100000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ProductIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDefaultSchema)) } },
}
