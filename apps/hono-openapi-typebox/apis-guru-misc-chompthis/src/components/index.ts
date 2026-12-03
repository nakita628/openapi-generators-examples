import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const BrandedFoodObjectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            allergens: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'An array of ingredients in this item that may cause allergic reactions in people',
              }),
            ),
            barcode: Type.Optional(Type.String({ description: 'EAN/UPC barcode' })),
            brand: Type.Optional(
              Type.String({ description: 'The brand name that owns this item' }),
            ),
            brand_list: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
              }),
            ),
            categories: Type.Optional(
              Type.Array(Type.String({ description: 'An array of categories for this item' })),
            ),
            countries: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of countries where this item is sold',
              }),
            ),
            country_details: Type.Optional(
              Type.Object(
                {
                  english_speaking: Type.Optional(
                    Type.Integer({
                      description:
                        "The number of countries where English is the country's primary language",
                    }),
                  ),
                  non_english_speaking: Type.Optional(
                    Type.Integer({
                      description:
                        "The number of countries where English is not the country's primary language",
                    }),
                  ),
                },
                {
                  description:
                    'An object containing additional information on the countries where this item is found',
                },
              ),
            ),
            description: Type.Optional(Type.String({ description: 'A description of this item' })),
            diet_flags: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    compatibility_description: Type.Optional(
                      Type.String({
                        description:
                          'A description of how we graded this ingredient for compatibility with the diet',
                      }),
                    ),
                    compatibility_level: Type.Optional(
                      Type.Integer({
                        description:
                          'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
                      }),
                    ),
                    diet_label: Type.Optional(
                      Type.String({
                        description:
                          'Name of the diet with which this ingredient may not be compatible',
                      }),
                    ),
                    ingredient: Type.Optional(Type.String({ description: 'Ingredient name' })),
                    ingredient_description: Type.Optional(
                      Type.String({ description: 'Description of the ingredient' }),
                    ),
                    is_allergen: Type.Optional(
                      Type.Boolean({
                        description: 'Boolean representing if the ingredient is a known allergen',
                      }),
                    ),
                    is_compatible: Type.Optional(
                      Type.String({
                        description:
                          'A description of if we believe this ingredient is compatible with the diet',
                      }),
                    ),
                  },
                  {
                    description:
                      'An object containing information on an individual ingredient that was flagged as potentially not being compatible with a certain diet',
                  },
                ),
                {
                  description:
                    'An array of ingredient objects that were flagged while grading this item for compatibility with each diet',
                },
              ),
            ),
            diet_labels: Type.Optional(
              Type.Object(
                {
                  gluten_free: Type.Optional(
                    Type.Object(
                      {
                        compatibility_level: Type.Optional(
                          Type.Integer({
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: Type.Optional(
                          Type.Integer({
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: Type.Optional(
                          Type.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: Type.Optional(
                          Type.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Diet name' })),
                      },
                      {
                        description:
                          "An object containing information on this item's compatibility with Gluten Free diets",
                      },
                    ),
                  ),
                  vegan: Type.Optional(
                    Type.Object(
                      {
                        compatibility_level: Type.Optional(
                          Type.Integer({
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: Type.Optional(
                          Type.Integer({
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: Type.Optional(
                          Type.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: Type.Optional(
                          Type.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Diet name' })),
                      },
                      {
                        description:
                          "An object containing information on this item's compatibility with the Vegan diets",
                      },
                    ),
                  ),
                  vegetarian: Type.Optional(
                    Type.Object(
                      {
                        compatibility_level: Type.Optional(
                          Type.Integer({
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: Type.Optional(
                          Type.Integer({
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: Type.Optional(
                          Type.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: Type.Optional(
                          Type.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Diet name' })),
                      },
                      {
                        description:
                          "An object containing information on this item's compatibility with Vegetarian diets",
                      },
                    ),
                  ),
                },
                {
                  description:
                    "An object containing this item's compatibility grades for each supported diet",
                },
              ),
            ),
            has_english_ingredients: Type.Optional(
              Type.Boolean({
                description: 'A boolean indicating if we have English ingredients for this item',
              }),
            ),
            ingredient_list: Type.Optional(
              Type.Array(Type.String(), { description: "An array of this item's ingredients" }),
            ),
            ingredients: Type.Optional(
              Type.String({
                description: "This food item's ingredients from greatest quantity to least",
              }),
            ),
            keywords: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of keywords that can be used to describe this item',
              }),
            ),
            minerals: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of minerals that this item contains',
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Item name as provided by brand owner or as shown on packaging',
              }),
            ),
            nutrients: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    data_points: Type.Optional(
                      Type.Integer({
                        description: 'Number of observations on which the value is based',
                      }),
                    ),
                    description: Type.Optional(
                      Type.String({ description: 'Description of the nutrient source' }),
                    ),
                    measurement_unit: Type.Optional(
                      Type.String({
                        description: 'The unit used for the measure of this nutrient',
                      }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Nutrient name' })),
                    per_100g: Type.Optional(
                      Type.Number({ description: 'Amount of the nutrient per 100g of food' }),
                    ),
                    rank: Type.Optional(Type.Integer({ description: 'Nutrient rank' })),
                  },
                  {
                    description:
                      'An object containing information for a specific nutrient found in this food item',
                  },
                ),
                {
                  description: 'An array containing nutrient informatio objects for this food item',
                },
              ),
            ),
            package: Type.Optional(
              Type.Object(
                {
                  quantity: Type.Optional(Type.Integer({ description: 'Package quantity' })),
                  size: Type.Optional(Type.String({ description: 'Package size' })),
                },
                { description: 'An object containing basic packaging information about this item' },
              ),
            ),
            packaging_photos: Type.Optional(
              Type.Object(
                {
                  front: Type.Optional(
                    Type.Object(
                      {
                        display: Type.Optional(
                          Type.String({
                            description: "Full-sized photo of the front of this item's packaging",
                          }),
                        ),
                        small: Type.Optional(
                          Type.String({
                            description: "Small photo of the front of this item's packaging",
                          }),
                        ),
                        thumb: Type.Optional(
                          Type.String({
                            description: "Thumbnail photo of the front of this item's packaging",
                          }),
                        ),
                      },
                      {
                        description:
                          "An object containing photos of the front of this item's packaging",
                      },
                    ),
                  ),
                  ingredients: Type.Optional(
                    Type.Object(
                      {
                        display: Type.Optional(
                          Type.String({
                            description:
                              "Full-sized photo of the ingredients on this item's packaging",
                          }),
                        ),
                        small: Type.Optional(
                          Type.String({
                            description: "Small photo of the ingredients on this item's packaging",
                          }),
                        ),
                        thumb: Type.Optional(
                          Type.String({
                            description:
                              "Thumbnail photo of the ingredients on this item's packaging",
                          }),
                        ),
                      },
                      {
                        description:
                          "An object containing photos of the ingredients on this item's packaging",
                      },
                    ),
                  ),
                  nutrition: Type.Optional(
                    Type.Object(
                      {
                        display: Type.Optional(
                          Type.String({
                            description: "Full-sized photo of this item's nutrition label",
                          }),
                        ),
                        small: Type.Optional(
                          Type.String({
                            description: "Small photo of this item's nutrition label",
                          }),
                        ),
                        thumb: Type.Optional(
                          Type.String({
                            description: "Thumbnail photo of this item's nutrition label",
                          }),
                        ),
                      },
                      { description: "An object containing photos of this item's nutrition label" },
                    ),
                  ),
                },
                {
                  description:
                    "A object containing a collection of photos of this item's packaging",
                },
              ),
            ),
            palm_oil_ingredients: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of ingredients made from palm oil',
              }),
            ),
            serving: Type.Optional(
              Type.Object(
                {
                  measurement_unit: Type.Optional(
                    Type.String({
                      description:
                        'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
                    }),
                  ),
                  size: Type.Optional(Type.String({ description: 'Serving size' })),
                  size_fulltext: Type.Optional(
                    Type.String({ description: 'Serving size description' }),
                  ),
                },
                { description: 'An object containing serving information for this item' },
              ),
            ),
            traces: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of trace ingredients that may be found in this item',
              }),
            ),
            vitamins: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of vitamins that are found in this item',
              }),
            ),
          },
          { description: 'An object containing information for this specific item.' },
        ),
        {
          description:
            'An array containing an object for each individual item returned by your API call.',
        },
      ),
    ),
  },
  {
    ref: 'BrandedFoodObject',
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  },
)

export type BrandedFoodObject = Static<typeof BrandedFoodObjectSchema>

export const IngredientObjectSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            calorie_conversion_factor: Type.Optional(
              Type.Object(
                {
                  carbohydrate_value: Type.Optional(
                    Type.Number({ description: 'The multiplication factor for carbohydrates' }),
                  ),
                  fat_value: Type.Optional(
                    Type.Number({ description: 'The multiplication factor for fat' }),
                  ),
                  protein_value: Type.Optional(
                    Type.Number({ description: 'The multiplication factor for protein' }),
                  ),
                },
                {
                  description:
                    'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
                },
              ),
            ),
            categories: Type.Optional(
              Type.Array(Type.String({ description: 'An array of categories for this item' })),
            ),
            common_name: Type.Optional(
              Type.String({
                description:
                  'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
              }),
            ),
            components: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    data_points: Type.Optional(
                      Type.Integer({
                        description: 'The number of obersvations on which the measure is based',
                      }),
                    ),
                    gram_weight: Type.Optional(
                      Type.Number({ description: 'The weight of the component in grams' }),
                    ),
                    is_refuse: Type.Optional(
                      Type.Boolean({
                        description: 'Whether the component is refuse, i.e. not edible',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'The kind of component, e.g. bone' }),
                    ),
                    pct_weight: Type.Optional(
                      Type.Number({
                        description:
                          'The weight of the component as a percentage of the total weight of the food',
                      }),
                    ),
                  },
                  {
                    description:
                      'An object containing information on a specific component of this food item',
                  },
                ),
                {
                  description:
                    'An array of objects containing the constituent parts of a food (e.g. bone is a component of meat)',
                },
              ),
            ),
            footnote: Type.Optional(
              Type.String({
                description:
                  'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Item name as provided by brand owner or as shown on packaging',
              }),
            ),
            nutrients: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    data_points: Type.Optional(
                      Type.Integer({
                        description: 'Number of observations on which the value is based',
                      }),
                    ),
                    description: Type.Optional(
                      Type.String({ description: 'Description of the nutrient source' }),
                    ),
                    footnote: Type.Optional(
                      Type.String({
                        description:
                          'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
                      }),
                    ),
                    max: Type.Optional(Type.Number({ description: 'Maximum nutrient value' })),
                    measurement_unit: Type.Optional(
                      Type.String({
                        description: 'The unit used for the measure of this nutrient',
                      }),
                    ),
                    median: Type.Optional(Type.Number({ description: 'Median nutrient value' })),
                    min: Type.Optional(Type.Number({ description: 'Minimum nutrient value' })),
                    name: Type.Optional(Type.String({ description: 'Nutrient name' })),
                    per_100g: Type.Optional(
                      Type.Number({ description: 'Amount of the nutrient per 100g of food' }),
                    ),
                    rank: Type.Optional(Type.Integer({ description: 'Nutrient rank' })),
                  },
                  {
                    description:
                      'An object containing information for a specific nutrient found in this food item',
                  },
                ),
                {
                  description: 'An array containing nutrient informatio objects for this food item',
                },
              ),
            ),
            portions: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    data_points: Type.Optional(
                      Type.Integer({
                        description: 'The number of observations on which the measure is based',
                      }),
                    ),
                    description: Type.Optional(
                      Type.String({
                        description:
                          'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
                      }),
                    ),
                    footnote: Type.Optional(
                      Type.String({
                        description:
                          'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
                      }),
                    ),
                    gram_weight: Type.Optional(
                      Type.Number({ description: 'The weight of the measure in grams' }),
                    ),
                    measurement_unit: Type.Optional(
                      Type.String({
                        description:
                          'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
                      }),
                    ),
                    modifier: Type.Optional(
                      Type.String({
                        description:
                          'Qualifier of the measure (e.g. related to food shape or form) (e.g. melted, crushed, diced)',
                      }),
                    ),
                  },
                  {
                    description:
                      'An object containing information on a specific food portion found in this item',
                  },
                ),
                {
                  description:
                    'An array of objects containing information on discrete amounts of a food found in this item',
                },
              ),
            ),
            protein_conversion_factor: Type.Optional(
              Type.Number({
                description: 'The multiplication factor used to calculate protein from nitrogen',
              }),
            ),
            score: Type.Optional(
              Type.String({
                description:
                  "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
              }),
            ),
            search_term: Type.Optional(
              Type.String({ description: 'The original search term that found this food item' }),
            ),
          },
          { description: 'An object containing information for this specific item.' },
        ),
        {
          description:
            'An array containing an object for each individual item returned by your API call.',
        },
      ),
    ),
  },
  {
    ref: 'IngredientObject',
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  },
)

export type IngredientObject = Static<typeof IngredientObjectSchema>

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const _200BrandedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BrandedFoodObjectSchema)) },
  },
  description: '**Valid** - Will return an object containing any matching foods. \n',
}
export const _200IngredientResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IngredientObjectSchema)) } },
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
