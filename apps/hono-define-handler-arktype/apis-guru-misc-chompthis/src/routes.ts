import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BrandedFoodObjectSchema = type({
  'items?': type(
    type({
      'allergens?': type('string[]').describe(
        'An array of ingredients in this item that may cause allergic reactions in people',
      ),
      'barcode?': type('string').describe('EAN/UPC barcode'),
      'brand?': type('string').describe('The brand name that owns this item'),
      'brand_list?': type('string[]').describe(
        'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
      ),
      'categories?': type(type('string').describe('An array of categories for this item')).array(),
      'countries?': type('string[]').describe('An array of countries where this item is sold'),
      'country_details?': type({
        'english_speaking?': type('number.integer').describe(
          "The number of countries where English is the country's primary language",
        ),
        'non_english_speaking?': type('number.integer').describe(
          "The number of countries where English is not the country's primary language",
        ),
      }).describe(
        'An object containing additional information on the countries where this item is found',
      ),
      'description?': type('string').describe('A description of this item'),
      'diet_flags?': type(
        type({
          'compatibility_description?': type('string').describe(
            'A description of how we graded this ingredient for compatibility with the diet',
          ),
          'compatibility_level?': type('number.integer').describe(
            'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
          ),
          'diet_label?': type('string').describe(
            'Name of the diet with which this ingredient may not be compatible',
          ),
          'ingredient?': type('string').describe('Ingredient name'),
          'ingredient_description?': type('string').describe('Description of the ingredient'),
          'is_allergen?': type('boolean').describe(
            'Boolean representing if the ingredient is a known allergen',
          ),
          'is_compatible?': type('string').describe(
            'A description of if we believe this ingredient is compatible with the diet',
          ),
        }).describe(
          'An object containing information on an individual ingredient that was flagged as potentially not being compatible with a certain diet',
        ),
      )
        .array()
        .describe(
          'An array of ingredient objects that were flagged while grading this item for compatibility with each diet',
        ),
      'diet_labels?': type({
        'gluten_free?': type({
          'compatibility_level?': type('number.integer').describe(
            'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
          ),
          'confidence?': type('number.integer').describe(
            'Boolean that indicates if we are confident in how this item is graded for this diet',
          ),
          'confidence_description?': type('string').describe(
            'Description of our confidence that this item was graded correctly',
          ),
          'is_compatible?': type('boolean').describe(
            'Boolean describing if this item is compatible with this diet',
          ),
          'name?': type('string').describe('Diet name'),
        }).describe(
          "An object containing information on this item's compatibility with Gluten Free diets",
        ),
        'vegan?': type({
          'compatibility_level?': type('number.integer').describe(
            'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
          ),
          'confidence?': type('number.integer').describe(
            'Boolean that indicates if we are confident in how this item is graded for this diet',
          ),
          'confidence_description?': type('string').describe(
            'Description of our confidence that this item was graded correctly',
          ),
          'is_compatible?': type('boolean').describe(
            'Boolean describing if this item is compatible with this diet',
          ),
          'name?': type('string').describe('Diet name'),
        }).describe(
          "An object containing information on this item's compatibility with the Vegan diets",
        ),
        'vegetarian?': type({
          'compatibility_level?': type('number.integer').describe(
            'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
          ),
          'confidence?': type('number.integer').describe(
            'Boolean that indicates if we are confident in how this item is graded for this diet',
          ),
          'confidence_description?': type('string').describe(
            'Description of our confidence that this item was graded correctly',
          ),
          'is_compatible?': type('boolean').describe(
            'Boolean describing if this item is compatible with this diet',
          ),
          'name?': type('string').describe('Diet name'),
        }).describe(
          "An object containing information on this item's compatibility with Vegetarian diets",
        ),
      }).describe("An object containing this item's compatibility grades for each supported diet"),
      'has_english_ingredients?': type('boolean').describe(
        'A boolean indicating if we have English ingredients for this item',
      ),
      'ingredient_list?': type('string[]').describe("An array of this item's ingredients"),
      'ingredients?': type('string').describe(
        "This food item's ingredients from greatest quantity to least",
      ),
      'keywords?': type('string[]').describe(
        'An array of keywords that can be used to describe this item',
      ),
      'minerals?': type('string[]').describe('An array of minerals that this item contains'),
      'name?': type('string').describe(
        'Item name as provided by brand owner or as shown on packaging',
      ),
      'nutrients?': type(
        type({
          'data_points?': type('number.integer').describe(
            'Number of observations on which the value is based',
          ),
          'description?': type('string').describe('Description of the nutrient source'),
          'measurement_unit?': type('string').describe(
            'The unit used for the measure of this nutrient',
          ),
          'name?': type('string').describe('Nutrient name'),
          'per_100g?': type('number').describe('Amount of the nutrient per 100g of food'),
          'rank?': type('number.integer').describe('Nutrient rank'),
        }).describe(
          'An object containing information for a specific nutrient found in this food item',
        ),
      )
        .array()
        .describe('An array containing nutrient informatio objects for this food item'),
      'package?': type({
        'quantity?': type('number.integer').describe('Package quantity'),
        'size?': type('string').describe('Package size'),
      }).describe('An object containing basic packaging information about this item'),
      'packaging_photos?': type({
        'front?': type({
          'display?': type('string').describe(
            "Full-sized photo of the front of this item's packaging",
          ),
          'small?': type('string').describe("Small photo of the front of this item's packaging"),
          'thumb?': type('string').describe(
            "Thumbnail photo of the front of this item's packaging",
          ),
        }).describe("An object containing photos of the front of this item's packaging"),
        'ingredients?': type({
          'display?': type('string').describe(
            "Full-sized photo of the ingredients on this item's packaging",
          ),
          'small?': type('string').describe(
            "Small photo of the ingredients on this item's packaging",
          ),
          'thumb?': type('string').describe(
            "Thumbnail photo of the ingredients on this item's packaging",
          ),
        }).describe("An object containing photos of the ingredients on this item's packaging"),
        'nutrition?': type({
          'display?': type('string').describe("Full-sized photo of this item's nutrition label"),
          'small?': type('string').describe("Small photo of this item's nutrition label"),
          'thumb?': type('string').describe("Thumbnail photo of this item's nutrition label"),
        }).describe("An object containing photos of this item's nutrition label"),
      }).describe("A object containing a collection of photos of this item's packaging"),
      'palm_oil_ingredients?': type('string[]').describe(
        'An array of ingredients made from palm oil',
      ),
      'serving?': type({
        'measurement_unit?': type('string').describe(
          'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
        ),
        'size?': type('string').describe('Serving size'),
        'size_fulltext?': type('string').describe('Serving size description'),
      }).describe('An object containing serving information for this item'),
      'traces?': type('string[]').describe(
        'An array of trace ingredients that may be found in this item',
      ),
      'vitamins?': type('string[]').describe('An array of vitamins that are found in this item'),
    }).describe('An object containing information for this specific item.'),
  )
    .array()
    .describe('An array containing an object for each individual item returned by your API call.'),
}).describe(
  'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
)

