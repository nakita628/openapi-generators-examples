import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptParamsSchema = v.pipe(
  v.picklist(['application/json', 'text/html', 'media/*']),
  v.metadata({ examples: ['application/json'] }),
)
export const ContentTypeParamsSchema = v.pipe(
  v.picklist(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data']),
  v.metadata({ examples: ['application/json'] }),
)
export const DefaultCssParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
  v.metadata({ examples: [false] }),
)
export const HashParamsSchema = v.string()
export const IdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [1] }),
)
export const IgnorePantryParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [false] }),
)
export const IncludeNutritionParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const IncludeTasteParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [false] }),
)
export const IngredientsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['carrots,tomatoes'] }),
)
export const LanguageParamsSchema = v.pipe(
  v.picklist(['en', 'de']),
  v.metadata({ examples: ['en'] }),
)
export const LimitLicenseParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
  v.metadata({ examples: [true] }),
)
export const NumberParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ examples: [10], default: 10 }),
)
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
  v.maxValue(900),
)
export const QueryParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['burger'] }))
export const RgbParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))
export const TagsParamsSchema = v.string()
export const UsernameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['dsky'] }))

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getFoodConverseHandler = defineHandler({
  query: v.object({
    text: v.pipe(v.string(), v.metadata({ examples: ['donut recipes'] })),
    contextId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['342938'] }))),
  }),
  response: v.pipe(
    v.object({
      answerText: v.pipe(v.string(), v.minCodePoints(1)),
      media: v.array(v.partial(v.object({}))),
    }),
    v.description(''),
  ),
})

export const getFoodConverseSuggestHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['tell'] })),
    number: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      suggests: v.object({
        _: v.pipe(
          v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
      words: v.array(v.partial(v.object({}))),
    }),
    v.description(''),
  ),
})

export const getFoodCustomFoodsSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      customFoods: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
            price: v.number(),
            servings: v.number(),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      number: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      type: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const postFoodDetectHandler = defineHandler({
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
  response: v.pipe(
    v.object({
      annotations: v.pipe(
        v.array(
          v.object({
            annotation: v.pipe(v.string(), v.minCodePoints(1)),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            tag: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodImagesAnalyzeHandler = defineHandler({
  query: v.object({
    imageUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      category: v.object({ name: v.pipe(v.string(), v.minCodePoints(1)), probability: v.number() }),
      nutrition: v.object({
        calories: v.object({
          confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
          standardDeviation: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.number(),
        }),
        carbs: v.object({
          confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
          standardDeviation: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.number(),
        }),
        fat: v.object({
          confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
          standardDeviation: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.number(),
        }),
        protein: v.object({
          confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
          standardDeviation: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.number(),
        }),
        recipesUsed: v.pipe(v.number(), v.integer()),
      }),
      recipes: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            title: v.pipe(v.string(), v.minCodePoints(1)),
            url: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodImagesClassifyHandler = defineHandler({
  query: v.object({
    imageUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
    ),
  }),
  response: v.pipe(
    v.object({ category: v.pipe(v.string(), v.minCodePoints(1)), probability: v.number() }),
    v.description(''),
  ),
})

export const getFoodIngredientsAutocompleteHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    metaInformation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
    language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          aisle: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
          id: v.optional(v.pipe(v.number(), v.integer())),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          possibleUnits: v.optional(v.array(v.string())),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const postFoodIngredientsGlycemicLoadHandler = defineHandler({
  query: v.partial(
    v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
  ),
  json: v.pipe(v.object({ ingredients: v.array(v.string()) }), v.description('')),
  response: v.pipe(
    v.object({
      ingredients: v.pipe(
        v.array(
          v.object({
            glycemicIndex: v.number(),
            glycemicLoad: v.number(),
            id: v.pipe(v.number(), v.integer()),
            original: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalGlycemicLoad: v.number(),
    }),
    v.description(''),
  ),
})

export const postFoodIngredientsMapHandler = defineHandler({
  json: v.pipe(
    v.object({ ingredients: v.array(v.string()), servings: v.number() }),
    v.description(''),
  ),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          ingredientImage: v.pipe(v.string(), v.minCodePoints(1)),
          meta: v.array(v.string()),
          original: v.pipe(v.string(), v.minCodePoints(1)),
          originalName: v.pipe(v.string(), v.minCodePoints(1)),
          products: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                title: v.pipe(v.string(), v.minCodePoints(1)),
                upc: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getFoodIngredientsSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    addChildren: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    minProteinPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxProteinPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [90] }),
      ),
    ),
    minFatPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxFatPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [90] }),
      ),
    ),
    minCarbsPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxCarbsPercent: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [90] }),
      ),
    ),
    metaInformation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
    sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
  }),
  response: v.pipe(
    v.object({
      number: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      results: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalResults: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const getFoodIngredientsSubstitutesHandler = defineHandler({
  query: v.object({ ingredientName: v.pipe(v.string(), v.metadata({ examples: ['butter'] })) }),
  response: v.pipe(
    v.object({
      ingredient: v.pipe(v.string(), v.minCodePoints(1)),
      message: v.pipe(v.string(), v.minCodePoints(1)),
      substitutes: v.array(v.string()),
    }),
    v.description(''),
  ),
})

export const getFoodIngredientsIdAmountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [9266] }),
    ),
  }),
  query: v.object({
    nutrient: v.pipe(v.string(), v.metadata({ examples: ['protein'] })),
    target: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2] }),
    ),
    unit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['oz'] }))),
  }),
  response: v.pipe(
    v.object({ amount: v.number(), unit: v.pipe(v.string(), v.minCodePoints(1)) }),
    v.description(''),
  ),
})

export const getFoodIngredientsIdInformationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [9266] }),
    ),
  }),
  query: v.partial(
    v.object({
      amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [150] }),
      ),
      unit: v.pipe(v.string(), v.metadata({ examples: ['grams'] })),
    }),
  ),
  response: v.pipe(
    v.object({
      aisle: v.pipe(v.string(), v.minCodePoints(1)),
      amount: v.number(),
      categoryPath: v.array(v.string()),
      consistency: v.pipe(v.string(), v.minCodePoints(1)),
      estimatedCost: v.object({ unit: v.pipe(v.string(), v.minCodePoints(1)), value: v.number() }),
      id: v.pipe(v.number(), v.integer()),
      image: v.pipe(v.string(), v.minCodePoints(1)),
      meta: v.array(v.object({})),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      nameClean: v.pipe(v.string(), v.minCodePoints(1)),
      nutrition: v.object({
        caloricBreakdown: v.object({
          percentCarbs: v.number(),
          percentFat: v.number(),
          percentProtein: v.number(),
        }),
        nutrients: v.pipe(
          v.array(
            v.object({
              amount: v.number(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              percentOfDailyNeeds: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        properties: v.pipe(
          v.array(
            v.object({
              amount: v.number(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              unit: v.string(),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        weightPerServing: v.object({
          amount: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      }),
      original: v.pipe(v.string(), v.minCodePoints(1)),
      originalName: v.pipe(v.string(), v.minCodePoints(1)),
      possibleUnits: v.array(v.string()),
      shoppingListUnits: v.array(v.string()),
      unit: v.string(),
      unitLong: v.string(),
      unitShort: v.string(),
    }),
    v.description(''),
  ),
})

export const getFoodIngredientsIdSubstitutesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1001] }),
    ),
  }),
  response: v.pipe(
    v.object({
      ingredient: v.pipe(v.string(), v.minCodePoints(1)),
      message: v.pipe(v.string(), v.minCodePoints(1)),
      substitutes: v.array(v.string()),
    }),
    v.description(''),
  ),
})

export const getFoodJokesRandomHandler = defineHandler({
  response: v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')),
})

export const getFoodMenuItemsSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    minCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    maxCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [800] }),
      ),
    ),
    minCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    maxFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    addMenuItemInformation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(false), v.literal(true)]),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      menuItems: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
            servings: v.optional(
              v.object({
                number: v.number(),
                size: v.number(),
                unit: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      number: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      totalMenuItems: v.pipe(v.number(), v.integer()),
      type: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getFoodMenuItemsSuggestHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
    number: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(25),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodMenuItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [424571] }),
    ),
  }),
  response: v.pipe(
    v.object({
      badges: v.array(v.string()),
      breadcrumbs: v.array(v.string()),
      generatedText: v.optional(v.string()),
      id: v.pipe(v.number(), v.integer()),
      imageType: v.pipe(v.string(), v.minCodePoints(1)),
      likes: v.number(),
      nutrition: v.object({
        caloricBreakdown: v.object({
          percentCarbs: v.number(),
          percentFat: v.number(),
          percentProtein: v.number(),
        }),
        nutrients: v.pipe(
          v.array(
            v.object({
              amount: v.number(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              percentOfDailyNeeds: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
      price: v.optional(v.number()),
      restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
      servings: v.object({
        number: v.number(),
        size: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      spoonacularScore: v.optional(v.number()),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getFoodMenuItemsIdNutritionLabelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [342313] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
    showOptionalNutrients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showZeroValues: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showIngredients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
})

export const getFoodMenuItemsIdNutritionLabelPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [342313] }),
    ),
  }),
  query: v.partial(
    v.object({
      showOptionalNutrients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showZeroValues: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showIngredients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
})

export const getFoodMenuItemsIdNutritionWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1003464] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  header: v.partial(
    v.object({
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
})

export const getFoodMenuItemsIdNutritionWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [424571] }),
    ),
  }),
})

export const postFoodProductsClassifyHandler = defineHandler({
  query: v.partial(
    v.object({
      locale: v.pipe(v.picklist(['en_US', 'en_GB']), v.metadata({ examples: ['en_US'] })),
    }),
  ),
  json: v.pipe(
    v.object({
      plu_code: v.string(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
      upc: v.string(),
    }),
    v.description(''),
  ),
  response: v.pipe(
    v.object({
      breadcrumbs: v.array(v.string()),
      category: v.pipe(v.string(), v.minCodePoints(1)),
      cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
      image: v.pipe(v.string(), v.minCodePoints(1)),
      usdaCode: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const postFoodProductsClassifyBatchHandler = defineHandler({
  query: v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })) })),
  json: v.pipe(
    v.pipe(
      v.array(
        v.object({
          plu_code: v.string(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
          upc: v.string(),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          breadcrumbs: v.array(v.string()),
          category: v.pipe(v.string(), v.minCodePoints(1)),
          cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          usdaCode: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getFoodProductsSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    minCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    maxCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [800] }),
      ),
    ),
    minCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    maxFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    addProductInformation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(false), v.literal(true)]),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      number: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      products: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalProducts: v.pipe(v.number(), v.integer()),
      type: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getFoodProductsSuggestHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
    number: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      results: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodProductsUpcUpcHandler = defineHandler({
  param: v.object({
    upc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [41631000564] }),
    ),
  }),
  response: v.pipe(
    v.object({
      badges: v.array(v.string()),
      breadcrumbs: v.array(v.string()),
      generatedText: v.pipe(v.string(), v.minCodePoints(1)),
      id: v.pipe(v.number(), v.integer()),
      imageType: v.pipe(v.string(), v.minCodePoints(1)),
      importantBadges: v.array(v.string()),
      ingredientCount: v.optional(v.pipe(v.number(), v.integer())),
      ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
      ingredients: v.pipe(
        v.array(
          v.object({
            description: v.optional(v.any()),
            name: v.string(),
            safety_level: v.optional(v.any()),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      likes: v.number(),
      nutrition: v.object({
        caloricBreakdown: v.object({
          percentCarbs: v.number(),
          percentFat: v.number(),
          percentProtein: v.number(),
        }),
        nutrients: v.pipe(
          v.array(
            v.object({
              amount: v.number(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              percentOfDailyNeeds: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
      price: v.number(),
      servings: v.object({
        number: v.number(),
        size: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      spoonacularScore: v.number(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getFoodProductsUpcUpcComparableHandler = defineHandler({
  param: v.object({
    upc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [33698816271] }),
    ),
  }),
  response: v.pipe(
    v.object({
      comparableProducts: v.object({
        calories: v.array(v.object({})),
        likes: v.array(v.object({})),
        price: v.array(v.object({})),
        protein: v.pipe(
          v.array(
            v.object({
              difference: v.number(),
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        spoonacularScore: v.pipe(
          v.array(
            v.object({
              difference: v.number(),
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        sugar: v.array(v.object({})),
      }),
    }),
    v.description(''),
  ),
})

export const getFoodProductsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [22347] }),
    ),
  }),
  response: v.pipe(
    v.object({
      aisle: v.pipe(v.string(), v.minCodePoints(1)),
      badges: v.array(v.string()),
      breadcrumbs: v.array(v.string()),
      generatedText: v.optional(v.any()),
      id: v.pipe(v.number(), v.integer()),
      imageType: v.pipe(v.string(), v.minCodePoints(1)),
      importantBadges: v.array(v.string()),
      ingredientCount: v.pipe(v.number(), v.integer()),
      ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
      ingredients: v.pipe(
        v.array(
          v.object({
            description: v.optional(v.any()),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            safety_level: v.optional(v.any()),
          }),
        ),
        v.minLength(0),
      ),
      likes: v.number(),
      nutrition: v.object({
        caloricBreakdown: v.object({
          percentCarbs: v.number(),
          percentFat: v.number(),
          percentProtein: v.number(),
        }),
        nutrients: v.pipe(
          v.array(
            v.object({
              amount: v.number(),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              percentOfDailyNeeds: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
      price: v.number(),
      servings: v.object({
        number: v.number(),
        size: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      spoonacularScore: v.number(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getFoodProductsIdNutritionLabelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [22347] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
    showOptionalNutrients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showZeroValues: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showIngredients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
})

export const getFoodProductsIdNutritionLabelPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [22347] }),
    ),
  }),
  query: v.partial(
    v.object({
      showOptionalNutrients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showZeroValues: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showIngredients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
})

export const getFoodProductsIdNutritionWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [7657] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  header: v.partial(
    v.object({
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
})

export const getFoodProductsIdNutritionWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [7657] }),
    ),
  }),
})

export const getFoodRestaurantsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['beach cafe'] })),
      lat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [37.7786357] }),
      ),
      lng: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [-122.3918135] }),
      ),
      distance: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
      budget: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [20] }),
      ),
      cuisine: v.pipe(v.string(), v.metadata({ examples: ['italian'] })),
      'min-rating': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [4.4] }),
      ),
      'is-open': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      sort: v.pipe(v.string(), v.metadata({ examples: ['distance'] })),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      restaurants: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            address: v.partial(
              v.object({
                city: v.string(),
                country: v.string(),
                lat: v.number(),
                latitude: v.number(),
                lon: v.number(),
                longitude: v.number(),
                state: v.string(),
                street_addr: v.string(),
                street_addr_2: v.string(),
                zipcode: v.string(),
              }),
            ),
            aggregated_rating_count: v.pipe(v.number(), v.integer()),
            cuisines: v.array(v.string()),
            delivery_enabled: v.boolean(),
            description: v.string(),
            dollar_signs: v.pipe(v.number(), v.integer()),
            food_photos: v.array(v.string()),
            is_open: v.boolean(),
            local_hours: v.partial(
              v.object({
                delivery: v.partial(
                  v.object({
                    Friday: v.string(),
                    Monday: v.string(),
                    Saturday: v.string(),
                    Sunday: v.string(),
                    Thursday: v.string(),
                    Tuesday: v.string(),
                    Wednesday: v.string(),
                  }),
                ),
                dine_in: v.partial(
                  v.object({
                    Friday: v.string(),
                    Monday: v.string(),
                    Saturday: v.string(),
                    Sunday: v.string(),
                    Thursday: v.string(),
                    Tuesday: v.string(),
                    Wednesday: v.string(),
                  }),
                ),
                operational: v.partial(
                  v.object({
                    Friday: v.string(),
                    Monday: v.string(),
                    Saturday: v.string(),
                    Sunday: v.string(),
                    Thursday: v.string(),
                    Tuesday: v.string(),
                    Wednesday: v.string(),
                  }),
                ),
                pickup: v.partial(
                  v.object({
                    Friday: v.string(),
                    Monday: v.string(),
                    Saturday: v.string(),
                    Sunday: v.string(),
                    Thursday: v.string(),
                    Tuesday: v.string(),
                    Wednesday: v.string(),
                  }),
                ),
              }),
            ),
            logo_photos: v.array(v.string()),
            miles: v.number(),
            name: v.string(),
            offers_first_party_delivery: v.boolean(),
            offers_third_party_delivery: v.boolean(),
            phone_number: v.pipe(v.number(), v.integer()),
            pickup_enabled: v.boolean(),
            store_photos: v.array(v.partial(v.object({}))),
            type: v.string(),
            weighted_rating_value: v.number(),
          }),
        ),
      ),
    }),
  ),
})

