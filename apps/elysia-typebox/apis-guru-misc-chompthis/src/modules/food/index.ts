import { Elysia, t } from 'elysia'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../../components/schemas'
import { FoodModel } from './model'

export const food = new Elysia()
  .model({ BrandedFoodObject: BrandedFoodObjectSchema, IngredientObject: IngredientObjectSchema })
  .get('/food/branded/barcode.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodBrandedBarcodePhpQuery,
    response: {
      200: 'BrandedFoodObject',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get a branded food item using a barcode',
      description:
        "## Get data for a branded food using the food's UPC/EAN barcode.\n\n**Example** \n> ```https://chompthis.com/api/v2/food/branded/barcode.php?api_key=API_KEY&code=CODE```\n\n**Tips**\n  * Read our **[Knowledge Base article](https://desk.zoho.com/portal/chompthis/kb/articles/im-having-trouble-getting-matches-for-barcodes-what-can-id-do)** for helpful tips and tricks.\n",
      operationId: 'getFoodBrandedBarcode.php',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/food/branded/name.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodBrandedNamePhpQuery,
    response: {
      200: 'BrandedFoodObject',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get a branded food item by name',
      description:
        "## Search for branded food items by name.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/name.php?api_key=API_KEY&name=NAME```\n\n**Tips**\n  * Get started by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      operationId: 'getFoodBrandedName.php',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/food/branded/search.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodBrandedSearchPhpQuery,
    response: {
      200: 'BrandedFoodObject',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get data for branded food items using various search parameters',
      description:
        "## Search for branded food items using various parameters.\n\n**Example**\n> ```https://chompthis.com/api/v2/food/branded/search.php?api_key=API_KEY&brand=BRAND&country=COUNTRY&page=1```\n\n**Tips** \n  * Get started by using the **[Query Builder](https://chompthis.com/api/build.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      operationId: 'getFoodBrandedSearch.php',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/food/ingredient/search.php', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodIngredientSearchPhpQuery,
    response: {
      200: 'IngredientObject',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get raw/generic food ingredient item(s)',
      description:
        "## Get data for a specific ingredient or a specific set of ingredients.\n\n**Example #1: Single Ingredient**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli```\n\n**Example #2: Set of Ingredients**\n> ```https://chompthis.com/api/v2/ingredient/search.php?api_key=API_KEY&find=raw broccoli,mashed potatoes,chicken drumstick```\n\n**Tips**\n  * Expose ingredient endpoints by using our **[food lookup tool](https://chompthis.com/api/lookup.php)**.\n\n> This API endpoint is only available to Standard and Premium API subscribers. Please consider upgrading your subscription if you are subscribed to the Limited plan. **[Read this](https://desk.zoho.com/portal/chompthis/kb/articles/can-i-upgrade-downgrade-my-subscription)** if you aren't sure how to upgrade your subscription.\n",
      operationId: 'getFoodIngredientSearch.php',
      security: [{ ApiKeyAuth: [] }],
    },
  })
