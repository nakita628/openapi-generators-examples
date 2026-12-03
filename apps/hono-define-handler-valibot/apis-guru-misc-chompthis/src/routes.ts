import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BrandedFoodObjectSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                allergens: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ingredients in this item that may cause allergic reactions in people',
                  ),
                ),
                barcode: v.pipe(v.string(), v.description('EAN/UPC barcode')),
                brand: v.pipe(v.string(), v.description('The brand name that owns this item')),
                brand_list: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
                  ),
                ),
                categories: v.array(
                  v.pipe(v.string(), v.description('An array of categories for this item')),
                ),
                countries: v.pipe(
                  v.array(v.string()),
                  v.description('An array of countries where this item is sold'),
                ),
                country_details: v.pipe(
                  v.partial(
                    v.object({
                      english_speaking: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "The number of countries where English is the country's primary language",
                        ),
                      ),
                      non_english_speaking: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "The number of countries where English is not the country's primary language",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'An object containing additional information on the countries where this item is found',
                  ),
                ),
                description: v.pipe(v.string(), v.description('A description of this item')),
                diet_flags: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          compatibility_description: v.pipe(
                            v.string(),
                            v.description(
                              'A description of how we graded this ingredient for compatibility with the diet',
                            ),
                          ),
                          compatibility_level: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
                            ),
                          ),
                          diet_label: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the diet with which this ingredient may not be compatible',
                            ),
                          ),
                          ingredient: v.pipe(v.string(), v.description('Ingredient name')),
                          ingredient_description: v.pipe(
                            v.string(),
                            v.description('Description of the ingredient'),
                          ),
                          is_allergen: v.pipe(
                            v.boolean(),
                            v.description(
                              'Boolean representing if the ingredient is a known allergen',
                            ),
                          ),
                          is_compatible: v.pipe(
                            v.string(),
                            v.description(
                              'A description of if we believe this ingredient is compatible with the diet',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An object containing information on an individual ingredient that was flagged as potentially not being compatible with a certain diet',
                      ),
                    ),
                  ),
                  v.description(
                    'An array of ingredient objects that were flagged while grading this item for compatibility with each diet',
                  ),
                ),
                diet_labels: v.pipe(
                  v.partial(
                    v.object({
                      gluten_free: v.pipe(
                        v.partial(
                          v.object({
                            compatibility_level: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                              ),
                            ),
                            confidence: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Boolean that indicates if we are confident in how this item is graded for this diet',
                              ),
                            ),
                            confidence_description: v.pipe(
                              v.string(),
                              v.description(
                                'Description of our confidence that this item was graded correctly',
                              ),
                            ),
                            is_compatible: v.pipe(
                              v.boolean(),
                              v.description(
                                'Boolean describing if this item is compatible with this diet',
                              ),
                            ),
                            name: v.pipe(v.string(), v.description('Diet name')),
                          }),
                        ),
                        v.description(
                          "An object containing information on this item's compatibility with Gluten Free diets",
                        ),
                      ),
                      vegan: v.pipe(
                        v.partial(
                          v.object({
                            compatibility_level: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                              ),
                            ),
                            confidence: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Boolean that indicates if we are confident in how this item is graded for this diet',
                              ),
                            ),
                            confidence_description: v.pipe(
                              v.string(),
                              v.description(
                                'Description of our confidence that this item was graded correctly',
                              ),
                            ),
                            is_compatible: v.pipe(
                              v.boolean(),
                              v.description(
                                'Boolean describing if this item is compatible with this diet',
                              ),
                            ),
                            name: v.pipe(v.string(), v.description('Diet name')),
                          }),
                        ),
                        v.description(
                          "An object containing information on this item's compatibility with the Vegan diets",
                        ),
                      ),
                      vegetarian: v.pipe(
                        v.partial(
                          v.object({
                            compatibility_level: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                              ),
                            ),
                            confidence: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Boolean that indicates if we are confident in how this item is graded for this diet',
                              ),
                            ),
                            confidence_description: v.pipe(
                              v.string(),
                              v.description(
                                'Description of our confidence that this item was graded correctly',
                              ),
                            ),
                            is_compatible: v.pipe(
                              v.boolean(),
                              v.description(
                                'Boolean describing if this item is compatible with this diet',
                              ),
                            ),
                            name: v.pipe(v.string(), v.description('Diet name')),
                          }),
                        ),
                        v.description(
                          "An object containing information on this item's compatibility with Vegetarian diets",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "An object containing this item's compatibility grades for each supported diet",
                  ),
                ),
                has_english_ingredients: v.pipe(
                  v.boolean(),
                  v.description(
                    'A boolean indicating if we have English ingredients for this item',
                  ),
                ),
                ingredient_list: v.pipe(
                  v.array(v.string()),
                  v.description("An array of this item's ingredients"),
                ),
                ingredients: v.pipe(
                  v.string(),
                  v.description("This food item's ingredients from greatest quantity to least"),
                ),
                keywords: v.pipe(
                  v.array(v.string()),
                  v.description('An array of keywords that can be used to describe this item'),
                ),
                minerals: v.pipe(
                  v.array(v.string()),
                  v.description('An array of minerals that this item contains'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Item name as provided by brand owner or as shown on packaging'),
                ),
                nutrients: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          data_points: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of observations on which the value is based'),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Description of the nutrient source'),
                          ),
                          measurement_unit: v.pipe(
                            v.string(),
                            v.description('The unit used for the measure of this nutrient'),
                          ),
                          name: v.pipe(v.string(), v.description('Nutrient name')),
                          per_100g: v.pipe(
                            v.number(),
                            v.description('Amount of the nutrient per 100g of food'),
                          ),
                          rank: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Nutrient rank'),
                          ),
                        }),
                      ),
                      v.description(
                        'An object containing information for a specific nutrient found in this food item',
                      ),
                    ),
                  ),
                  v.description(
                    'An array containing nutrient informatio objects for this food item',
                  ),
                ),
                package: v.pipe(
                  v.partial(
                    v.object({
                      quantity: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Package quantity'),
                      ),
                      size: v.pipe(v.string(), v.description('Package size')),
                    }),
                  ),
                  v.description('An object containing basic packaging information about this item'),
                ),
                packaging_photos: v.pipe(
                  v.partial(
                    v.object({
                      front: v.pipe(
                        v.partial(
                          v.object({
                            display: v.pipe(
                              v.string(),
                              v.description(
                                "Full-sized photo of the front of this item's packaging",
                              ),
                            ),
                            small: v.pipe(
                              v.string(),
                              v.description("Small photo of the front of this item's packaging"),
                            ),
                            thumb: v.pipe(
                              v.string(),
                              v.description(
                                "Thumbnail photo of the front of this item's packaging",
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          "An object containing photos of the front of this item's packaging",
                        ),
                      ),
                      ingredients: v.pipe(
                        v.partial(
                          v.object({
                            display: v.pipe(
                              v.string(),
                              v.description(
                                "Full-sized photo of the ingredients on this item's packaging",
                              ),
                            ),
                            small: v.pipe(
                              v.string(),
                              v.description(
                                "Small photo of the ingredients on this item's packaging",
                              ),
                            ),
                            thumb: v.pipe(
                              v.string(),
                              v.description(
                                "Thumbnail photo of the ingredients on this item's packaging",
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          "An object containing photos of the ingredients on this item's packaging",
                        ),
                      ),
                      nutrition: v.pipe(
                        v.partial(
                          v.object({
                            display: v.pipe(
                              v.string(),
                              v.description("Full-sized photo of this item's nutrition label"),
                            ),
                            small: v.pipe(
                              v.string(),
                              v.description("Small photo of this item's nutrition label"),
                            ),
                            thumb: v.pipe(
                              v.string(),
                              v.description("Thumbnail photo of this item's nutrition label"),
                            ),
                          }),
                        ),
                        v.description("An object containing photos of this item's nutrition label"),
                      ),
                    }),
                  ),
                  v.description(
                    "A object containing a collection of photos of this item's packaging",
                  ),
                ),
                palm_oil_ingredients: v.pipe(
                  v.array(v.string()),
                  v.description('An array of ingredients made from palm oil'),
                ),
                serving: v.pipe(
                  v.partial(
                    v.object({
                      measurement_unit: v.pipe(
                        v.string(),
                        v.description(
                          'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
                        ),
                      ),
                      size: v.pipe(v.string(), v.description('Serving size')),
                      size_fulltext: v.pipe(v.string(), v.description('Serving size description')),
                    }),
                  ),
                  v.description('An object containing serving information for this item'),
                ),
                traces: v.pipe(
                  v.array(v.string()),
                  v.description('An array of trace ingredients that may be found in this item'),
                ),
                vitamins: v.pipe(
                  v.array(v.string()),
                  v.description('An array of vitamins that are found in this item'),
                ),
              }),
            ),
            v.description('An object containing information for this specific item.'),
          ),
        ),
        v.description(
          'An array containing an object for each individual item returned by your API call.',
        ),
      ),
    }),
  ),
  v.description(
    'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  ),
)

