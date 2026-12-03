import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BrandedFoodObjectSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            allergens: z
              .array(z.string())
              .meta({
                description:
                  'An array of ingredients in this item that may cause allergic reactions in people',
              })
              .exactOptional(),
            barcode: z.string().meta({ description: 'EAN/UPC barcode' }).exactOptional(),
            brand: z
              .string()
              .meta({ description: 'The brand name that owns this item' })
              .exactOptional(),
            brand_list: z
              .array(z.string())
              .meta({
                description:
                  'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
              })
              .exactOptional(),
            categories: z
              .array(z.string().meta({ description: 'An array of categories for this item' }))
              .exactOptional(),
            countries: z
              .array(z.string())
              .meta({ description: 'An array of countries where this item is sold' })
              .exactOptional(),
            country_details: z
              .object({
                english_speaking: z
                  .int()
                  .meta({
                    description:
                      "The number of countries where English is the country's primary language",
                  })
                  .exactOptional(),
                non_english_speaking: z
                  .int()
                  .meta({
                    description:
                      "The number of countries where English is not the country's primary language",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object containing additional information on the countries where this item is found',
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'A description of this item' })
              .exactOptional(),
            diet_flags: z
              .array(
                z
                  .object({
                    compatibility_description: z
                      .string()
                      .meta({
                        description:
                          'A description of how we graded this ingredient for compatibility with the diet',
                      })
                      .exactOptional(),
                    compatibility_level: z
                      .int()
                      .meta({
                        description:
                          'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
                      })
                      .exactOptional(),
                    diet_label: z
                      .string()
                      .meta({
                        description:
                          'Name of the diet with which this ingredient may not be compatible',
                      })
                      .exactOptional(),
                    ingredient: z.string().meta({ description: 'Ingredient name' }).exactOptional(),
                    ingredient_description: z
                      .string()
                      .meta({ description: 'Description of the ingredient' })
                      .exactOptional(),
                    is_allergen: z
                      .boolean()
                      .meta({
                        description: 'Boolean representing if the ingredient is a known allergen',
                      })
                      .exactOptional(),
                    is_compatible: z
                      .string()
                      .meta({
                        description:
                          'A description of if we believe this ingredient is compatible with the diet',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object containing information on an individual ingredient that was flagged as potentially not being compatible with a certain diet',
                  }),
              )
              .meta({
                description:
                  'An array of ingredient objects that were flagged while grading this item for compatibility with each diet',
              })
              .exactOptional(),
            diet_labels: z
              .object({
                gluten_free: z
                  .object({
                    compatibility_level: z
                      .int()
                      .meta({
                        description:
                          'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                      })
                      .exactOptional(),
                    confidence: z
                      .int()
                      .meta({
                        description:
                          'Boolean that indicates if we are confident in how this item is graded for this diet',
                      })
                      .exactOptional(),
                    confidence_description: z
                      .string()
                      .meta({
                        description:
                          'Description of our confidence that this item was graded correctly',
                      })
                      .exactOptional(),
                    is_compatible: z
                      .boolean()
                      .meta({
                        description: 'Boolean describing if this item is compatible with this diet',
                      })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Diet name' }).exactOptional(),
                  })
                  .meta({
                    description:
                      "An object containing information on this item's compatibility with Gluten Free diets",
                  })
                  .exactOptional(),
                vegan: z
                  .object({
                    compatibility_level: z
                      .int()
                      .meta({
                        description:
                          'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                      })
                      .exactOptional(),
                    confidence: z
                      .int()
                      .meta({
                        description:
                          'Boolean that indicates if we are confident in how this item is graded for this diet',
                      })
                      .exactOptional(),
                    confidence_description: z
                      .string()
                      .meta({
                        description:
                          'Description of our confidence that this item was graded correctly',
                      })
                      .exactOptional(),
                    is_compatible: z
                      .boolean()
                      .meta({
                        description: 'Boolean describing if this item is compatible with this diet',
                      })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Diet name' }).exactOptional(),
                  })
                  .meta({
                    description:
                      "An object containing information on this item's compatibility with the Vegan diets",
                  })
                  .exactOptional(),
                vegetarian: z
                  .object({
                    compatibility_level: z
                      .int()
                      .meta({
                        description:
                          'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                      })
                      .exactOptional(),
                    confidence: z
                      .int()
                      .meta({
                        description:
                          'Boolean that indicates if we are confident in how this item is graded for this diet',
                      })
                      .exactOptional(),
                    confidence_description: z
                      .string()
                      .meta({
                        description:
                          'Description of our confidence that this item was graded correctly',
                      })
                      .exactOptional(),
                    is_compatible: z
                      .boolean()
                      .meta({
                        description: 'Boolean describing if this item is compatible with this diet',
                      })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Diet name' }).exactOptional(),
                  })
                  .meta({
                    description:
                      "An object containing information on this item's compatibility with Vegetarian diets",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "An object containing this item's compatibility grades for each supported diet",
              })
              .exactOptional(),
            has_english_ingredients: z
              .boolean()
              .meta({
                description: 'A boolean indicating if we have English ingredients for this item',
              })
              .exactOptional(),
            ingredient_list: z
              .array(z.string())
              .meta({ description: "An array of this item's ingredients" })
              .exactOptional(),
            ingredients: z
              .string()
              .meta({ description: "This food item's ingredients from greatest quantity to least" })
              .exactOptional(),
            keywords: z
              .array(z.string())
              .meta({ description: 'An array of keywords that can be used to describe this item' })
              .exactOptional(),
            minerals: z
              .array(z.string())
              .meta({ description: 'An array of minerals that this item contains' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Item name as provided by brand owner or as shown on packaging',
              })
              .exactOptional(),
            nutrients: z
              .array(
                z
                  .object({
                    data_points: z
                      .int()
                      .meta({ description: 'Number of observations on which the value is based' })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Description of the nutrient source' })
                      .exactOptional(),
                    measurement_unit: z
                      .string()
                      .meta({ description: 'The unit used for the measure of this nutrient' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Nutrient name' }).exactOptional(),
                    per_100g: z
                      .number()
                      .meta({ description: 'Amount of the nutrient per 100g of food' })
                      .exactOptional(),
                    rank: z.int().meta({ description: 'Nutrient rank' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'An object containing information for a specific nutrient found in this food item',
                  }),
              )
              .meta({
                description: 'An array containing nutrient informatio objects for this food item',
              })
              .exactOptional(),
            package: z
              .object({
                quantity: z.int().meta({ description: 'Package quantity' }).exactOptional(),
                size: z.string().meta({ description: 'Package size' }).exactOptional(),
              })
              .meta({
                description: 'An object containing basic packaging information about this item',
              })
              .exactOptional(),
            packaging_photos: z
              .object({
                front: z
                  .object({
                    display: z
                      .string()
                      .meta({
                        description: "Full-sized photo of the front of this item's packaging",
                      })
                      .exactOptional(),
                    small: z
                      .string()
                      .meta({ description: "Small photo of the front of this item's packaging" })
                      .exactOptional(),
                    thumb: z
                      .string()
                      .meta({
                        description: "Thumbnail photo of the front of this item's packaging",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "An object containing photos of the front of this item's packaging",
                  })
                  .exactOptional(),
                ingredients: z
                  .object({
                    display: z
                      .string()
                      .meta({
                        description: "Full-sized photo of the ingredients on this item's packaging",
                      })
                      .exactOptional(),
                    small: z
                      .string()
                      .meta({
                        description: "Small photo of the ingredients on this item's packaging",
                      })
                      .exactOptional(),
                    thumb: z
                      .string()
                      .meta({
                        description: "Thumbnail photo of the ingredients on this item's packaging",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "An object containing photos of the ingredients on this item's packaging",
                  })
                  .exactOptional(),
                nutrition: z
                  .object({
                    display: z
                      .string()
                      .meta({ description: "Full-sized photo of this item's nutrition label" })
                      .exactOptional(),
                    small: z
                      .string()
                      .meta({ description: "Small photo of this item's nutrition label" })
                      .exactOptional(),
                    thumb: z
                      .string()
                      .meta({ description: "Thumbnail photo of this item's nutrition label" })
                      .exactOptional(),
                  })
                  .meta({
                    description: "An object containing photos of this item's nutrition label",
                  })
                  .exactOptional(),
              })
              .meta({
                description: "A object containing a collection of photos of this item's packaging",
              })
              .exactOptional(),
            palm_oil_ingredients: z
              .array(z.string())
              .meta({ description: 'An array of ingredients made from palm oil' })
              .exactOptional(),
            serving: z
              .object({
                measurement_unit: z
                  .string()
                  .meta({
                    description:
                      'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
                  })
                  .exactOptional(),
                size: z.string().meta({ description: 'Serving size' }).exactOptional(),
                size_fulltext: z
                  .string()
                  .meta({ description: 'Serving size description' })
                  .exactOptional(),
              })
              .meta({ description: 'An object containing serving information for this item' })
              .exactOptional(),
            traces: z
              .array(z.string())
              .meta({ description: 'An array of trace ingredients that may be found in this item' })
              .exactOptional(),
            vitamins: z
              .array(z.string())
              .meta({ description: 'An array of vitamins that are found in this item' })
              .exactOptional(),
          })
          .meta({ description: 'An object containing information for this specific item.' }),
      )
      .meta({
        description:
          'An array containing an object for each individual item returned by your API call.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  })

export type BrandedFoodObject = z.infer<typeof BrandedFoodObjectSchema>

export const IngredientObjectSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            calorie_conversion_factor: z
              .object({
                carbohydrate_value: z
                  .number()
                  .meta({ description: 'The multiplication factor for carbohydrates' })
                  .exactOptional(),
                fat_value: z
                  .number()
                  .meta({ description: 'The multiplication factor for fat' })
                  .exactOptional(),
                protein_value: z
                  .number()
                  .meta({ description: 'The multiplication factor for protein' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
              })
              .exactOptional(),
            categories: z
              .array(z.string().meta({ description: 'An array of categories for this item' }))
              .exactOptional(),
            common_name: z
              .string()
              .meta({
                description:
                  'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
              })
              .exactOptional(),
            components: z
              .array(
                z
                  .object({
                    data_points: z
                      .int()
                      .meta({
                        description: 'The number of obersvations on which the measure is based',
                      })
                      .exactOptional(),
                    gram_weight: z
                      .number()
                      .meta({ description: 'The weight of the component in grams' })
                      .exactOptional(),
                    is_refuse: z
                      .boolean()
                      .meta({ description: 'Whether the component is refuse, i.e. not edible' })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The kind of component, e.g. bone' })
                      .exactOptional(),
                    pct_weight: z
                      .number()
                      .meta({
                        description:
                          'The weight of the component as a percentage of the total weight of the food',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object containing information on a specific component of this food item',
                  }),
              )
              .meta({
                description:
                  'An array of objects containing the constituent parts of a food (e.g. bone is a component of meat)',
              })
              .exactOptional(),
            footnote: z
              .string()
              .meta({
                description:
                  'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description: 'Item name as provided by brand owner or as shown on packaging',
              })
              .exactOptional(),
            nutrients: z
              .array(
                z
                  .object({
                    data_points: z
                      .int()
                      .meta({ description: 'Number of observations on which the value is based' })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Description of the nutrient source' })
                      .exactOptional(),
                    footnote: z
                      .string()
                      .meta({
                        description:
                          'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
                      })
                      .exactOptional(),
                    max: z.number().meta({ description: 'Maximum nutrient value' }).exactOptional(),
                    measurement_unit: z
                      .string()
                      .meta({ description: 'The unit used for the measure of this nutrient' })
                      .exactOptional(),
                    median: z
                      .number()
                      .meta({ description: 'Median nutrient value' })
                      .exactOptional(),
                    min: z.number().meta({ description: 'Minimum nutrient value' }).exactOptional(),
                    name: z.string().meta({ description: 'Nutrient name' }).exactOptional(),
                    per_100g: z
                      .number()
                      .meta({ description: 'Amount of the nutrient per 100g of food' })
                      .exactOptional(),
                    rank: z.int().meta({ description: 'Nutrient rank' }).exactOptional(),
                  })
                  .meta({
                    description:
                      'An object containing information for a specific nutrient found in this food item',
                  }),
              )
              .meta({
                description: 'An array containing nutrient informatio objects for this food item',
              })
              .exactOptional(),
            portions: z
              .array(
                z
                  .object({
                    data_points: z
                      .int()
                      .meta({
                        description: 'The number of observations on which the measure is based',
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({
                        description:
                          'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
                      })
                      .exactOptional(),
                    footnote: z
                      .string()
                      .meta({
                        description:
                          'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
                      })
                      .exactOptional(),
                    gram_weight: z
                      .number()
                      .meta({ description: 'The weight of the measure in grams' })
                      .exactOptional(),
                    measurement_unit: z
                      .string()
                      .meta({
                        description:
                          'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
                      })
                      .exactOptional(),
                    modifier: z
                      .string()
                      .meta({
                        description:
                          'Qualifier of the measure (e.g. related to food shape or form) (e.g. melted, crushed, diced)',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object containing information on a specific food portion found in this item',
                  }),
              )
              .meta({
                description:
                  'An array of objects containing information on discrete amounts of a food found in this item',
              })
              .exactOptional(),
            protein_conversion_factor: z
              .number()
              .meta({
                description: 'The multiplication factor used to calculate protein from nitrogen',
              })
              .exactOptional(),
            score: z
              .string()
              .meta({
                description:
                  "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
              })
              .exactOptional(),
            search_term: z
              .string()
              .meta({ description: 'The original search term that found this food item' })
              .exactOptional(),
          })
          .meta({ description: 'An object containing information for this specific item.' }),
      )
      .meta({
        description:
          'An array containing an object for each individual item returned by your API call.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  })

export type IngredientObject = z.infer<typeof IngredientObjectSchema>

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
  query: z.object({ code: z.string() }),
  response: BrandedFoodObjectSchema,
})

export const getFoodBrandedNamePhpHandler = defineHandler({
  query: z.object({
    name: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: BrandedFoodObjectSchema,
})

export const getFoodBrandedSearchPhpHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: BrandedFoodObjectSchema,
})

export const getFoodIngredientSearchPhpHandler = defineHandler({
  query: z.object({
    find: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .exactOptional(),
  }),
  response: IngredientObjectSchema,
})