export type BrandedFoodObject = typeof BrandedFoodObjectSchema.infer

export const IngredientObjectSchema = type({
  'items?': type(
    type({
      'calorie_conversion_factor?': type({
        'carbohydrate_value?': type('number').describe(
          'The multiplication factor for carbohydrates',
        ),
        'fat_value?': type('number').describe('The multiplication factor for fat'),
        'protein_value?': type('number').describe('The multiplication factor for protein'),
      }).describe(
        'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
      ),
      'categories?': type(type('string').describe('An array of categories for this item')).array(),
      'common_name?': type('string').describe(
        'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
      ),
      'components?': type(
        type({
          'data_points?': type('number.integer').describe(
            'The number of obersvations on which the measure is based',
          ),
          'gram_weight?': type('number').describe('The weight of the component in grams'),
          'is_refuse?': type('boolean').describe(
            'Whether the component is refuse, i.e. not edible',
          ),
          'name?': type('string').describe('The kind of component, e.g. bone'),
          'pct_weight?': type('number').describe(
            'The weight of the component as a percentage of the total weight of the food',
          ),
        }).describe('An object containing information on a specific component of this food item'),
      )
        .array()
        .describe(
          'An array of objects containing the constituent parts of a food (e.g. bone is a component of meat)',
        ),
      'footnote?': type('string').describe(
        'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
      ),
      'name?': type('string').describe(
        'Item name as provided by brand owner or as shown on packaging',
      ),
      'nutrients?': type(
        type({
          'data_points?': type('number.integer').describe(
            'Number of observations on which the value is based',
          ),
          'description?': type('string').describe('Description of the nutrient source'),
          'footnote?': type('string').describe(
            'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
          ),
          'max?': type('number').describe('Maximum nutrient value'),
          'measurement_unit?': type('string').describe(
            'The unit used for the measure of this nutrient',
          ),
          'median?': type('number').describe('Median nutrient value'),
          'min?': type('number').describe('Minimum nutrient value'),
          'name?': type('string').describe('Nutrient name'),
          'per_100g?': type('number').describe('Amount of the nutrient per 100g of food'),
          'rank?': type('number.integer').describe('Nutrient rank'),
        }).describe(
          'An object containing information for a specific nutrient found in this food item',
        ),
      )
        .array()
        .describe('An array containing nutrient informatio objects for this food item'),
      'portions?': type(
        type({
          'data_points?': type('number.integer').describe(
            'The number of observations on which the measure is based',
          ),
          'description?': type('string').describe(
            'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
          ),
          'footnote?': type('string').describe(
            'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
          ),
          'gram_weight?': type('number').describe('The weight of the measure in grams'),
          'measurement_unit?': type('string').describe(
            'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
          ),
          'modifier?': type('string').describe(
            'Qualifier of the measure (e.g. related to food shape or form) (e.g. melted, crushed, diced)',
          ),
        }).describe(
          'An object containing information on a specific food portion found in this item',
        ),
      )
        .array()
        .describe(
          'An array of objects containing information on discrete amounts of a food found in this item',
        ),
      'protein_conversion_factor?': type('number').describe(
        'The multiplication factor used to calculate protein from nitrogen',
      ),
      'score?': type('string').describe(
        "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
      ),
      'search_term?': type('string').describe('The original search term that found this food item'),
    }).describe('An object containing information for this specific item.'),
  )
    .array()
    .describe('An array containing an object for each individual item returned by your API call.'),
}).describe(
  'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
)

