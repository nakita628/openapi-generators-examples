import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BrandedFoodObjectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        allergens: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'An array of ingredients in this item that may cause allergic reactions in people',
          }),
        ),
        barcode: Schema.optionalKey(Schema.String.annotate({ description: 'EAN/UPC barcode' })),
        brand: Schema.optionalKey(
          Schema.String.annotate({ description: 'The brand name that owns this item' }),
        ),
        brand_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
          }),
        ),
        categories: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'An array of categories for this item' }),
          ),
        ),
        countries: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of countries where this item is sold',
          }),
        ),
        country_details: Schema.optionalKey(
          Schema.Struct({
            english_speaking: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The number of countries where English is the country's primary language",
              }),
            ),
            non_english_speaking: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The number of countries where English is not the country's primary language",
              }),
            ),
          }).annotate({
            description:
              'An object containing additional information on the countries where this item is found',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of this item' }),
        ),
        diet_flags: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              compatibility_description: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A description of how we graded this ingredient for compatibility with the diet',
                }),
              ),
              compatibility_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
                }),
              ),
              diet_label: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the diet with which this ingredient may not be compatible',
                }),
              ),
              ingredient: Schema.optionalKey(
                Schema.String.annotate({ description: 'Ingredient name' }),
              ),
              ingredient_description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Description of the ingredient' }),
              ),
              is_allergen: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Boolean representing if the ingredient is a known allergen',
                }),
              ),
              is_compatible: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A description of if we believe this ingredient is compatible with the diet',
                }),
              ),
            }).annotate({
              description:
                'An object containing information on an individual ingredient that was flagged as potentially not being compatible with a certain diet',
            }),
          ).annotate({
            description:
              'An array of ingredient objects that were flagged while grading this item for compatibility with each diet',
          }),
        ),
        diet_labels: Schema.optionalKey(
          Schema.Struct({
            gluten_free: Schema.optionalKey(
              Schema.Struct({
                compatibility_level: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                  }),
                ),
                confidence: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Boolean that indicates if we are confident in how this item is graded for this diet',
                  }),
                ),
                confidence_description: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Description of our confidence that this item was graded correctly',
                  }),
                ),
                is_compatible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Boolean describing if this item is compatible with this diet',
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Diet name' })),
              }).annotate({
                description:
                  "An object containing information on this item's compatibility with Gluten Free diets",
              }),
            ),
            vegan: Schema.optionalKey(
              Schema.Struct({
                compatibility_level: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                  }),
                ),
                confidence: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Boolean that indicates if we are confident in how this item is graded for this diet',
                  }),
                ),
                confidence_description: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Description of our confidence that this item was graded correctly',
                  }),
                ),
                is_compatible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Boolean describing if this item is compatible with this diet',
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Diet name' })),
              }).annotate({
                description:
                  "An object containing information on this item's compatibility with the Vegan diets",
              }),
            ),
            vegetarian: Schema.optionalKey(
              Schema.Struct({
                compatibility_level: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                  }),
                ),
                confidence: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Boolean that indicates if we are confident in how this item is graded for this diet',
                  }),
                ),
                confidence_description: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Description of our confidence that this item was graded correctly',
                  }),
                ),
                is_compatible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Boolean describing if this item is compatible with this diet',
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Diet name' })),
              }).annotate({
                description:
                  "An object containing information on this item's compatibility with Vegetarian diets",
              }),
            ),
          }).annotate({
            description:
              "An object containing this item's compatibility grades for each supported diet",
          }),
        ),
        has_english_ingredients: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'A boolean indicating if we have English ingredients for this item',
          }),
        ),
        ingredient_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: "An array of this item's ingredients",
          }),
        ),
        ingredients: Schema.optionalKey(
          Schema.String.annotate({
            description: "This food item's ingredients from greatest quantity to least",
          }),
        ),
        keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of keywords that can be used to describe this item',
          }),
        ),
        minerals: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of minerals that this item contains',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Item name as provided by brand owner or as shown on packaging',
          }),
        ),
        nutrients: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              data_points: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of observations on which the value is based',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Description of the nutrient source' }),
              ),
              measurement_unit: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The unit used for the measure of this nutrient',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Nutrient name' })),
              per_100g: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Amount of the nutrient per 100g of food' }),
              ),
              rank: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Nutrient rank' }),
              ),
            }).annotate({
              description:
                'An object containing information for a specific nutrient found in this food item',
            }),
          ).annotate({
            description: 'An array containing nutrient informatio objects for this food item',
          }),
        ),
        package: Schema.optionalKey(
          Schema.Struct({
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Package quantity' }),
            ),
            size: Schema.optionalKey(Schema.String.annotate({ description: 'Package size' })),
          }).annotate({
            description: 'An object containing basic packaging information about this item',
          }),
        ),
        packaging_photos: Schema.optionalKey(
          Schema.Struct({
            front: Schema.optionalKey(
              Schema.Struct({
                display: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Full-sized photo of the front of this item's packaging",
                  }),
                ),
                small: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Small photo of the front of this item's packaging",
                  }),
                ),
                thumb: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Thumbnail photo of the front of this item's packaging",
                  }),
                ),
              }).annotate({
                description: "An object containing photos of the front of this item's packaging",
              }),
            ),
            ingredients: Schema.optionalKey(
              Schema.Struct({
                display: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Full-sized photo of the ingredients on this item's packaging",
                  }),
                ),
                small: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Small photo of the ingredients on this item's packaging",
                  }),
                ),
                thumb: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Thumbnail photo of the ingredients on this item's packaging",
                  }),
                ),
              }).annotate({
                description:
                  "An object containing photos of the ingredients on this item's packaging",
              }),
            ),
            nutrition: Schema.optionalKey(
              Schema.Struct({
                display: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Full-sized photo of this item's nutrition label",
                  }),
                ),
                small: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Small photo of this item's nutrition label",
                  }),
                ),
                thumb: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Thumbnail photo of this item's nutrition label",
                  }),
                ),
              }).annotate({
                description: "An object containing photos of this item's nutrition label",
              }),
            ),
          }).annotate({
            description: "A object containing a collection of photos of this item's packaging",
          }),
        ),
        palm_oil_ingredients: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of ingredients made from palm oil',
          }),
        ),
        serving: Schema.optionalKey(
          Schema.Struct({
            measurement_unit: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
              }),
            ),
            size: Schema.optionalKey(Schema.String.annotate({ description: 'Serving size' })),
            size_fulltext: Schema.optionalKey(
              Schema.String.annotate({ description: 'Serving size description' }),
            ),
          }).annotate({ description: 'An object containing serving information for this item' }),
        ),
        traces: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of trace ingredients that may be found in this item',
          }),
        ),
        vitamins: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'An array of vitamins that are found in this item',
          }),
        ),
      }).annotate({ description: 'An object containing information for this specific item.' }),
    ).annotate({
      description:
        'An array containing an object for each individual item returned by your API call.',
    }),
  ),
}).annotate({
  description:
    'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
})

