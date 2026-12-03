import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _200BrandedResponseResponse,
  _200IngredientResponseResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _404ErrorResponse,
  _500ErrorResponse,
} from '../components'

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

export const foodHandler = new Hono()
  .get(
    '/food/branded/barcode.php',
    describeRoute({
      description:
        "## Get data for a branded food using the food's UPC/EAN barcode.\n\n**Example** \n> ```https://chompthis.com/api/v2/food/branded/barcode.php?api_key=API_KEY&code=CODE```\n\n**Tips**\n  * Read our **[Knowledge Base article](https://desk.zoho.com/portal/chompthis/kb/articles/im-having-trouble-getting-matches-for-barcodes-what-can-id-do)** for helpful tips and tricks.\n",
      responses: {
        '200': _200BrandedResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '404': _404ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get a branded food item using a barcode',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ code: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/name.php',
    describeRoute({
      description:
        "## Search for branded food items by name.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/name.php?api_key=API_KEY&name=NAME```\n\n**Tips**\n  * Get started by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      responses: {
        '200': _200BrandedResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '404': _404ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get a branded food item by name',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          limit: Type.Optional(
            Type.Union([
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/search.php',
    describeRoute({
      description:
        "## Search for branded food items using various parameters.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/search.php?api_key=API_KEY&brand=BRAND&country=COUNTRY&page=1```\n\n**Tips** \n  * Get started by using the **[Query Builder](https://chompthis.com/api/build.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      responses: {
        '200': _200BrandedResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '404': _404ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get data for branded food items using various search parameters',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allergen: Type.Optional(Type.String()),
          brand: Type.Optional(Type.String()),
          category: Type.Optional(Type.String()),
          country: Type.Optional(Type.String()),
          diet: Type.Optional(
            Type.Union([
              Type.Literal('Vegan'),
              Type.Literal('Vegetarian'),
              Type.Literal('Gluten Free'),
            ]),
          ),
          ingredient: Type.Optional(Type.String()),
          keyword: Type.Optional(Type.String()),
          mineral: Type.Optional(Type.String()),
          nutrient: Type.Optional(Type.String()),
          palm_oil: Type.Optional(Type.String()),
          trace: Type.Optional(Type.String()),
          vitamin: Type.Optional(Type.String()),
          limit: Type.Optional(
            Type.Union([
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredient/search.php',
    describeRoute({
      description:
        "## Get data for a specific ingredient or a specific set of ingredients.\n\n**Example #1: Single Ingredient**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli```\n\n**Example #2: Set of Ingredients**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli,mashed potatoes,chicken drumstick```\n\n**Tips**\n  * Expose ingredient endpoints by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      responses: {
        '200': _200IngredientResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '404': _404ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get raw/generic food ingredient item(s)',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          find: Type.String(),
          limit: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
