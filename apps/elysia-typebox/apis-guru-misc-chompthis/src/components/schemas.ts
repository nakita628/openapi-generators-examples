import { t } from 'elysia'

export const BrandedFoodObjectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            allergens: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array of ingredients in this item that may cause allergic reactions in people',
              }),
            ),
            barcode: t.Optional(t.String({ description: 'EAN/UPC barcode' })),
            brand: t.Optional(t.String({ description: 'The brand name that owns this item' })),
            brand_list: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array of brands we have associated with this item. Some items are sold by more than 1 brand.',
              }),
            ),
            categories: t.Optional(
              t.Array(t.String({ description: 'An array of categories for this item' })),
            ),
            countries: t.Optional(
              t.Array(t.String(), { description: 'An array of countries where this item is sold' }),
            ),
            country_details: t.Optional(
              t.Object(
                {
                  english_speaking: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The number of countries where English is the country's primary language",
                    }),
                  ),
                  non_english_speaking: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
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
            description: t.Optional(t.String({ description: 'A description of this item' })),
            diet_flags: t.Optional(
              t.Array(
                t.Object(
                  {
                    compatibility_description: t.Optional(
                      t.String({
                        description:
                          'A description of how we graded this ingredient for compatibility with the diet',
                      }),
                    ),
                    compatibility_level: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'A numeric representation of if we believe this ingredient is compatible with the diet. Higher values indicate more compatibility',
                      }),
                    ),
                    diet_label: t.Optional(
                      t.String({
                        description:
                          'Name of the diet with which this ingredient may not be compatible',
                      }),
                    ),
                    ingredient: t.Optional(t.String({ description: 'Ingredient name' })),
                    ingredient_description: t.Optional(
                      t.String({ description: 'Description of the ingredient' }),
                    ),
                    is_allergen: t.Optional(
                      t.Boolean({
                        description: 'Boolean representing if the ingredient is a known allergen',
                      }),
                    ),
                    is_compatible: t.Optional(
                      t.String({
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
            diet_labels: t.Optional(
              t.Object(
                {
                  gluten_free: t.Optional(
                    t.Object(
                      {
                        compatibility_level: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: t.Optional(
                          t.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: t.Optional(
                          t.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Diet name' })),
                      },
                      {
                        description:
                          "An object containing information on this item's compatibility with Gluten Free diets",
                      },
                    ),
                  ),
                  vegan: t.Optional(
                    t.Object(
                      {
                        compatibility_level: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: t.Optional(
                          t.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: t.Optional(
                          t.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Diet name' })),
                      },
                      {
                        description:
                          "An object containing information on this item's compatibility with the Vegan diets",
                      },
                    ),
                  ),
                  vegetarian: t.Optional(
                    t.Object(
                      {
                        compatibility_level: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Numeric representation of how compatible this item is with this diet. Higher values indicate more compatibility',
                          }),
                        ),
                        confidence: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'Boolean that indicates if we are confident in how this item is graded for this diet',
                          }),
                        ),
                        confidence_description: t.Optional(
                          t.String({
                            description:
                              'Description of our confidence that this item was graded correctly',
                          }),
                        ),
                        is_compatible: t.Optional(
                          t.Boolean({
                            description:
                              'Boolean describing if this item is compatible with this diet',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Diet name' })),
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
            has_english_ingredients: t.Optional(
              t.Boolean({
                description: 'A boolean indicating if we have English ingredients for this item',
              }),
            ),
            ingredient_list: t.Optional(
              t.Array(t.String(), { description: "An array of this item's ingredients" }),
            ),
            ingredients: t.Optional(
              t.String({
                description: "This food item's ingredients from greatest quantity to least",
              }),
            ),
            keywords: t.Optional(
              t.Array(t.String(), {
                description: 'An array of keywords that can be used to describe this item',
              }),
            ),
            minerals: t.Optional(
              t.Array(t.String(), { description: 'An array of minerals that this item contains' }),
            ),
            name: t.Optional(
              t.String({
                description: 'Item name as provided by brand owner or as shown on packaging',
              }),
            ),
            nutrients: t.Optional(
              t.Array(
                t.Object(
                  {
                    data_points: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of observations on which the value is based',
                      }),
                    ),
                    description: t.Optional(
                      t.String({ description: 'Description of the nutrient source' }),
                    ),
                    measurement_unit: t.Optional(
                      t.String({ description: 'The unit used for the measure of this nutrient' }),
                    ),
                    name: t.Optional(t.String({ description: 'Nutrient name' })),
                    per_100g: t.Optional(
                      t.Number({ description: 'Amount of the nutrient per 100g of food' }),
                    ),
                    rank: t.Optional(
                      t.Integer({ maximum: 9007199254740991, description: 'Nutrient rank' }),
                    ),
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
            package: t.Optional(
              t.Object(
                {
                  quantity: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Package quantity' }),
                  ),
                  size: t.Optional(t.String({ description: 'Package size' })),
                },
                { description: 'An object containing basic packaging information about this item' },
              ),
            ),
            packaging_photos: t.Optional(
              t.Object(
                {
                  front: t.Optional(
                    t.Object(
                      {
                        display: t.Optional(
                          t.String({
                            description: "Full-sized photo of the front of this item's packaging",
                          }),
                        ),
                        small: t.Optional(
                          t.String({
                            description: "Small photo of the front of this item's packaging",
                          }),
                        ),
                        thumb: t.Optional(
                          t.String({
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
                  ingredients: t.Optional(
                    t.Object(
                      {
                        display: t.Optional(
                          t.String({
                            description:
                              "Full-sized photo of the ingredients on this item's packaging",
                          }),
                        ),
                        small: t.Optional(
                          t.String({
                            description: "Small photo of the ingredients on this item's packaging",
                          }),
                        ),
                        thumb: t.Optional(
                          t.String({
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
                  nutrition: t.Optional(
                    t.Object(
                      {
                        display: t.Optional(
                          t.String({
                            description: "Full-sized photo of this item's nutrition label",
                          }),
                        ),
                        small: t.Optional(
                          t.String({ description: "Small photo of this item's nutrition label" }),
                        ),
                        thumb: t.Optional(
                          t.String({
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
            palm_oil_ingredients: t.Optional(
              t.Array(t.String(), { description: 'An array of ingredients made from palm oil' }),
            ),
            serving: t.Optional(
              t.Object(
                {
                  measurement_unit: t.Optional(
                    t.String({
                      description:
                        'Measurement unit for each serving (e.g. if measure is 3 tsp, the unit is tsp)',
                    }),
                  ),
                  size: t.Optional(t.String({ description: 'Serving size' })),
                  size_fulltext: t.Optional(t.String({ description: 'Serving size description' })),
                },
                { description: 'An object containing serving information for this item' },
              ),
            ),
            traces: t.Optional(
              t.Array(t.String(), {
                description: 'An array of trace ingredients that may be found in this item',
              }),
            ),
            vitamins: t.Optional(
              t.Array(t.String(), {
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
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  },
)

export const IngredientObjectSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            calorie_conversion_factor: t.Optional(
              t.Object(
                {
                  carbohydrate_value: t.Optional(
                    t.Number({ description: 'The multiplication factor for carbohydrates' }),
                  ),
                  fat_value: t.Optional(
                    t.Number({ description: 'The multiplication factor for fat' }),
                  ),
                  protein_value: t.Optional(
                    t.Number({ description: 'The multiplication factor for protein' }),
                  ),
                },
                {
                  description:
                    'An object containing the multiplication factors to be used when calculating energy from macronutrients for a specific food.',
                },
              ),
            ),
            categories: t.Optional(
              t.Array(t.String({ description: 'An array of categories for this item' })),
            ),
            common_name: t.Optional(
              t.String({
                description:
                  'Common name associated with this item. These generally clarify what the item is (e.g. when the brand name is "BRAND\'s Spicy Enchilada" the common name may be "Chicken enchilada")',
              }),
            ),
            components: t.Optional(
              t.Array(
                t.Object(
                  {
                    data_points: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'The number of obersvations on which the measure is based',
                      }),
                    ),
                    gram_weight: t.Optional(
                      t.Number({ description: 'The weight of the component in grams' }),
                    ),
                    is_refuse: t.Optional(
                      t.Boolean({
                        description: 'Whether the component is refuse, i.e. not edible',
                      }),
                    ),
                    name: t.Optional(t.String({ description: 'The kind of component, e.g. bone' })),
                    pct_weight: t.Optional(
                      t.Number({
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
            footnote: t.Optional(
              t.String({
                description:
                  'Comments on any unusual aspects of this item. Examples might include unusual aspects of the food overall',
              }),
            ),
            name: t.Optional(
              t.String({
                description: 'Item name as provided by brand owner or as shown on packaging',
              }),
            ),
            nutrients: t.Optional(
              t.Array(
                t.Object(
                  {
                    data_points: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of observations on which the value is based',
                      }),
                    ),
                    description: t.Optional(
                      t.String({ description: 'Description of the nutrient source' }),
                    ),
                    footnote: t.Optional(
                      t.String({
                        description:
                          'Comments on any unusual aspect of the food nutrient. Examples might include why a nutrient value is different than typically expected.',
                      }),
                    ),
                    max: t.Optional(t.Number({ description: 'Maximum nutrient value' })),
                    measurement_unit: t.Optional(
                      t.String({ description: 'The unit used for the measure of this nutrient' }),
                    ),
                    median: t.Optional(t.Number({ description: 'Median nutrient value' })),
                    min: t.Optional(t.Number({ description: 'Minimum nutrient value' })),
                    name: t.Optional(t.String({ description: 'Nutrient name' })),
                    per_100g: t.Optional(
                      t.Number({ description: 'Amount of the nutrient per 100g of food' }),
                    ),
                    rank: t.Optional(
                      t.Integer({ maximum: 9007199254740991, description: 'Nutrient rank' }),
                    ),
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
            portions: t.Optional(
              t.Array(
                t.Object(
                  {
                    data_points: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'The number of observations on which the measure is based',
                      }),
                    ),
                    description: t.Optional(
                      t.String({
                        description:
                          'Comments that provide more specificity on the measure. For example, for a pizza measure the dissemination text might be 1 slice is 1/8th of a 14 inch pizza.',
                      }),
                    ),
                    footnote: t.Optional(
                      t.String({
                        description:
                          'Comments on any unusual aspects of the measure. Examples might includes caveats on the usage of a measure, or reasons why a measure gram weight is an unexpected value.',
                      }),
                    ),
                    gram_weight: t.Optional(
                      t.Number({ description: 'The weight of the measure in grams' }),
                    ),
                    measurement_unit: t.Optional(
                      t.String({
                        description:
                          'The unit used for measure (e.g. if mesure is 3 tsp, the unit is tsp)',
                      }),
                    ),
                    modifier: t.Optional(
                      t.String({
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
            protein_conversion_factor: t.Optional(
              t.Number({
                description: 'The multiplication factor used to calculate protein from nitrogen',
              }),
            ),
            score: t.Optional(
              t.String({
                description:
                  "A value that represents how similar the name of this food item is to the original search term. The lower the value the closer this item's name is to the original search term.",
              }),
            ),
            search_term: t.Optional(
              t.String({ description: 'The original search term that found this food item' }),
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
    description:
      'Please read the description of each field in this API response object example. By default, the value of each field is **null**. This indicates an unknown state or that no data exists.',
  },
)