export type BrandedFoodObject = Schema.Schema.Type<typeof BrandedFoodObjectSchema>

export const IngredientObjectSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        calorie_conversion_factor: Schema.optionalKey(
          Schema.Struct({
            carbohydrate_value: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The multiplication factor for carbohydrates',
              }),
            ),
            fat_value: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The multiplication factor for fat' }),
            ),
            protein_value: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The multiplication factor for protein' }),
            ),
          }).annotate({
            description:
              'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
          }),
        ),
        categories: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'An array of categories for this item' }),
          ),
        ),
        common_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
          }),
        ),
        components: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              data_points: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of obersvations on which the measure is based',
                }),
              ),
              gram_weight: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The weight of the component in grams' }),
              ),
              is_refuse: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the component is refuse, i.e. not edible',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The kind of component, e.g. bone' }),
              ),
              pct_weight: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The weight of the component as a percentage of the total weight of the food',
                }),
              ),
            }).annotate({
              description:
                'An object containing information on a specific component of this food item',
            }),
          ).annotate({
            description:
              'An array of objects containing the constituent parts of a food (e.g. bone is a component of meat)',
          }),
        ),
        footnote: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Item name as provided by brand owner or as shown on packaging',
          }),
        ),
        nutrients: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              data_points: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of observations on which the value is based',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Description of the nutrient source' }),
              ),
              footnote: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
                }),
              ),
              max: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Maximum nutrient value' }),
              ),
              measurement_unit: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The unit used for the measure of this nutrient',
                }),
              ),
              median: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Median nutrient value' }),
              ),
              min: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Minimum nutrient value' }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Nutrient name' })),
              per_100g: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Amount of the nutrient per 100g of food' }),
              ),
              rank: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Nutrient rank' }),
              ),
            }).annotate({
              description:
                'An object containing information for a specific nutrient found in this food item',
            }),
          ).annotate({
            description: 'An array containing nutrient informatio objects for this food item',
          }),
        ),
        portions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              data_points: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of observations on which the measure is based',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
                }),
              ),
              footnote: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
                }),
              ),
              gram_weight: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The weight of the measure in grams' }),
              ),
              measurement_unit: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
                }),
              ),
              modifier: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Qualifier of the measure (e.g. related to food shape or form) (e.g. melted, crushed, diced)',
                }),
              ),
            }).annotate({
              description:
                'An object containing information on a specific food portion found in this item',
            }),
          ).annotate({
            description:
              'An array of objects containing information on discrete amounts of a food found in this item',
          }),
        ),
        protein_conversion_factor: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The multiplication factor used to calculate protein from nitrogen',
          }),
        ),
        score: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
          }),
        ),
        search_term: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The original search term that found this food item',
          }),
        ),
      }).annotate({ description: 'An object containing information for this specific item.' }),
    ).annotate({
      description:
        'An array containing an object for each individual item returned by your API call.',
    }),
  ),
}).annotate({
  description:
    'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
})

export type IngredientObject = Schema.Schema.Type<typeof IngredientObjectSchema>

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
  query: Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })),
  response: Schema.toStandardSchemaV1(BrandedFoodObjectSchema),
})

export const getFoodBrandedNamePhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrandedFoodObjectSchema),
})

export const getFoodBrandedSearchPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allergen: Schema.optionalKey(Schema.String),
      brand: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      diet: Schema.optionalKey(Schema.Literals(['Vegan', 'Vegetarian', 'Gluten Free'])),
      ingredient: Schema.optionalKey(Schema.String),
      keyword: Schema.optionalKey(Schema.String),
      mineral: Schema.optionalKey(Schema.String),
      nutrient: Schema.optionalKey(Schema.String),
      palm_oil: Schema.optionalKey(Schema.String),
      trace: Schema.optionalKey(Schema.String),
      vitamin: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrandedFoodObjectSchema),
})

export const getFoodIngredientSearchPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      find: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3]))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IngredientObjectSchema),
})