export const getFoodSearchHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['apple'] })),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      limit: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      searchResults: v.pipe(
        v.array(
          v.object({
            name: v.pipe(v.string(), v.minCodePoints(1)),
            results: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    content: v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
                    id: v.string(),
                    image: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                    link: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    relevance: v.number(),
                    type: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            totalResults: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalResults: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const getFoodSiteSearchHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['past'] })) }),
  response: v.pipe(
    v.object({
      Articles: v.pipe(
        v.array(
          v.object({
            dataPoints: v.optional(v.array(v.partial(v.object({})))),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      'Grocery Products': v.pipe(
        v.array(
          v.object({
            dataPoints: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    key: v.pipe(v.string(), v.minCodePoints(1)),
                    value: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      'Menu Items': v.pipe(
        v.array(
          v.object({
            dataPoints: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    key: v.pipe(v.string(), v.minCodePoints(1)),
                    value: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      Recipes: v.pipe(
        v.array(
          v.object({
            dataPoints: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    key: v.pipe(v.string(), v.minCodePoints(1)),
                    value: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodTriviaRandomHandler = defineHandler({
  response: v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')),
})

export const getFoodVideosSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
    cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
    diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
    includeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] }))),
    excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
    minLength: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxLength: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [999] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      totalResults: v.pipe(v.number(), v.integer()),
      videos: v.pipe(
        v.array(
          v.object({
            length: v.pipe(v.number(), v.integer()),
            rating: v.number(),
            shortTitle: v.pipe(v.string(), v.minCodePoints(1)),
            thumbnail: v.pipe(v.string(), v.minCodePoints(1)),
            title: v.pipe(v.string(), v.minCodePoints(1)),
            views: v.pipe(v.number(), v.integer()),
            youTubeId: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodWineDescriptionHandler = defineHandler({
  query: v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })) }),
  response: v.pipe(
    v.object({ wineDescription: v.pipe(v.string(), v.minCodePoints(1)) }),
    v.description(''),
  ),
})

export const getFoodWineDishesHandler = defineHandler({
  query: v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['malbec'] })) }),
  response: v.pipe(
    v.object({ pairings: v.array(v.string()), text: v.pipe(v.string(), v.minCodePoints(1)) }),
    v.description(''),
  ),
})

export const getFoodWinePairingHandler = defineHandler({
  query: v.object({
    food: v.pipe(v.string(), v.metadata({ examples: ['steak'] })),
    maxPrice: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      pairedWines: v.array(v.string()),
      pairingText: v.pipe(v.string(), v.minCodePoints(1)),
      productMatches: v.pipe(
        v.array(
          v.object({
            averageRating: v.number(),
            description: v.optional(v.any()),
            id: v.pipe(v.number(), v.integer()),
            imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            price: v.pipe(v.string(), v.minCodePoints(1)),
            ratingCount: v.pipe(v.number(), v.integer()),
            score: v.number(),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getFoodWineRecommendationHandler = defineHandler({
  query: v.object({
    wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })),
    maxPrice: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    minRating: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0.7] }),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [3], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      recommendedWines: v.pipe(
        v.array(
          v.object({
            averageRating: v.number(),
            description: v.pipe(v.string(), v.minCodePoints(1)),
            id: v.pipe(v.number(), v.integer()),
            imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
            link: v.pipe(v.string(), v.minCodePoints(1)),
            price: v.pipe(v.string(), v.minCodePoints(1)),
            ratingCount: v.pipe(v.number(), v.integer()),
            score: v.number(),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalFound: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const getMealplannerGenerateHandler = defineHandler({
  query: v.partial(
    v.object({
      timeFrame: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
      targetCalories: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2000] }),
      ),
      diet: v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] })),
      exclude: v.pipe(v.string(), v.metadata({ examples: ['shellfish, olives'] })),
    }),
  ),
  response: v.pipe(
    v.object({
      meals: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            readyInMinutes: v.pipe(v.number(), v.integer()),
            servings: v.number(),
            sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      nutrients: v.object({
        calories: v.number(),
        carbohydrates: v.number(),
        fat: v.number(),
        protein: v.number(),
      }),
    }),
    v.description(''),
  ),
})

export const deleteMealplannerUsernameDayDateHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
  }),
  query: v.object({ hash: v.string() }),
  response: v.object({}),
})

export const postMealplannerUsernameItemsHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
  query: v.object({ hash: v.string() }),
  json: v.pipe(
    v.object({
      date: v.number(),
      position: v.pipe(v.number(), v.integer()),
      slot: v.pipe(v.number(), v.integer()),
      type: v.pipe(v.string(), v.minCodePoints(1)),
      value: v.object({
        ingredients: v.pipe(
          v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    }),
    v.description(''),
  ),
  response: v.pipe(v.object({}), v.description('')),
})

export const deleteMealplannerUsernameItemsIdHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [15678] }),
    ),
  }),
  query: v.object({ hash: v.string() }),
  response: v.object({}),
})

export const getMealplannerUsernameShoppingListHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
  query: v.object({ hash: v.string() }),
  response: v.pipe(
    v.object({
      aisles: v.pipe(
        v.array(
          v.object({
            aisle: v.pipe(v.string(), v.minCodePoints(1)),
            items: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    cost: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    ingredientId: v.pipe(v.number(), v.integer()),
                    measures: v.optional(
                      v.object({
                        metric: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        original: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        us: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      }),
                    ),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    pantryItem: v.boolean(),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      cost: v.number(),
      endDate: v.number(),
      startDate: v.number(),
    }),
    v.description(''),
  ),
})

export const postMealplannerUsernameShoppingListItemsHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
  query: v.object({ hash: v.string() }),
  json: v.pipe(
    v.object({
      aisle: v.pipe(v.string(), v.minCodePoints(1)),
      item: v.pipe(v.string(), v.minCodePoints(1)),
      parse: v.boolean(),
    }),
    v.description(''),
  ),
  response: v.pipe(
    v.object({
      aisles: v.pipe(
        v.array(
          v.object({
            aisle: v.pipe(v.string(), v.minCodePoints(1)),
            items: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    cost: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    ingredientId: v.pipe(v.number(), v.integer()),
                    measures: v.optional(
                      v.object({
                        metric: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        original: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        us: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      }),
                    ),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    pantryItem: v.boolean(),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      cost: v.number(),
      endDate: v.number(),
      startDate: v.number(),
    }),
    v.description(''),
  ),
})

export const deleteMealplannerUsernameShoppingListItemsIdHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [15678] }),
    ),
  }),
  query: v.object({ hash: v.string() }),
  response: v.object({}),
})

export const postMealplannerUsernameShoppingListStartDateEndDateHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
    'end-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-07'] })),
  }),
  query: v.object({ hash: v.string() }),
  response: v.pipe(
    v.object({
      aisles: v.pipe(
        v.array(
          v.object({
            aisle: v.pipe(v.string(), v.minCodePoints(1)),
            items: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    cost: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    ingredientId: v.pipe(v.number(), v.integer()),
                    measures: v.optional(
                      v.object({
                        metric: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        original: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                        us: v.object({
                          amount: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      }),
                    ),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    pantryItem: v.boolean(),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      cost: v.number(),
      endDate: v.number(),
      startDate: v.number(),
    }),
    v.description(''),
  ),
})

export const getMealplannerUsernameTemplatesHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
  query: v.object({ hash: v.string() }),
  response: v.pipe(
    v.object({
      templates: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const postMealplannerUsernameTemplatesHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
  query: v.object({ hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })) }),
  response: v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.object({
            day: v.pipe(v.number(), v.integer()),
            position: v.pipe(v.number(), v.integer()),
            slot: v.pipe(v.number(), v.integer()),
            type: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.optional(
              v.partial(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  imageType: v.pipe(v.string(), v.minCodePoints(1)),
                  servings: v.number(),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
            ),
          }),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      publishAsPublic: v.boolean(),
    }),
    v.description(''),
  ),
})

export const getMealplannerUsernameTemplatesIdHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [15678] }),
    ),
  }),
  query: v.object({ hash: v.string() }),
  response: v.pipe(
    v.object({
      days: v.pipe(
        v.array(
          v.object({
            day: v.pipe(v.string(), v.minCodePoints(1)),
            items: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    position: v.pipe(v.number(), v.integer()),
                    slot: v.pipe(v.number(), v.integer()),
                    type: v.pipe(v.string(), v.minCodePoints(1)),
                    value: v.optional(
                      v.object({
                        id: v.number(),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            nutritionSummary: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryBreakfast: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryDinner: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryLunch: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      id: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const deleteMealplannerUsernameTemplatesIdHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [15678] }),
    ),
  }),
  query: v.object({ hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })) }),
  response: v.object({}),
})

