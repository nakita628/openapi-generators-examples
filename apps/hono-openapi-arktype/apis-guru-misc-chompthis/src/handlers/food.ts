import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  _200BrandedResponseResponse,
  _200IngredientResponseResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _404ErrorResponse,
  _500ErrorResponse,
} from '../components'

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
    validator('query', type({ code: 'string' })),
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
      type({
        name: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        'allergen?': 'string',
        'brand?': 'string',
        'category?': 'string',
        'country?': 'string',
        'diet?': "'Vegan' | 'Vegetarian' | 'Gluten Free'",
        'ingredient?': 'string',
        'keyword?': 'string',
        'mineral?': 'string',
        'nutrient?': 'string',
        'palm_oil?': 'string',
        'trace?': 'string',
        'vitamin?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        find: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