export type IngredientObject = typeof IngredientObjectSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const _200BrandedResponseResponse = {
  content: { 'application/json': { schema: BrandedFoodObjectSchema } },
  description: '**Valid** - Will return an object containing any matching foods. \n',
}
export const _200IngredientResponseResponse = {
  content: { 'application/json': { schema: IngredientObjectSchema } },
  description: '**Valid** - Will return an object containing any matching ingredient foods. \n',
}
export const _400ErrorResponse = {
  description: '**Validation error** - Invalid parameters or request.\n',
}
export const _401ErrorResponse = {
  description:
    '**Unauthorized** - Invalid API key, unauthorized access, or usage limits exceeded. ***[More information &raquo;](https://desk.zoho.com/portal/chompthis/kb/articles/what-is-a-rate-limit)***\n',
}
export const _404ErrorResponse = { description: '**Not found** - No food items were found.\n' }
export const _500ErrorResponse = {
  description:
    '**Server error** - Internal server error, request failed, or base error. *Please **[contact us](https://chompthis.com/api/ticket-new.php)** if you see this.*\n',
}

export const getFoodBrandedBarcodePhpHandler = defineHandler({
  query: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': BrandedFoodObjectSchema['~standard'] },
})

export const getFoodBrandedNamePhpHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BrandedFoodObjectSchema['~standard'] },
})

export const getFoodBrandedSearchPhpHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BrandedFoodObjectSchema['~standard'] },
})

export const getFoodIngredientSearchPhpHandler = defineHandler({
  query: {
    '~standard': type({
      find: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3'),
    })['~standard'],
  },
  response: { '~standard': IngredientObjectSchema['~standard'] },
})