export const getMealplannerUsernameWeekStartDateHandler = defineHandler({
  param: v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
    'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
  }),
  query: v.object({ hash: v.string() }),
  response: v.pipe(
    v.object({
      days: v.pipe(
        v.array(
          v.object({
            date: v.number(),
            day: v.pipe(v.string(), v.minCodePoints(1)),
            items: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    position: v.pipe(v.number(), v.integer()),
                    slot: v.pipe(v.number(), v.integer()),
                    type: v.pipe(v.string(), v.minCodePoints(1)),
                    value: v.optional(
                      v.object({
                        id: v.number(),
                        imageType: v.string(),
                        servings: v.number(),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            nutritionSummary: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryBreakfast: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryDinner: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
            nutritionSummaryLunch: v.optional(
              v.object({
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const postRecipesAnalyzeHandler = defineHandler({
  query: v.partial(
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      includeNutrition: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      includeTaste: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      ingredients: v.array(v.string()),
      instructions: v.string(),
      servings: v.pipe(v.number(), v.integer()),
      title: v.string(),
    }),
  ),
  response: v.object({}),
})

export const postRecipesAnalyzeInstructionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
  response: v.pipe(
    v.object({
      equipment: v.pipe(
        v.array(v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) })),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      ingredients: v.pipe(
        v.array(v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) })),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      parsedInstructions: v.pipe(
        v.array(
          v.object({
            name: v.string(),
            steps: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    equipment: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            id: v.number(),
                            image: v.pipe(v.string(), v.minCodePoints(1)),
                            localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                            name: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    ingredients: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            id: v.number(),
                            image: v.pipe(v.string(), v.minCodePoints(1)),
                            localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                            name: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    number: v.number(),
                    step: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getRecipesAutocompleteHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getRecipesComplexSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
    cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
    excludeCuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['greek'] }))),
    diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
    intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['gluten'] }))),
    equipment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pan'] }))),
    includeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] }))),
    excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
    type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
    instructionsRequired: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    fillIngredients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    addRecipeInformation: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    addRecipeNutrition: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coffeebean'] }))),
    tags: v.optional(v.string()),
    recipeBoxId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2468] }),
      ),
    ),
    titleMatch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crock Pot'] }))),
    maxReadyTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    ignorePantry: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
    sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
    sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
    minCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    maxCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [800] }),
      ),
    ),
    minFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    maxFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minAlcohol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxAlcohol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCaffeine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCaffeine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCopper: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCopper: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCalcium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCalcium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCholine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCholine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCholesterol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCholesterol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFluoride: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFluoride: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSaturatedFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSaturatedFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminA: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminA: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminD: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminD: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminE: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminE: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminK: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminK: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB1: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB1: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB2: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB2: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB5: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB5: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB3: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB3: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB6: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB6: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB12: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB12: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFiber: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFiber: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFolate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFolate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFolicAcid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFolicAcid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minIodine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxIodine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minIron: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxIron: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minMagnesium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxMagnesium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minManganese: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxManganese: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minPhosphorus: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxPhosphorus: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minPotassium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxPotassium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSelenium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSelenium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSodium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSodium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSugar: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSugar: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minZinc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxZinc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    limitLicense: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.pipe(
    v.object({
      number: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      results: v.pipe(
        v.array(
          v.object({
            calories: v.number(),
            carbs: v.pipe(v.string(), v.minCodePoints(1)),
            fat: v.pipe(v.string(), v.minCodePoints(1)),
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            protein: v.pipe(v.string(), v.minCodePoints(1)),
            title: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalResults: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const getRecipesConvertHandler = defineHandler({
  query: v.object({
    ingredientName: v.pipe(v.string(), v.metadata({ examples: ['flour'] })),
    sourceAmount: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [2.5] }),
    ),
    sourceUnit: v.pipe(v.string(), v.metadata({ examples: ['cups'] })),
    targetUnit: v.pipe(v.string(), v.metadata({ examples: ['grams'] })),
  }),
  response: v.pipe(
    v.object({
      answer: v.pipe(v.string(), v.minCodePoints(1)),
      sourceAmount: v.number(),
      sourceUnit: v.pipe(v.string(), v.minCodePoints(1)),
      targetAmount: v.number(),
      targetUnit: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const postRecipesCuisineHandler = defineHandler({
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
  response: v.pipe(
    v.object({
      confidence: v.number(),
      cuisine: v.pipe(v.string(), v.minCodePoints(1)),
      cuisines: v.array(v.string()),
    }),
    v.description(''),
  ),
})

export const getRecipesExtractHandler = defineHandler({
  query: v.object({
    url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'] }),
    ),
    forceExtraction: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    analyze: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    includeNutrition: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeTaste: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  response: v.pipe(
    v.object({
      aggregateLikes: v.pipe(v.number(), v.integer()),
      analyzedInstructions: v.array(v.object({})),
      cheap: v.boolean(),
      creditsText: v.pipe(v.string(), v.minCodePoints(1)),
      cuisines: v.array(v.string()),
      dairyFree: v.boolean(),
      diets: v.array(v.string()),
      dishTypes: v.array(v.string()),
      extendedIngredients: v.pipe(
        v.array(
          v.object({
            aisle: v.pipe(v.string(), v.minCodePoints(1)),
            amount: v.number(),
            consitency: v.pipe(v.string(), v.minCodePoints(1)),
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            measures: v.optional(
              v.object({
                metric: v.object({
                  amount: v.number(),
                  unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                  unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                }),
                us: v.object({
                  amount: v.number(),
                  unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                  unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                }),
              }),
            ),
            meta: v.optional(v.array(v.string())),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            original: v.pipe(v.string(), v.minCodePoints(1)),
            originalName: v.pipe(v.string(), v.minCodePoints(1)),
            unit: v.pipe(v.string(), v.minCodePoints(0)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      gaps: v.pipe(v.string(), v.minCodePoints(1)),
      glutenFree: v.boolean(),
      healthScore: v.number(),
      id: v.pipe(v.number(), v.integer()),
      image: v.pipe(v.string(), v.minCodePoints(1)),
      imageType: v.pipe(v.string(), v.minCodePoints(1)),
      instructions: v.string(),
      ketogenic: v.boolean(),
      license: v.pipe(v.string(), v.minCodePoints(1)),
      lowFodmap: v.boolean(),
      occasions: v.array(v.string()),
      pricePerServing: v.number(),
      readyInMinutes: v.pipe(v.number(), v.integer()),
      servings: v.number(),
      sourceName: v.pipe(v.string(), v.minCodePoints(1)),
      sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
      spoonacularScore: v.number(),
      spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
      summary: v.pipe(v.string(), v.minCodePoints(1)),
      sustainable: v.boolean(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
      vegan: v.boolean(),
      vegetarian: v.boolean(),
      veryHealthy: v.boolean(),
      veryPopular: v.boolean(),
      weightWatcherSmartPoints: v.number(),
      whole30: v.boolean(),
      winePairing: v.object({
        pairedWines: v.array(v.string()),
        pairingText: v.pipe(v.string(), v.minCodePoints(1)),
        productMatches: v.pipe(
          v.array(
            v.object({
              averageRating: v.number(),
              description: v.pipe(v.string(), v.minCodePoints(1)),
              id: v.pipe(v.number(), v.integer()),
              imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
              price: v.pipe(v.string(), v.minCodePoints(1)),
              ratingCount: v.pipe(v.number(), v.integer()),
              score: v.number(),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    }),
    v.description(''),
  ),
})

export const getRecipesFindByIngredientsHandler = defineHandler({
  query: v.object({
    ingredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['carrots,tomatoes'] }))),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    limitLicense: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
    ranking: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    ignorePantry: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          likes: v.pipe(v.number(), v.integer()),
          missedIngredientCount: v.pipe(v.number(), v.integer()),
          missedIngredients: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                amount: v.number(),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                meta: v.optional(v.array(v.string())),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                original: v.pipe(v.string(), v.minCodePoints(1)),
                originalName: v.pipe(v.string(), v.minCodePoints(1)),
                unit: v.pipe(v.string(), v.minCodePoints(0)),
                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          title: v.pipe(v.string(), v.minCodePoints(1)),
          unusedIngredients: v.pipe(v.array(v.object({})), v.minLength(0)),
          usedIngredientCount: v.number(),
          usedIngredients: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                amount: v.number(),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                meta: v.optional(v.array(v.string())),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                original: v.pipe(v.string(), v.minCodePoints(1)),
                originalName: v.pipe(v.string(), v.minCodePoints(1)),
                unit: v.pipe(v.string(), v.minCodePoints(0)),
                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getRecipesFindByNutrientsHandler = defineHandler({
  query: v.object({
    minCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxCarbs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    maxProtein: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    maxCalories: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [800] }),
      ),
    ),
    minFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    maxFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minAlcohol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxAlcohol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCaffeine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCaffeine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCopper: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCopper: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCalcium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCalcium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCholine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCholine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minCholesterol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxCholesterol: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFluoride: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFluoride: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSaturatedFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSaturatedFat: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminA: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminA: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminD: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminD: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminE: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminE: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminK: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminK: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB1: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB1: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB2: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB2: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB5: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB5: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB3: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB3: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB6: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB6: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minVitaminB12: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxVitaminB12: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFiber: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFiber: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFolate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFolate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minFolicAcid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxFolicAcid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minIodine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxIodine: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minIron: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxIron: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minMagnesium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxMagnesium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minManganese: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxManganese: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minPhosphorus: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxPhosphorus: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minPotassium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxPotassium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSelenium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSelenium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSodium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSodium: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minSugar: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxSugar: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    minZinc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    maxZinc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(900),
      ),
    ),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    random: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    limitLicense: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          calories: v.number(),
          carbs: v.pipe(v.string(), v.minCodePoints(1)),
          fat: v.pipe(v.string(), v.minCodePoints(1)),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          protein: v.pipe(v.string(), v.minCodePoints(1)),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getRecipesGuessNutritionHandler = defineHandler({
  query: v.object({
    title: v.pipe(v.string(), v.metadata({ examples: ['Spaghetti Aglio et Olio'] })),
  }),
  response: v.pipe(
    v.object({
      calories: v.object({
        confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
        standardDeviation: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.number(),
      }),
      carbs: v.object({
        confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
        standardDeviation: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.number(),
      }),
      fat: v.object({
        confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
        standardDeviation: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.number(),
      }),
      protein: v.object({
        confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
        standardDeviation: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.number(),
      }),
      recipesUsed: v.pipe(v.number(), v.integer()),
    }),
    v.description(''),
  ),
})

export const getRecipesInformationBulkHandler = defineHandler({
  query: v.object({
    ids: v.pipe(v.string(), v.metadata({ examples: ['715538,716429'] })),
    includeNutrition: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          aggregateLikes: v.pipe(v.number(), v.integer()),
          analyzedInstructions: v.array(v.string()),
          cheap: v.boolean(),
          creditsText: v.pipe(v.string(), v.minCodePoints(1)),
          cuisines: v.array(v.string()),
          dairyFree: v.boolean(),
          diets: v.array(v.string()),
          dishTypes: v.array(v.string()),
          extendedIngredients: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                amount: v.number(),
                consitency: v.pipe(v.string(), v.minCodePoints(1)),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                measures: v.optional(
                  v.object({
                    metric: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                    us: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                  }),
                ),
                meta: v.optional(v.array(v.string())),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                original: v.pipe(v.string(), v.minCodePoints(1)),
                originalName: v.pipe(v.string(), v.minCodePoints(1)),
                unit: v.pipe(v.string(), v.minCodePoints(0)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          gaps: v.pipe(v.string(), v.minCodePoints(1)),
          glutenFree: v.boolean(),
          healthScore: v.number(),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          instructions: v.string(),
          ketogenic: v.boolean(),
          license: v.pipe(v.string(), v.minCodePoints(1)),
          lowFodmap: v.boolean(),
          occasions: v.array(v.string()),
          pricePerServing: v.number(),
          readyInMinutes: v.pipe(v.number(), v.integer()),
          servings: v.number(),
          sourceName: v.pipe(v.string(), v.minCodePoints(1)),
          sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          spoonacularScore: v.number(),
          spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          summary: v.pipe(v.string(), v.minCodePoints(1)),
          sustainable: v.boolean(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
          vegan: v.boolean(),
          vegetarian: v.boolean(),
          veryHealthy: v.boolean(),
          veryPopular: v.boolean(),
          weightWatcherSmartPoints: v.number(),
          whole30: v.boolean(),
          winePairing: v.object({
            pairedWines: v.array(v.string()),
            pairingText: v.pipe(v.string(), v.minCodePoints(1)),
            productMatches: v.pipe(
              v.array(
                v.object({
                  averageRating: v.number(),
                  description: v.pipe(v.string(), v.minCodePoints(1)),
                  id: v.pipe(v.number(), v.integer()),
                  imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                  link: v.pipe(v.string(), v.minCodePoints(1)),
                  price: v.pipe(v.string(), v.minCodePoints(1)),
                  ratingCount: v.pipe(v.number(), v.integer()),
                  score: v.number(),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const postRecipesParseIngredientsHandler = defineHandler({
  query: v.partial(
    v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
  ),
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          aisle: v.pipe(v.string(), v.minCodePoints(1)),
          amount: v.number(),
          consistency: v.pipe(v.string(), v.minCodePoints(1)),
          estimatedCost: v.object({
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          meta: v.array(v.string()),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          nameClean: v.pipe(v.string(), v.minCodePoints(1)),
          nutrition: v.object({
            caloricBreakdown: v.object({
              percentCarbs: v.number(),
              percentFat: v.number(),
              percentProtein: v.number(),
            }),
            flavonoids: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  unit: v.string(),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            nutrients: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  percentOfDailyNeeds: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            properties: v.pipe(
              v.array(
                v.object({
                  amount: v.number(),
                  name: v.pipe(v.string(), v.minCodePoints(1)),
                  unit: v.string(),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
            weightPerServing: v.object({
              amount: v.number(),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          }),
          original: v.pipe(v.string(), v.minCodePoints(1)),
          originalName: v.pipe(v.string(), v.minCodePoints(1)),
          possibleUnits: v.array(v.string()),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          unitLong: v.pipe(v.string(), v.minCodePoints(1)),
          unitShort: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getRecipesQueriesAnalyzeHandler = defineHandler({
  query: v.object({
    q: v.pipe(v.string(), v.metadata({ examples: ['salmon with fusilli and no nuts'] })),
  }),
  response: v.pipe(
    v.object({
      cuisines: v.array(v.string()),
      dishes: v.pipe(
        v.array(
          v.object({
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      ingredients: v.pipe(
        v.array(
          v.object({
            image: v.pipe(v.string(), v.minCodePoints(1)),
            include: v.boolean(),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      modifiers: v.array(v.string()),
    }),
    v.description(''),
  ),
})

export const getRecipesQuickAnswerHandler = defineHandler({
  query: v.object({
    q: v.pipe(v.string(), v.metadata({ examples: ['How much vitamin c is in 2 apples?'] })),
  }),
  response: v.pipe(
    v.object({
      answer: v.pipe(v.string(), v.minCodePoints(1)),
      image: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getRecipesRandomHandler = defineHandler({
  query: v.object({
    limitLicense: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
    tags: v.optional(v.string()),
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  response: v.pipe(
    v.object({
      recipes: v.pipe(
        v.array(
          v.object({
            aggregateLikes: v.number(),
            analyzedInstructions: v.optional(v.array(v.object({}))),
            cheap: v.boolean(),
            creditsText: v.pipe(v.string(), v.minCodePoints(1)),
            cuisines: v.optional(v.array(v.string())),
            dairyFree: v.boolean(),
            diets: v.optional(v.array(v.string())),
            dishTypes: v.optional(v.array(v.string())),
            extendedIngredients: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    amount: v.number(),
                    consitency: v.pipe(v.string(), v.minCodePoints(1)),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    measures: v.optional(
                      v.object({
                        metric: v.object({
                          amount: v.number(),
                          unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                          unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                        us: v.object({
                          amount: v.number(),
                          unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                          unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                      }),
                    ),
                    meta: v.optional(v.array(v.string())),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    original: v.pipe(v.string(), v.minCodePoints(1)),
                    originalName: v.pipe(v.string(), v.minCodePoints(1)),
                    unit: v.pipe(v.string(), v.minCodePoints(0)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            gaps: v.pipe(v.string(), v.minCodePoints(1)),
            glutenFree: v.boolean(),
            healthScore: v.number(),
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            imageType: v.pipe(v.string(), v.minCodePoints(1)),
            instructions: v.string(),
            ketogenic: v.boolean(),
            license: v.pipe(v.string(), v.minCodePoints(1)),
            lowFodmap: v.boolean(),
            occasions: v.optional(v.array(v.string())),
            pricePerServing: v.number(),
            readyInMinutes: v.pipe(v.number(), v.integer()),
            servings: v.number(),
            sourceName: v.pipe(v.string(), v.minCodePoints(1)),
            sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
            spoonacularScore: v.number(),
            spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
            summary: v.pipe(v.string(), v.minCodePoints(1)),
            sustainable: v.boolean(),
            title: v.pipe(v.string(), v.minCodePoints(1)),
            vegan: v.boolean(),
            vegetarian: v.boolean(),
            veryHealthy: v.boolean(),
            veryPopular: v.boolean(),
            weightWatcherSmartPoints: v.number(),
            whole30: v.boolean(),
            winePairing: v.optional(
              v.object({
                pairedWines: v.array(v.string()),
                pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                productMatches: v.pipe(
                  v.array(
                    v.object({
                      averageRating: v.number(),
                      description: v.pipe(v.string(), v.minCodePoints(1)),
                      id: v.pipe(v.number(), v.integer()),
                      imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                      link: v.pipe(v.string(), v.minCodePoints(1)),
                      price: v.pipe(v.string(), v.minCodePoints(1)),
                      ratingCount: v.pipe(v.number(), v.integer()),
                      score: v.number(),
                      title: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const postRecipesVisualizeEquipmentHandler = defineHandler({
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
})

export const postRecipesVisualizeIngredientsHandler = defineHandler({
  query: v.partial(
    v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
  ),
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
})

export const postRecipesVisualizeNutritionHandler = defineHandler({
  query: v.partial(
    v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
  ),
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
})

export const postRecipesVisualizePriceEstimatorHandler = defineHandler({
  query: v.partial(
    v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
  ),
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
})

export const postRecipesVisualizeRecipeHandler = defineHandler({
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
  response: v.pipe(v.object({ url: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')),
})

export const postRecipesVisualizeTasteHandler = defineHandler({
  query: v.partial(
    v.object({
      language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })),
      normalize: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      rgb: v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'content-type': v.pipe(
        v.picklist([
          'application/x-www-form-urlencoded',
          'application/json',
          'multipart/form-data',
        ]),
        v.metadata({ examples: ['application/json'] }),
      ),
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  form: v.string(),
})

export const getRecipesIdAnalyzedInstructionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [324694] }),
    ),
  }),
  query: v.partial(
    v.object({
      stepBreakdown: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      equipment: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      ingredients: v.pipe(
        v.array(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      parsedInstructions: v.pipe(
        v.array(
          v.object({
            name: v.string(),
            steps: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    equipment: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.number(), v.integer()),
                            image: v.pipe(v.string(), v.minCodePoints(1)),
                            localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                            name: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    ingredients: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.number(), v.integer()),
                            image: v.pipe(v.string(), v.minCodePoints(1)),
                            localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                            name: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    number: v.number(),
                    step: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getRecipesIdCardHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [4632] }),
    ),
  }),
  query: v.partial(
    v.object({
      mask: v.pipe(v.string(), v.metadata({ examples: ['ellipseMask'] })),
      backgroundImage: v.pipe(v.string(), v.metadata({ examples: ['background1'] })),
      backgroundColor: v.pipe(v.string(), v.metadata({ examples: ['ffffff'] })),
      fontColor: v.pipe(v.string(), v.metadata({ examples: ['333333'] })),
    }),
  ),
  response: v.object({}),
})

export const getRecipesIdEquipmentWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [44860] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
})

export const getRecipesIdEquipmentWidgetJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1003464] }),
    ),
  }),
  response: v.pipe(
    v.object({
      equipment: v.pipe(
        v.array(
          v.object({
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getRecipesIdEquipmentWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [44860] }),
    ),
  }),
})

export const getRecipesIdInformationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [716429] }),
    ),
  }),
  query: v.object({
    includeNutrition: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.pipe(
    v.object({
      aggregateLikes: v.pipe(v.number(), v.integer()),
      analyzedInstructions: v.array(v.object({})),
      cheap: v.boolean(),
      creditsText: v.pipe(v.string(), v.minCodePoints(1)),
      cuisines: v.array(v.string()),
      dairyFree: v.boolean(),
      diets: v.array(v.string()),
      dishTypes: v.array(v.string()),
      extendedIngredients: v.pipe(
        v.array(
          v.object({
            aisle: v.pipe(v.string(), v.minCodePoints(1)),
            amount: v.number(),
            consitency: v.pipe(v.string(), v.minCodePoints(1)),
            id: v.pipe(v.number(), v.integer()),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            measures: v.optional(
              v.object({
                metric: v.object({
                  amount: v.number(),
                  unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                  unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                }),
                us: v.object({
                  amount: v.number(),
                  unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                  unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                }),
              }),
            ),
            meta: v.optional(v.array(v.string())),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            original: v.pipe(v.string(), v.minCodePoints(1)),
            originalName: v.pipe(v.string(), v.minCodePoints(1)),
            unit: v.pipe(v.string(), v.minCodePoints(0)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      gaps: v.pipe(v.string(), v.minCodePoints(1)),
      glutenFree: v.boolean(),
      healthScore: v.number(),
      id: v.pipe(v.number(), v.integer()),
      image: v.pipe(v.string(), v.minCodePoints(1)),
      imageType: v.pipe(v.string(), v.minCodePoints(1)),
      instructions: v.string(),
      ketogenic: v.boolean(),
      license: v.pipe(v.string(), v.minCodePoints(1)),
      lowFodmap: v.boolean(),
      occasions: v.array(v.string()),
      pricePerServing: v.number(),
      readyInMinutes: v.pipe(v.number(), v.integer()),
      servings: v.number(),
      sourceName: v.pipe(v.string(), v.minCodePoints(1)),
      sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
      spoonacularScore: v.number(),
      spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
      summary: v.pipe(v.string(), v.minCodePoints(1)),
      sustainable: v.boolean(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
      vegan: v.boolean(),
      vegetarian: v.boolean(),
      veryHealthy: v.boolean(),
      veryPopular: v.boolean(),
      weightWatcherSmartPoints: v.number(),
      whole30: v.boolean(),
      winePairing: v.object({
        pairedWines: v.array(v.string()),
        pairingText: v.pipe(v.string(), v.minCodePoints(1)),
        productMatches: v.pipe(
          v.array(
            v.object({
              averageRating: v.number(),
              description: v.pipe(v.string(), v.minCodePoints(1)),
              id: v.pipe(v.number(), v.integer()),
              imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
              price: v.pipe(v.string(), v.minCodePoints(1)),
              ratingCount: v.pipe(v.number(), v.integer()),
              score: v.number(),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    }),
    v.description(''),
  ),
})

export const getRecipesIdIngredientWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
    measure: v.optional(v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] }))),
  }),
})

export const getRecipesIdIngredientWidgetJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1003464] }),
    ),
  }),
  response: v.pipe(
    v.object({
      ingredients: v.pipe(
        v.array(
          v.object({
            amount: v.optional(
              v.object({
                metric: v.object({
                  unit: v.pipe(v.string(), v.minCodePoints(0)),
                  value: v.number(),
                }),
                us: v.object({ unit: v.pipe(v.string(), v.minCodePoints(0)), value: v.number() }),
              }),
            ),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description(''),
  ),
})

export const getRecipesIdIngredientWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
  query: v.partial(
    v.object({
      measure: v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
    }),
  ),
})

export const getRecipesIdNutritionLabelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [641166] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
    showOptionalNutrients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showZeroValues: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    showIngredients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
})

export const getRecipesIdNutritionLabelPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [641166] }),
    ),
  }),
  query: v.partial(
    v.object({
      showOptionalNutrients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showZeroValues: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      showIngredients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
})

export const getRecipesIdNutritionWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  header: v.partial(
    v.object({
      accept: v.pipe(
        v.picklist(['application/json', 'text/html', 'media/*']),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
})

export const getRecipesIdNutritionWidgetJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1003464] }),
    ),
  }),
  response: v.pipe(
    v.object({
      bad: v.pipe(
        v.array(
          v.object({
            amount: v.pipe(v.string(), v.minCodePoints(1)),
            indented: v.boolean(),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            percentOfDailyNeeds: v.number(),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      calories: v.pipe(v.string(), v.minCodePoints(1)),
      carbs: v.pipe(v.string(), v.minCodePoints(1)),
      fat: v.pipe(v.string(), v.minCodePoints(1)),
      good: v.pipe(
        v.array(
          v.object({
            amount: v.pipe(v.string(), v.minCodePoints(1)),
            indented: v.boolean(),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            percentOfDailyNeeds: v.number(),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      protein: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getRecipesIdNutritionWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
})

export const getRecipesIdPriceBreakdownWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
  query: v.object({
    defaultCss: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
})

export const getRecipesIdPriceBreakdownWidgetJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1003464] }),
    ),
  }),
  response: v.pipe(
    v.object({
      ingredients: v.pipe(
        v.array(
          v.object({
            amount: v.optional(
              v.object({
                metric: v.object({
                  unit: v.pipe(v.string(), v.minCodePoints(0)),
                  value: v.number(),
                }),
                us: v.object({ unit: v.pipe(v.string(), v.minCodePoints(0)), value: v.number() }),
              }),
            ),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            price: v.number(),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      totalCost: v.number(),
      totalCostPerServing: v.number(),
    }),
    v.description(''),
  ),
})

export const getRecipesIdPriceBreakdownWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1082038] }),
    ),
  }),
})

export const getRecipesIdSimilarHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [715538] }),
    ),
  }),
  query: v.object({
    number: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    limitLicense: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.pipe(
    v.pipe(
      v.array(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          readyInMinutes: v.pipe(v.number(), v.integer()),
          servings: v.number(),
          sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
      v.minLength(0),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description(''),
  ),
})

export const getRecipesIdSummaryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [4632] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      summary: v.pipe(v.string(), v.minCodePoints(1)),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})

export const getRecipesIdTasteWidgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [69095] }),
    ),
  }),
  query: v.object({
    normalize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
    rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
  }),
})

export const getRecipesIdTasteWidgetJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [69095] }),
    ),
  }),
  query: v.object({
    normalize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(false), v.literal(true)]),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.pipe(
    v.object({
      bitterness: v.number(),
      fattiness: v.number(),
      saltiness: v.number(),
      savoriness: v.number(),
      sourness: v.number(),
      spiciness: v.number(),
      sweetness: v.number(),
    }),
    v.description(''),
  ),
})

export const getRecipesIdTasteWidgetPngHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [69095] }),
    ),
  }),
  query: v.partial(
    v.object({
      normalize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      rgb: v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
    }),
  ),
})

export const postUsersConnectHandler = defineHandler({
  json: v.pipe(
    v.object({
      email: v.pipe(v.string(), v.minCodePoints(1)),
      firstName: v.pipe(v.string(), v.minCodePoints(1)),
      lastName: v.pipe(v.string(), v.minCodePoints(1)),
      username: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
  response: v.pipe(
    v.object({
      hash: v.pipe(v.string(), v.minCodePoints(1)),
      username: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    v.description(''),
  ),
})
