import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ code: z.string() })),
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
      z.object({
        name: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
            ]),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        allergen: z.string().exactOptional(),
        brand: z.string().exactOptional(),
        category: z.string().exactOptional(),
        country: z.string().exactOptional(),
        diet: z.enum(['Vegan', 'Vegetarian', 'Gluten Free']).exactOptional(),
        ingredient: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        mineral: z.string().exactOptional(),
        nutrient: z.string().exactOptional(),
        palm_oil: z.string().exactOptional(),
        trace: z.string().exactOptional(),
        vitamin: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
            ]),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        find: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