export type BrandedFoodObject = v.InferOutput<typeof BrandedFoodObjectSchema>

export const IngredientObjectSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                calorie_conversion_factor: v.pipe(
                  v.partial(
                    v.object({
                      carbohydrate_value: v.pipe(
                        v.number(),
                        v.description('The multiplication factor for carbohydrates'),
                      ),
                      fat_value: v.pipe(
                        v.number(),
                        v.description('The multiplication factor for fat'),
                      ),
                      protein_value: v.pipe(
                        v.number(),
                        v.description('The multiplication factor for protein'),
                      ),
                    }),
                  ),
                  v.description(
                    'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
                  ),
                ),
                categories: v.array(
                  v.pipe(v.string(), v.description('An array of categories for this item')),
                ),
                common_name: v.pipe(
                  v.string(),
                  v.description(
                    'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
                  ),
                ),
                components: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          data_points: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The number of obersvations on which the measure is based',
                            ),
                          ),
                          gram_weight: v.pipe(
                            v.number(),
                            v.description('The weight of the component in grams'),
                          ),
                          is_refuse: v.pipe(
                            v.boolean(),
                            v.description('Whether the component is refuse, i.e. not edible'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The kind of component, e.g. bone'),
                          ),
                          pct_weight: v.pipe(
                            v.number(),
                            v.description(
                              'The weight of the component as a percentage of the total weight of the food',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An object containing information on a specific component of this food item',
                      ),
                    ),
                  ),
                  v.description(
                    'An array of objects containing the constituent parts of a food (e.g. bone is a component of meat)',
                  ),
                ),
                footnote: v.pipe(
                  v.string(),
                  v.description(
                    'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Item name as provided by brand owner or as shown on packaging'),
                ),
                nutrients: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          data_points: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of observations on which the value is based'),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Description of the nutrient source'),
                          ),
                          footnote: v.pipe(
                            v.string(),
                            v.description(
                              'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
                            ),
                          ),
                          max: v.pipe(v.number(), v.description('Maximum nutrient value')),
                          measurement_unit: v.pipe(
                            v.string(),
                            v.description('The unit used for the measure of this nutrient'),
                          ),
                          median: v.pipe(v.number(), v.description('Median nutrient value')),
                          min: v.pipe(v.number(), v.description('Minimum nutrient value')),
                          name: v.pipe(v.string(), v.description('Nutrient name')),
                          per_100g: v.pipe(
                            v.number(),
                            v.description('Amount of the nutrient per 100g of food'),
                          ),
                          rank: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Nutrient rank'),
                          ),
                        }),
                      ),
                      v.description(
                        'An object containing information for a specific nutrient found in this food item',
                      ),
                    ),
                  ),
                  v.description(
                    'An array containing nutrient informatio objects for this food item',
                  ),
                ),
                portions: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          data_points: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The number of observations on which the measure is based',
                            ),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
                            ),
                          ),
                          footnote: v.pipe(
                            v.string(),
                            v.description(
                              'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
                            ),
                          ),
                          gram_weight: v.pipe(
                            v.number(),
                            v.description('The weight of the measure in grams'),
                          ),
                          measurement_unit: v.pipe(
                            v.string(),
                            v.description(
                              'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
                            ),
                          ),
                          modifier: v.pipe(
                            v.string(),
                            v.description(
                              'Qualifier of the measure (e.g. related to food shape or form) (e.g. melted, crushed, diced)',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'An object containing information on a specific food portion found in this item',
                      ),
                    ),
                  ),
                  v.description(
                    'An array of objects containing information on discrete amounts of a food found in this item',
                  ),
                ),
                protein_conversion_factor: v.pipe(
                  v.number(),
                  v.description(
                    'The multiplication factor used to calculate protein from nitrogen',
                  ),
                ),
                score: v.pipe(
                  v.string(),
                  v.description(
                    "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
                  ),
                ),
                search_term: v.pipe(
                  v.string(),
                  v.description('The original search term that found this food item'),
                ),
              }),
            ),
            v.description('An object containing information for this specific item.'),
          ),
        ),
        v.description(
          'An array containing an object for each individual item returned by your API call.',
        ),
      ),
    }),
  ),
  v.description(
    'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  ),
)

export type IngredientObject = v.InferOutput<typeof IngredientObjectSchema>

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
  query: v.object({ code: v.string() }),
  response: BrandedFoodObjectSchema,
})

export const getFoodBrandedNamePhpHandler = defineHandler({
  query: v.object({
    name: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
        ]),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: BrandedFoodObjectSchema,
})

export const getFoodBrandedSearchPhpHandler = defineHandler({
  query: v.partial(
    v.object({
      allergen: v.string(),
      brand: v.string(),
      category: v.string(),
      country: v.string(),
      diet: v.picklist(['Vegan', 'Vegetarian', 'Gluten Free']),
      ingredient: v.string(),
      keyword: v.string(),
      mineral: v.string(),
      nutrient: v.string(),
      palm_oil: v.string(),
      trace: v.string(),
      vitamin: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
        ]),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: BrandedFoodObjectSchema,
})

export const getFoodIngredientSearchPhpHandler = defineHandler({
  query: v.object({
    find: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
    ),
  }),
  response: IngredientObjectSchema,
})
