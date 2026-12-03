import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptParamsSchema = z
  .enum(['application/json', 'text/html', 'media/*'])
  .meta({ examples: ['application/json'] })
export const ContentTypeParamsSchema = z
  .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
  .meta({ examples: ['application/json'] })
export const DefaultCssParamsSchema = z
  .stringbool()
  .default(true)
  .meta({ examples: [false] })
export const HashParamsSchema = z.string()
export const IdParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [1] })
export const IgnorePantryParamsSchema = z
  .stringbool()
  .default(false)
  .meta({ examples: [false] })
export const IncludeNutritionParamsSchema = z.stringbool().default(false)
export const IncludeTasteParamsSchema = z
  .stringbool()
  .default(false)
  .meta({ examples: [false] })
export const IngredientsParamsSchema = z.string().meta({ examples: ['carrots,tomatoes'] })
export const LanguageParamsSchema = z.enum(['en', 'de']).meta({ examples: ['en'] })
export const LimitLicenseParamsSchema = z
  .stringbool()
  .default(true)
  .meta({ examples: [true] })
export const NumberParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(10)
  .meta({ examples: [10] })
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(900),
)
export const QueryParamsSchema = z.string().meta({ examples: ['burger'] })
export const RgbParamsSchema = z.string().meta({ examples: ['75,192,192'] })
export const TagsParamsSchema = z.string()
export const UsernameParamsSchema = z.string().meta({ examples: ['dsky'] })

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getFoodConverseHandler = defineHandler({
  query: z.object({
    text: z.string().meta({ examples: ['donut recipes'] }),
    contextId: z
      .string()
      .meta({ examples: ['342938'] })
      .exactOptional(),
  }),
  response: z
    .object({ answerText: z.string().min(1), media: z.array(z.object({})) })
    .meta({ description: '' }),
})

export const getFoodConverseSuggestHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['tell'] }),
    number: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: z
    .object({
      suggests: z.object({
        _: z
          .array(z.object({ name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
      words: z.array(z.object({})),
    })
    .meta({ description: '' }),
})

export const getFoodCustomFoodsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    username: z.string().meta({ examples: ['dsky'] }),
    hash: z.string().meta({ examples: ['4b5v4398573406'] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      customFoods: z
        .array(
          z.object({
            id: z.int(),
            imageUrl: z.string().min(1),
            price: z.number(),
            servings: z.number(),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      number: z.int(),
      offset: z.int(),
      type: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const postFoodDetectHandler = defineHandler({
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
  response: z
    .object({
      annotations: z
        .array(
          z.object({
            annotation: z.string().min(1),
            image: z.string().min(1),
            tag: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodImagesAnalyzeHandler = defineHandler({
  query: z.object({
    imageUrl: z
      .string()
      .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
  }),
  response: z
    .object({
      category: z.object({ name: z.string().min(1), probability: z.number() }),
      nutrition: z.object({
        calories: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        carbs: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        fat: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        protein: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        recipesUsed: z.int(),
      }),
      recipes: z
        .array(
          z.object({
            id: z.int(),
            imageType: z.string().min(1),
            title: z.string().min(1),
            url: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodImagesClassifyHandler = defineHandler({
  query: z.object({
    imageUrl: z
      .string()
      .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
  }),
  response: z
    .object({ category: z.string().min(1), probability: z.number() })
    .meta({ description: '' }),
})

export const getFoodIngredientsAutocompleteHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    metaInformation: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    intolerances: z
      .string()
      .meta({ examples: ['egg'] })
      .exactOptional(),
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        aisle: z.string().min(1).exactOptional(),
        id: z.int().exactOptional(),
        image: z.string().min(1),
        name: z.string().min(1),
        possibleUnits: z.array(z.string()).exactOptional(),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const postFoodIngredientsGlycemicLoadHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  json: z.object({ ingredients: z.array(z.string()) }).meta({ description: '' }),
  response: z
    .object({
      ingredients: z
        .array(
          z.object({
            glycemicIndex: z.number(),
            glycemicLoad: z.number(),
            id: z.int(),
            original: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalGlycemicLoad: z.number(),
    })
    .meta({ description: '' }),
})

export const postFoodIngredientsMapHandler = defineHandler({
  json: z
    .object({ ingredients: z.array(z.string()), servings: z.number() })
    .meta({ description: '' }),
  response: z
    .array(
      z.object({
        ingredientImage: z.string().min(1),
        meta: z.array(z.string()),
        original: z.string().min(1),
        originalName: z.string().min(1),
        products: z
          .array(z.object({ id: z.int(), title: z.string().min(1), upc: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getFoodIngredientsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    addChildren: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    minProteinPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxProteinPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [90] })
      .exactOptional(),
    minFatPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxFatPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [90] })
      .exactOptional(),
    minCarbsPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxCarbsPercent: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [90] })
      .exactOptional(),
    metaInformation: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    intolerances: z
      .string()
      .meta({ examples: ['egg'] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['calories'] })
      .exactOptional(),
    sortDirection: z
      .string()
      .meta({ examples: ['asc'] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  response: z
    .object({
      number: z.int(),
      offset: z.int(),
      results: z
        .array(z.object({ id: z.int(), image: z.string().min(1), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalResults: z.int(),
    })
    .meta({ description: '' }),
})

export const getFoodIngredientsSubstitutesHandler = defineHandler({
  query: z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) }),
  response: z
    .object({
      ingredient: z.string().min(1),
      message: z.string().min(1),
      substitutes: z.array(z.string()),
    })
    .meta({ description: '' }),
})

export const getFoodIngredientsIdAmountHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [9266] }),
  }),
  query: z.object({
    nutrient: z.string().meta({ examples: ['protein'] }),
    target: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2] }),
    unit: z
      .string()
      .meta({ examples: ['oz'] })
      .exactOptional(),
  }),
  response: z.object({ amount: z.number(), unit: z.string().min(1) }).meta({ description: '' }),
})

export const getFoodIngredientsIdInformationHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [9266] }),
  }),
  query: z.object({
    amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [150] })
      .exactOptional(),
    unit: z
      .string()
      .meta({ examples: ['grams'] })
      .exactOptional(),
  }),
  response: z
    .object({
      aisle: z.string().min(1),
      amount: z.number(),
      categoryPath: z.array(z.string()),
      consistency: z.string().min(1),
      estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
      id: z.int(),
      image: z.string().min(1),
      meta: z.array(z.object({})),
      name: z.string().min(1),
      nameClean: z.string().min(1),
      nutrition: z.object({
        caloricBreakdown: z.object({
          percentCarbs: z.number(),
          percentFat: z.number(),
          percentProtein: z.number(),
        }),
        nutrients: z
          .array(
            z.object({
              amount: z.number(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
              unit: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        properties: z
          .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        weightPerServing: z.object({ amount: z.number(), unit: z.string().min(1) }),
      }),
      original: z.string().min(1),
      originalName: z.string().min(1),
      possibleUnits: z.array(z.string()),
      shoppingListUnits: z.array(z.string()),
      unit: z.string(),
      unitLong: z.string(),
      unitShort: z.string(),
    })
    .meta({ description: '' }),
})

export const getFoodIngredientsIdSubstitutesHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1001] }),
  }),
  response: z
    .object({
      ingredient: z.string().min(1),
      message: z.string().min(1),
      substitutes: z.array(z.string()),
    })
    .meta({ description: '' }),
})

export const getFoodJokesRandomHandler = defineHandler({
  response: z.object({ text: z.string().min(1) }).meta({ description: '' }),
})

export const getFoodMenuItemsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    minCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    maxCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [800] })
      .exactOptional(),
    minCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    maxFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    addMenuItemInformation: z
      .stringbool()
      .pipe(z.union([z.literal(false), z.literal(true)]))
      .meta({ examples: [true] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      menuItems: z
        .array(
          z.object({
            id: z.int(),
            image: z.string().min(1),
            imageType: z.string().min(1),
            restaurantChain: z.string().min(1),
            servings: z
              .object({ number: z.number(), size: z.number(), unit: z.string().min(1) })
              .exactOptional(),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      number: z.int(),
      offset: z.int(),
      totalMenuItems: z.int(),
      type: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getFoodMenuItemsSuggestHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['chicke'] }),
    number: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(25),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      results: z
        .array(z.object({ id: z.int(), title: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodMenuItemsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [424571] }),
  }),
  response: z
    .object({
      badges: z.array(z.string()),
      breadcrumbs: z.array(z.string()),
      generatedText: z.string().exactOptional(),
      id: z.int(),
      imageType: z.string().min(1),
      likes: z.number(),
      nutrition: z.object({
        caloricBreakdown: z.object({
          percentCarbs: z.number(),
          percentFat: z.number(),
          percentProtein: z.number(),
        }),
        nutrients: z
          .array(
            z.object({
              amount: z.number(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
              unit: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
      price: z.number().exactOptional(),
      restaurantChain: z.string().min(1),
      servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
      spoonacularScore: z.number().exactOptional(),
      title: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getFoodMenuItemsIdNutritionLabelHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [342313] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getFoodMenuItemsIdNutritionLabelPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [342313] }),
  }),
  query: z.object({
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getFoodMenuItemsIdNutritionWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1003464] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
})

export const getFoodMenuItemsIdNutritionWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [424571] }),
  }),
})

export const postFoodProductsClassifyHandler = defineHandler({
  query: z.object({
    locale: z
      .enum(['en_US', 'en_GB'])
      .meta({ examples: ['en_US'] })
      .exactOptional(),
  }),
  json: z
    .object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() })
    .meta({ description: '' }),
  response: z
    .object({
      breadcrumbs: z.array(z.string()),
      category: z.string().min(1),
      cleanTitle: z.string().min(1),
      image: z.string().min(1),
      usdaCode: z.int(),
    })
    .meta({ description: '' }),
})

export const postFoodProductsClassifyBatchHandler = defineHandler({
  query: z.object({
    locale: z
      .string()
      .meta({ examples: ['en_US'] })
      .exactOptional(),
  }),
  json: z
    .array(z.object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() }))
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
  response: z
    .array(
      z.object({
        breadcrumbs: z.array(z.string()),
        category: z.string().min(1),
        cleanTitle: z.string().min(1),
        image: z.string().min(1),
        usdaCode: z.int(),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getFoodProductsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    minCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    maxCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [800] })
      .exactOptional(),
    minCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    maxFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    addProductInformation: z
      .stringbool()
      .pipe(z.union([z.literal(false), z.literal(true)]))
      .meta({ examples: [true] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      number: z.int(),
      offset: z.int(),
      products: z
        .array(z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalProducts: z.int(),
      type: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getFoodProductsSuggestHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['chicke'] }),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      results: z
        .array(z.object({ id: z.int(), title: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodProductsUpcUpcHandler = defineHandler({
  param: z.object({
    upc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [41631000564] }),
  }),
  response: z
    .object({
      badges: z.array(z.string()),
      breadcrumbs: z.array(z.string()),
      generatedText: z.string().min(1),
      id: z.int(),
      imageType: z.string().min(1),
      importantBadges: z.array(z.string()),
      ingredientCount: z.int().exactOptional(),
      ingredientList: z.string().min(1),
      ingredients: z
        .array(
          z.object({
            description: z.any().exactOptional(),
            name: z.string(),
            safety_level: z.any().exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      likes: z.number(),
      nutrition: z.object({
        caloricBreakdown: z.object({
          percentCarbs: z.number(),
          percentFat: z.number(),
          percentProtein: z.number(),
        }),
        nutrients: z
          .array(
            z.object({
              amount: z.number(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
              unit: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
      price: z.number(),
      servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
      spoonacularScore: z.number(),
      title: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getFoodProductsUpcUpcComparableHandler = defineHandler({
  param: z.object({
    upc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [33698816271] }),
  }),
  response: z
    .object({
      comparableProducts: z.object({
        calories: z.array(z.object({})),
        likes: z.array(z.object({})),
        price: z.array(z.object({})),
        protein: z
          .array(
            z.object({
              difference: z.number(),
              id: z.int(),
              image: z.string().min(1),
              title: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        spoonacularScore: z
          .array(
            z.object({
              difference: z.number(),
              id: z.int(),
              image: z.string().min(1),
              title: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        sugar: z.array(z.object({})),
      }),
    })
    .meta({ description: '' }),
})

export const getFoodProductsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [22347] }),
  }),
  response: z
    .object({
      aisle: z.string().min(1),
      badges: z.array(z.string()),
      breadcrumbs: z.array(z.string()),
      generatedText: z.any().exactOptional(),
      id: z.int(),
      imageType: z.string().min(1),
      importantBadges: z.array(z.string()),
      ingredientCount: z.int(),
      ingredientList: z.string().min(1),
      ingredients: z
        .array(
          z.object({
            description: z.any().exactOptional(),
            name: z.string().min(1),
            safety_level: z.any().exactOptional(),
          }),
        )
        .min(0),
      likes: z.number(),
      nutrition: z.object({
        caloricBreakdown: z.object({
          percentCarbs: z.number(),
          percentFat: z.number(),
          percentProtein: z.number(),
        }),
        nutrients: z
          .array(
            z.object({
              amount: z.number(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
              unit: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
      price: z.number(),
      servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
      spoonacularScore: z.number(),
      title: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getFoodProductsIdNutritionLabelHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [22347] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getFoodProductsIdNutritionLabelPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [22347] }),
  }),
  query: z.object({
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getFoodProductsIdNutritionWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7657] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
})

export const getFoodProductsIdNutritionWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [7657] }),
  }),
})

export const getFoodRestaurantsSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['beach cafe'] })
      .exactOptional(),
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [37.7786357] })
      .exactOptional(),
    lng: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [-122.3918135] })
      .exactOptional(),
    distance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2] })
      .exactOptional(),
    budget: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    cuisine: z
      .string()
      .meta({ examples: ['italian'] })
      .exactOptional(),
    'min-rating': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [4.4] })
      .exactOptional(),
    'is-open': z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['distance'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    restaurants: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          address: z
            .object({
              city: z.string().exactOptional(),
              country: z.string().exactOptional(),
              lat: z.number().exactOptional(),
              latitude: z.number().exactOptional(),
              lon: z.number().exactOptional(),
              longitude: z.number().exactOptional(),
              state: z.string().exactOptional(),
              street_addr: z.string().exactOptional(),
              street_addr_2: z.string().exactOptional(),
              zipcode: z.string().exactOptional(),
            })
            .exactOptional(),
          aggregated_rating_count: z.int().exactOptional(),
          cuisines: z.array(z.string()).exactOptional(),
          delivery_enabled: z.boolean().exactOptional(),
          description: z.string().exactOptional(),
          dollar_signs: z.int().exactOptional(),
          food_photos: z.array(z.string()).exactOptional(),
          is_open: z.boolean().exactOptional(),
          local_hours: z
            .object({
              delivery: z
                .object({
                  Friday: z.string().exactOptional(),
                  Monday: z.string().exactOptional(),
                  Saturday: z.string().exactOptional(),
                  Sunday: z.string().exactOptional(),
                  Thursday: z.string().exactOptional(),
                  Tuesday: z.string().exactOptional(),
                  Wednesday: z.string().exactOptional(),
                })
                .exactOptional(),
              dine_in: z
                .object({
                  Friday: z.string().exactOptional(),
                  Monday: z.string().exactOptional(),
                  Saturday: z.string().exactOptional(),
                  Sunday: z.string().exactOptional(),
                  Thursday: z.string().exactOptional(),
                  Tuesday: z.string().exactOptional(),
                  Wednesday: z.string().exactOptional(),
                })
                .exactOptional(),
              operational: z
                .object({
                  Friday: z.string().exactOptional(),
                  Monday: z.string().exactOptional(),
                  Saturday: z.string().exactOptional(),
                  Sunday: z.string().exactOptional(),
                  Thursday: z.string().exactOptional(),
                  Tuesday: z.string().exactOptional(),
                  Wednesday: z.string().exactOptional(),
                })
                .exactOptional(),
              pickup: z
                .object({
                  Friday: z.string().exactOptional(),
                  Monday: z.string().exactOptional(),
                  Saturday: z.string().exactOptional(),
                  Sunday: z.string().exactOptional(),
                  Thursday: z.string().exactOptional(),
                  Tuesday: z.string().exactOptional(),
                  Wednesday: z.string().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          logo_photos: z.array(z.string()).exactOptional(),
          miles: z.number().exactOptional(),
          name: z.string().exactOptional(),
          offers_first_party_delivery: z.boolean().exactOptional(),
          offers_third_party_delivery: z.boolean().exactOptional(),
          phone_number: z.int().exactOptional(),
          pickup_enabled: z.boolean().exactOptional(),
          store_photos: z.array(z.object({})).exactOptional(),
          type: z.string().exactOptional(),
          weighted_rating_value: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getFoodSearchHandler = defineHandler({
  query: z.object({
    query: z.string().meta({ examples: ['apple'] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      limit: z.int(),
      offset: z.int(),
      query: z.string().min(1),
      searchResults: z
        .array(
          z.object({
            name: z.string().min(1),
            results: z
              .array(
                z.object({
                  content: z.string().min(0).nullable(),
                  id: z.string(),
                  image: z.string().min(1).nullable(),
                  link: z.string().min(1).nullable(),
                  name: z.string().min(1),
                  relevance: z.number(),
                  type: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            totalResults: z.int(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalResults: z.int(),
    })
    .meta({ description: '' }),
})

export const getFoodSiteSearchHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['past'] }) }),
  response: z
    .object({
      Articles: z
        .array(
          z.object({
            dataPoints: z.array(z.object({})).exactOptional(),
            image: z.string().min(1),
            link: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      'Grocery Products': z
        .array(
          z.object({
            dataPoints: z
              .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            image: z.string().min(1),
            link: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      'Menu Items': z
        .array(
          z.object({
            dataPoints: z
              .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            image: z.string().min(1),
            link: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      Recipes: z
        .array(
          z.object({
            dataPoints: z
              .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            image: z.string().min(1),
            link: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodTriviaRandomHandler = defineHandler({
  response: z.object({ text: z.string().min(1) }).meta({ description: '' }),
})

export const getFoodVideosSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['main course'] })
      .exactOptional(),
    cuisine: z
      .string()
      .meta({ examples: ['italian'] })
      .exactOptional(),
    diet: z
      .string()
      .meta({ examples: ['vegetarian'] })
      .exactOptional(),
    includeIngredients: z
      .string()
      .meta({ examples: ['tomato,cheese'] })
      .exactOptional(),
    excludeIngredients: z
      .string()
      .meta({ examples: ['eggs'] })
      .exactOptional(),
    minLength: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxLength: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [999] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      totalResults: z.int(),
      videos: z
        .array(
          z.object({
            length: z.int(),
            rating: z.number(),
            shortTitle: z.string().min(1),
            thumbnail: z.string().min(1),
            title: z.string().min(1),
            views: z.int(),
            youTubeId: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodWineDescriptionHandler = defineHandler({
  query: z.object({ wine: z.string().meta({ examples: ['merlot'] }) }),
  response: z.object({ wineDescription: z.string().min(1) }).meta({ description: '' }),
})

export const getFoodWineDishesHandler = defineHandler({
  query: z.object({ wine: z.string().meta({ examples: ['malbec'] }) }),
  response: z
    .object({ pairings: z.array(z.string()), text: z.string().min(1) })
    .meta({ description: '' }),
})

export const getFoodWinePairingHandler = defineHandler({
  query: z.object({
    food: z.string().meta({ examples: ['steak'] }),
    maxPrice: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
  }),
  response: z
    .object({
      pairedWines: z.array(z.string()),
      pairingText: z.string().min(1),
      productMatches: z
        .array(
          z.object({
            averageRating: z.number(),
            description: z.any().exactOptional(),
            id: z.int(),
            imageUrl: z.string().min(1),
            link: z.string().min(1),
            price: z.string().min(1),
            ratingCount: z.int(),
            score: z.number(),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getFoodWineRecommendationHandler = defineHandler({
  query: z.object({
    wine: z.string().meta({ examples: ['merlot'] }),
    maxPrice: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    minRating: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0.7] })
      .exactOptional(),
    number: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [3] })
      .exactOptional(),
  }),
  response: z
    .object({
      recommendedWines: z
        .array(
          z.object({
            averageRating: z.number(),
            description: z.string().min(1),
            id: z.int(),
            imageUrl: z.string().min(1),
            link: z.string().min(1),
            price: z.string().min(1),
            ratingCount: z.int(),
            score: z.number(),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalFound: z.int(),
    })
    .meta({ description: '' }),
})

export const getMealplannerGenerateHandler = defineHandler({
  query: z.object({
    timeFrame: z
      .string()
      .meta({ examples: ['day'] })
      .exactOptional(),
    targetCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2000] })
      .exactOptional(),
    diet: z
      .string()
      .meta({ examples: ['vegetarian'] })
      .exactOptional(),
    exclude: z
      .string()
      .meta({ examples: ['shellfish, olives'] })
      .exactOptional(),
  }),
  response: z
    .object({
      meals: z
        .array(
          z.object({
            id: z.int(),
            imageType: z.string().min(1),
            readyInMinutes: z.int(),
            servings: z.number(),
            sourceUrl: z.string().min(1),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      nutrients: z.object({
        calories: z.number(),
        carbohydrates: z.number(),
        fat: z.number(),
        protein: z.number(),
      }),
    })
    .meta({ description: '' }),
})

export const deleteMealplannerUsernameDayDateHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    date: z.string().meta({ examples: ['2020-06-01'] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z.object({}),
})

export const postMealplannerUsernameItemsHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['dsky'] }) }),
  query: z.object({ hash: z.string() }),
  json: z
    .object({
      date: z.number(),
      position: z.int(),
      slot: z.int(),
      type: z.string().min(1),
      value: z.object({
        ingredients: z
          .array(z.object({ name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    })
    .meta({ description: '' }),
  response: z.object({}).meta({ description: '' }),
})

export const deleteMealplannerUsernameItemsIdHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [15678] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z.object({}),
})

export const getMealplannerUsernameShoppingListHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['dsky'] }) }),
  query: z.object({ hash: z.string() }),
  response: z
    .object({
      aisles: z
        .array(
          z.object({
            aisle: z.string().min(1),
            items: z
              .array(
                z.object({
                  aisle: z.string().min(1),
                  cost: z.number(),
                  id: z.int(),
                  ingredientId: z.int(),
                  measures: z
                    .object({
                      metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                    })
                    .exactOptional(),
                  name: z.string().min(1),
                  pantryItem: z.boolean(),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      cost: z.number(),
      endDate: z.number(),
      startDate: z.number(),
    })
    .meta({ description: '' }),
})

export const postMealplannerUsernameShoppingListItemsHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['dsky'] }) }),
  query: z.object({ hash: z.string() }),
  json: z
    .object({ aisle: z.string().min(1), item: z.string().min(1), parse: z.boolean() })
    .meta({ description: '' }),
  response: z
    .object({
      aisles: z
        .array(
          z.object({
            aisle: z.string().min(1),
            items: z
              .array(
                z.object({
                  aisle: z.string().min(1),
                  cost: z.number(),
                  id: z.int(),
                  ingredientId: z.int(),
                  measures: z
                    .object({
                      metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                    })
                    .exactOptional(),
                  name: z.string().min(1),
                  pantryItem: z.boolean(),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      cost: z.number(),
      endDate: z.number(),
      startDate: z.number(),
    })
    .meta({ description: '' }),
})

export const deleteMealplannerUsernameShoppingListItemsIdHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [15678] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z.object({}),
})

export const postMealplannerUsernameShoppingListStartDateEndDateHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    'start-date': z.string().meta({ examples: ['2020-06-01'] }),
    'end-date': z.string().meta({ examples: ['2020-06-07'] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z
    .object({
      aisles: z
        .array(
          z.object({
            aisle: z.string().min(1),
            items: z
              .array(
                z.object({
                  aisle: z.string().min(1),
                  cost: z.number(),
                  id: z.int(),
                  ingredientId: z.int(),
                  measures: z
                    .object({
                      metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                      us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                    })
                    .exactOptional(),
                  name: z.string().min(1),
                  pantryItem: z.boolean(),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      cost: z.number(),
      endDate: z.number(),
      startDate: z.number(),
    })
    .meta({ description: '' }),
})

export const getMealplannerUsernameTemplatesHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['dsky'] }) }),
  query: z.object({ hash: z.string() }),
  response: z
    .object({
      templates: z
        .array(z.object({ id: z.int(), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const postMealplannerUsernameTemplatesHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['dsky'] }) }),
  query: z.object({ hash: z.string().meta({ examples: ['4b5v4398573406'] }) }),
  response: z
    .object({
      items: z
        .array(
          z.object({
            day: z.int(),
            position: z.int(),
            slot: z.int(),
            type: z.string().min(1),
            value: z
              .object({
                id: z.int().exactOptional(),
                imageType: z.string().min(1).exactOptional(),
                servings: z.number().exactOptional(),
                title: z.string().min(1).exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
      name: z.string().min(1),
      publishAsPublic: z.boolean(),
    })
    .meta({ description: '' }),
})

export const getMealplannerUsernameTemplatesIdHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [15678] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z
    .object({
      days: z
        .array(
          z.object({
            day: z.string().min(1),
            items: z
              .array(
                z.object({
                  id: z.int(),
                  position: z.int(),
                  slot: z.int(),
                  type: z.string().min(1),
                  value: z
                    .object({
                      id: z.number(),
                      imageType: z.string().min(1),
                      title: z.string().min(1),
                    })
                    .exactOptional(),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            nutritionSummary: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryBreakfast: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryDinner: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryLunch: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      id: z.int(),
      name: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const deleteMealplannerUsernameTemplatesIdHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [15678] }),
  }),
  query: z.object({ hash: z.string().meta({ examples: ['4b5v4398573406'] }) }),
  response: z.object({}),
})

export const getMealplannerUsernameWeekStartDateHandler = defineHandler({
  param: z.object({
    username: z.string().meta({ examples: ['dsky'] }),
    'start-date': z.string().meta({ examples: ['2020-06-01'] }),
  }),
  query: z.object({ hash: z.string() }),
  response: z
    .object({
      days: z
        .array(
          z.object({
            date: z.number(),
            day: z.string().min(1),
            items: z
              .array(
                z.object({
                  id: z.int(),
                  position: z.int(),
                  slot: z.int(),
                  type: z.string().min(1),
                  value: z
                    .object({
                      id: z.number(),
                      imageType: z.string(),
                      servings: z.number(),
                      title: z.string().min(1),
                    })
                    .exactOptional(),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            nutritionSummary: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryBreakfast: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryDinner: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
            nutritionSummaryLunch: z
              .object({
                nutrients: z
                  .array(
                    z.object({
                      amount: z.number(),
                      name: z.string().min(1),
                      percentDailyNeeds: z.number(),
                      unit: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const postRecipesAnalyzeHandler = defineHandler({
  query: z.object({
    language: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    includeNutrition: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    includeTaste: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  json: z.object({
    ingredients: z.array(z.string()).exactOptional(),
    instructions: z.string().exactOptional(),
    servings: z.int().exactOptional(),
    title: z.string().exactOptional(),
  }),
  response: z.object({}),
})

export const postRecipesAnalyzeInstructionsHandler = defineHandler({
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
  response: z
    .object({
      equipment: z
        .array(z.object({ id: z.number(), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      ingredients: z
        .array(z.object({ id: z.number(), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      parsedInstructions: z
        .array(
          z.object({
            name: z.string(),
            steps: z
              .array(
                z.object({
                  equipment: z
                    .array(
                      z.object({
                        id: z.number(),
                        image: z.string().min(1),
                        localizedName: z.string().min(1),
                        name: z.string().min(1),
                      }),
                    )
                    .min(0)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  ingredients: z
                    .array(
                      z.object({
                        id: z.number(),
                        image: z.string().min(1),
                        localizedName: z.string().min(1),
                        name: z.string().min(1),
                      }),
                    )
                    .min(0)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  number: z.number(),
                  step: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getRecipesAutocompleteHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .array(z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }))
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getRecipesComplexSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['burger'] })
      .exactOptional(),
    cuisine: z
      .string()
      .meta({ examples: ['italian'] })
      .exactOptional(),
    excludeCuisine: z
      .string()
      .meta({ examples: ['greek'] })
      .exactOptional(),
    diet: z
      .string()
      .meta({ examples: ['vegetarian'] })
      .exactOptional(),
    intolerances: z
      .string()
      .meta({ examples: ['gluten'] })
      .exactOptional(),
    equipment: z
      .string()
      .meta({ examples: ['pan'] })
      .exactOptional(),
    includeIngredients: z
      .string()
      .meta({ examples: ['tomato,cheese'] })
      .exactOptional(),
    excludeIngredients: z
      .string()
      .meta({ examples: ['eggs'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['main course'] })
      .exactOptional(),
    instructionsRequired: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    fillIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    addRecipeInformation: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    addRecipeNutrition: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    author: z
      .string()
      .meta({ examples: ['coffeebean'] })
      .exactOptional(),
    tags: z.string().exactOptional(),
    recipeBoxId: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2468] })
      .exactOptional(),
    titleMatch: z
      .string()
      .meta({ examples: ['Crock Pot'] })
      .exactOptional(),
    maxReadyTime: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    ignorePantry: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['calories'] })
      .exactOptional(),
    sortDirection: z
      .string()
      .meta({ examples: ['asc'] })
      .exactOptional(),
    minCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    maxCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [800] })
      .exactOptional(),
    minFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    maxFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minAlcohol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxAlcohol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCaffeine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCaffeine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCopper: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCopper: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCalcium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCalcium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCholine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCholine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCholesterol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCholesterol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFluoride: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFluoride: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSaturatedFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSaturatedFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminA: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminA: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminC: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminC: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminD: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminD: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminE: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminE: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminK: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminK: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB1: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB1: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB2: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB2: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB5: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB5: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB3: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB3: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB6: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB6: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB12: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB12: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFiber: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFiber: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFolate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFolate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFolicAcid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFolicAcid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minIodine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxIodine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minIron: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxIron: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minMagnesium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxMagnesium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minManganese: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxManganese: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minPhosphorus: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxPhosphorus: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minPotassium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxPotassium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSelenium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSelenium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSodium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSodium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSugar: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSugar: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minZinc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxZinc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    limitLicense: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z
    .object({
      number: z.int(),
      offset: z.int(),
      results: z
        .array(
          z.object({
            calories: z.number(),
            carbs: z.string().min(1),
            fat: z.string().min(1),
            id: z.int(),
            image: z.string().min(1),
            imageType: z.string().min(1),
            protein: z.string().min(1),
            title: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalResults: z.int(),
    })
    .meta({ description: '' }),
})

export const getRecipesConvertHandler = defineHandler({
  query: z.object({
    ingredientName: z.string().meta({ examples: ['flour'] }),
    sourceAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2.5] }),
    sourceUnit: z.string().meta({ examples: ['cups'] }),
    targetUnit: z.string().meta({ examples: ['grams'] }),
  }),
  response: z
    .object({
      answer: z.string().min(1),
      sourceAmount: z.number(),
      sourceUnit: z.string().min(1),
      targetAmount: z.number(),
      targetUnit: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const postRecipesCuisineHandler = defineHandler({
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
  response: z
    .object({ confidence: z.number(), cuisine: z.string().min(1), cuisines: z.array(z.string()) })
    .meta({ description: '' }),
})

export const getRecipesExtractHandler = defineHandler({
  query: z.object({
    url: z
      .string()
      .meta({ examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'] }),
    forceExtraction: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    analyze: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    includeNutrition: z.stringbool().default(false).exactOptional(),
    includeTaste: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z
    .object({
      aggregateLikes: z.int(),
      analyzedInstructions: z.array(z.object({})),
      cheap: z.boolean(),
      creditsText: z.string().min(1),
      cuisines: z.array(z.string()),
      dairyFree: z.boolean(),
      diets: z.array(z.string()),
      dishTypes: z.array(z.string()),
      extendedIngredients: z
        .array(
          z.object({
            aisle: z.string().min(1),
            amount: z.number(),
            consitency: z.string().min(1),
            id: z.int(),
            image: z.string().min(1),
            measures: z
              .object({
                metric: z.object({
                  amount: z.number(),
                  unitLong: z.string().min(0),
                  unitShort: z.string().min(0),
                }),
                us: z.object({
                  amount: z.number(),
                  unitLong: z.string().min(0),
                  unitShort: z.string().min(0),
                }),
              })
              .exactOptional(),
            meta: z.array(z.string()).exactOptional(),
            name: z.string().min(1),
            original: z.string().min(1),
            originalName: z.string().min(1),
            unit: z.string().min(0),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      gaps: z.string().min(1),
      glutenFree: z.boolean(),
      healthScore: z.number(),
      id: z.int(),
      image: z.string().min(1),
      imageType: z.string().min(1),
      instructions: z.string(),
      ketogenic: z.boolean(),
      license: z.string().min(1),
      lowFodmap: z.boolean(),
      occasions: z.array(z.string()),
      pricePerServing: z.number(),
      readyInMinutes: z.int(),
      servings: z.number(),
      sourceName: z.string().min(1),
      sourceUrl: z.string().min(1),
      spoonacularScore: z.number(),
      spoonacularSourceUrl: z.string().min(1),
      summary: z.string().min(1),
      sustainable: z.boolean(),
      title: z.string().min(1),
      vegan: z.boolean(),
      vegetarian: z.boolean(),
      veryHealthy: z.boolean(),
      veryPopular: z.boolean(),
      weightWatcherSmartPoints: z.number(),
      whole30: z.boolean(),
      winePairing: z.object({
        pairedWines: z.array(z.string()),
        pairingText: z.string().min(1),
        productMatches: z
          .array(
            z.object({
              averageRating: z.number(),
              description: z.string().min(1),
              id: z.int(),
              imageUrl: z.string().min(1),
              link: z.string().min(1),
              price: z.string().min(1),
              ratingCount: z.int(),
              score: z.number(),
              title: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    })
    .meta({ description: '' }),
})

export const getRecipesFindByIngredientsHandler = defineHandler({
  query: z.object({
    ingredients: z
      .string()
      .meta({ examples: ['carrots,tomatoes'] })
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    limitLicense: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    ranking: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    ignorePantry: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        id: z.int(),
        image: z.string().min(1),
        imageType: z.string().min(1),
        likes: z.int(),
        missedIngredientCount: z.int(),
        missedIngredients: z
          .array(
            z.object({
              aisle: z.string().min(1),
              amount: z.number(),
              id: z.int(),
              image: z.string().min(1),
              meta: z.array(z.string()).exactOptional(),
              name: z.string().min(1),
              original: z.string().min(1),
              originalName: z.string().min(1),
              unit: z.string().min(0),
              unitLong: z.string().min(0),
              unitShort: z.string().min(0),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        title: z.string().min(1),
        unusedIngredients: z.array(z.object({})).min(0),
        usedIngredientCount: z.number(),
        usedIngredients: z
          .array(
            z.object({
              aisle: z.string().min(1),
              amount: z.number(),
              id: z.int(),
              image: z.string().min(1),
              meta: z.array(z.string()).exactOptional(),
              name: z.string().min(1),
              original: z.string().min(1),
              originalName: z.string().min(1),
              unit: z.string().min(0),
              unitLong: z.string().min(0),
              unitShort: z.string().min(0),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getRecipesFindByNutrientsHandler = defineHandler({
  query: z.object({
    minCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxCarbs: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    maxProtein: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    maxCalories: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [800] })
      .exactOptional(),
    minFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    maxFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minAlcohol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxAlcohol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCaffeine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCaffeine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCopper: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCopper: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCalcium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCalcium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCholine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCholine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minCholesterol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxCholesterol: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFluoride: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFluoride: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSaturatedFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSaturatedFat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminA: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminA: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminC: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminC: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminD: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminD: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminE: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminE: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminK: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminK: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB1: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB1: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB2: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB2: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB5: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB5: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB3: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB3: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB6: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB6: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minVitaminB12: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxVitaminB12: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFiber: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFiber: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFolate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFolate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minFolicAcid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxFolicAcid: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minIodine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxIodine: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minIron: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxIron: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minMagnesium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxMagnesium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minManganese: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxManganese: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minPhosphorus: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxPhosphorus: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minPotassium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxPotassium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSelenium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSelenium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSodium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSodium: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minSugar: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxSugar: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    minZinc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [0] })
      .exactOptional(),
    maxZinc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(900),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    random: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    limitLicense: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        calories: z.number(),
        carbs: z.string().min(1),
        fat: z.string().min(1),
        id: z.int(),
        image: z.string().min(1),
        imageType: z.string().min(1),
        protein: z.string().min(1),
        title: z.string().min(1),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getRecipesGuessNutritionHandler = defineHandler({
  query: z.object({ title: z.string().meta({ examples: ['Spaghetti Aglio et Olio'] }) }),
  response: z
    .object({
      calories: z.object({
        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
        standardDeviation: z.number(),
        unit: z.string().min(1),
        value: z.number(),
      }),
      carbs: z.object({
        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
        standardDeviation: z.number(),
        unit: z.string().min(1),
        value: z.number(),
      }),
      fat: z.object({
        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
        standardDeviation: z.number(),
        unit: z.string().min(1),
        value: z.number(),
      }),
      protein: z.object({
        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
        standardDeviation: z.number(),
        unit: z.string().min(1),
        value: z.number(),
      }),
      recipesUsed: z.int(),
    })
    .meta({ description: '' }),
})

export const getRecipesInformationBulkHandler = defineHandler({
  query: z.object({
    ids: z.string().meta({ examples: ['715538,716429'] }),
    includeNutrition: z.stringbool().default(false).exactOptional(),
  }),
  response: z
    .array(
      z.object({
        aggregateLikes: z.int(),
        analyzedInstructions: z.array(z.string()),
        cheap: z.boolean(),
        creditsText: z.string().min(1),
        cuisines: z.array(z.string()),
        dairyFree: z.boolean(),
        diets: z.array(z.string()),
        dishTypes: z.array(z.string()),
        extendedIngredients: z
          .array(
            z.object({
              aisle: z.string().min(1),
              amount: z.number(),
              consitency: z.string().min(1),
              id: z.int(),
              image: z.string().min(1),
              measures: z
                .object({
                  metric: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                  us: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                })
                .exactOptional(),
              meta: z.array(z.string()).exactOptional(),
              name: z.string().min(1),
              original: z.string().min(1),
              originalName: z.string().min(1),
              unit: z.string().min(0),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        gaps: z.string().min(1),
        glutenFree: z.boolean(),
        healthScore: z.number(),
        id: z.int(),
        image: z.string().min(1),
        imageType: z.string().min(1),
        instructions: z.string(),
        ketogenic: z.boolean(),
        license: z.string().min(1),
        lowFodmap: z.boolean(),
        occasions: z.array(z.string()),
        pricePerServing: z.number(),
        readyInMinutes: z.int(),
        servings: z.number(),
        sourceName: z.string().min(1),
        sourceUrl: z.string().min(1),
        spoonacularScore: z.number(),
        spoonacularSourceUrl: z.string().min(1),
        summary: z.string().min(1),
        sustainable: z.boolean(),
        title: z.string().min(1),
        vegan: z.boolean(),
        vegetarian: z.boolean(),
        veryHealthy: z.boolean(),
        veryPopular: z.boolean(),
        weightWatcherSmartPoints: z.number(),
        whole30: z.boolean(),
        winePairing: z.object({
          pairedWines: z.array(z.string()),
          pairingText: z.string().min(1),
          productMatches: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.string().min(1),
                id: z.int(),
                imageUrl: z.string().min(1),
                link: z.string().min(1),
                price: z.string().min(1),
                ratingCount: z.int(),
                score: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        }),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const postRecipesParseIngredientsHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
  response: z
    .array(
      z.object({
        aisle: z.string().min(1),
        amount: z.number(),
        consistency: z.string().min(1),
        estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
        id: z.int(),
        image: z.string().min(1),
        meta: z.array(z.string()),
        name: z.string().min(1),
        nameClean: z.string().min(1),
        nutrition: z.object({
          caloricBreakdown: z.object({
            percentCarbs: z.number(),
            percentFat: z.number(),
            percentProtein: z.number(),
          }),
          flavonoids: z
            .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          nutrients: z
            .array(
              z.object({
                amount: z.number(),
                name: z.string().min(1),
                percentOfDailyNeeds: z.number(),
                unit: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          properties: z
            .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          weightPerServing: z.object({ amount: z.number(), unit: z.string().min(1) }),
        }),
        original: z.string().min(1),
        originalName: z.string().min(1),
        possibleUnits: z.array(z.string()),
        unit: z.string().min(1),
        unitLong: z.string().min(1),
        unitShort: z.string().min(1),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getRecipesQueriesAnalyzeHandler = defineHandler({
  query: z.object({ q: z.string().meta({ examples: ['salmon with fusilli and no nuts'] }) }),
  response: z
    .object({
      cuisines: z.array(z.string()),
      dishes: z
        .array(z.object({ image: z.string().min(1), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      ingredients: z
        .array(
          z.object({ image: z.string().min(1), include: z.boolean(), name: z.string().min(1) }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      modifiers: z.array(z.string()),
    })
    .meta({ description: '' }),
})

export const getRecipesQuickAnswerHandler = defineHandler({
  query: z.object({ q: z.string().meta({ examples: ['How much vitamin c is in 2 apples?'] }) }),
  response: z
    .object({ answer: z.string().min(1), image: z.string().min(1) })
    .meta({ description: '' }),
})

export const getRecipesRandomHandler = defineHandler({
  query: z.object({
    limitLicense: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    tags: z.string().exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z
    .object({
      recipes: z
        .array(
          z.object({
            aggregateLikes: z.number(),
            analyzedInstructions: z.array(z.object({})).exactOptional(),
            cheap: z.boolean(),
            creditsText: z.string().min(1),
            cuisines: z.array(z.string()).exactOptional(),
            dairyFree: z.boolean(),
            diets: z.array(z.string()).exactOptional(),
            dishTypes: z.array(z.string()).exactOptional(),
            extendedIngredients: z
              .array(
                z.object({
                  aisle: z.string().min(1),
                  amount: z.number(),
                  consitency: z.string().min(1),
                  id: z.int(),
                  image: z.string().min(1),
                  measures: z
                    .object({
                      metric: z.object({
                        amount: z.number(),
                        unitLong: z.string().min(0),
                        unitShort: z.string().min(0),
                      }),
                      us: z.object({
                        amount: z.number(),
                        unitLong: z.string().min(0),
                        unitShort: z.string().min(0),
                      }),
                    })
                    .exactOptional(),
                  meta: z.array(z.string()).exactOptional(),
                  name: z.string().min(1),
                  original: z.string().min(1),
                  originalName: z.string().min(1),
                  unit: z.string().min(0),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            gaps: z.string().min(1),
            glutenFree: z.boolean(),
            healthScore: z.number(),
            id: z.int(),
            image: z.string().min(1),
            imageType: z.string().min(1),
            instructions: z.string(),
            ketogenic: z.boolean(),
            license: z.string().min(1),
            lowFodmap: z.boolean(),
            occasions: z.array(z.string()).exactOptional(),
            pricePerServing: z.number(),
            readyInMinutes: z.int(),
            servings: z.number(),
            sourceName: z.string().min(1),
            sourceUrl: z.string().min(1),
            spoonacularScore: z.number(),
            spoonacularSourceUrl: z.string().min(1),
            summary: z.string().min(1),
            sustainable: z.boolean(),
            title: z.string().min(1),
            vegan: z.boolean(),
            vegetarian: z.boolean(),
            veryHealthy: z.boolean(),
            veryPopular: z.boolean(),
            weightWatcherSmartPoints: z.number(),
            whole30: z.boolean(),
            winePairing: z
              .object({
                pairedWines: z.array(z.string()),
                pairingText: z.string().min(1),
                productMatches: z
                  .array(
                    z.object({
                      averageRating: z.number(),
                      description: z.string().min(1),
                      id: z.int(),
                      imageUrl: z.string().min(1),
                      link: z.string().min(1),
                      price: z.string().min(1),
                      ratingCount: z.int(),
                      score: z.number(),
                      title: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length),
              })
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const postRecipesVisualizeEquipmentHandler = defineHandler({
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
})

export const postRecipesVisualizeIngredientsHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
})

export const postRecipesVisualizeNutritionHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
})

export const postRecipesVisualizePriceEstimatorHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
})

export const postRecipesVisualizeRecipeHandler = defineHandler({
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
  response: z.object({ url: z.string().min(1) }).meta({ description: '' }),
})

export const postRecipesVisualizeTasteHandler = defineHandler({
  query: z.object({
    language: z
      .enum(['en', 'de'])
      .meta({ examples: ['en'] })
      .exactOptional(),
    normalize: z.stringbool().exactOptional(),
    rgb: z
      .string()
      .meta({ examples: ['75,192,192'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z
      .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
  form: z.string(),
})

export const getRecipesIdAnalyzedInstructionsHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [324694] }),
  }),
  query: z.object({
    stepBreakdown: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z
    .object({
      equipment: z
        .array(z.object({ id: z.int(), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      ingredients: z
        .array(z.object({ id: z.int(), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      parsedInstructions: z
        .array(
          z.object({
            name: z.string(),
            steps: z
              .array(
                z.object({
                  equipment: z
                    .array(
                      z.object({
                        id: z.int(),
                        image: z.string().min(1),
                        localizedName: z.string().min(1),
                        name: z.string().min(1),
                      }),
                    )
                    .min(0)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  ingredients: z
                    .array(
                      z.object({
                        id: z.int(),
                        image: z.string().min(1),
                        localizedName: z.string().min(1),
                        name: z.string().min(1),
                      }),
                    )
                    .min(0)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  number: z.number(),
                  step: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getRecipesIdCardHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [4632] }),
  }),
  query: z.object({
    mask: z
      .string()
      .meta({ examples: ['ellipseMask'] })
      .exactOptional(),
    backgroundImage: z
      .string()
      .meta({ examples: ['background1'] })
      .exactOptional(),
    backgroundColor: z
      .string()
      .meta({ examples: ['ffffff'] })
      .exactOptional(),
    fontColor: z
      .string()
      .meta({ examples: ['333333'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getRecipesIdEquipmentWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [44860] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getRecipesIdEquipmentWidgetJsonHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1003464] }),
  }),
  response: z
    .object({
      equipment: z
        .array(z.object({ image: z.string().min(1), name: z.string().min(1) }))
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getRecipesIdEquipmentWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [44860] }),
  }),
})

export const getRecipesIdInformationHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [716429] }),
  }),
  query: z.object({ includeNutrition: z.stringbool().default(false).exactOptional() }),
  response: z
    .object({
      aggregateLikes: z.int(),
      analyzedInstructions: z.array(z.object({})),
      cheap: z.boolean(),
      creditsText: z.string().min(1),
      cuisines: z.array(z.string()),
      dairyFree: z.boolean(),
      diets: z.array(z.string()),
      dishTypes: z.array(z.string()),
      extendedIngredients: z
        .array(
          z.object({
            aisle: z.string().min(1),
            amount: z.number(),
            consitency: z.string().min(1),
            id: z.int(),
            image: z.string().min(1),
            measures: z
              .object({
                metric: z.object({
                  amount: z.number(),
                  unitLong: z.string().min(0),
                  unitShort: z.string().min(0),
                }),
                us: z.object({
                  amount: z.number(),
                  unitLong: z.string().min(0),
                  unitShort: z.string().min(0),
                }),
              })
              .exactOptional(),
            meta: z.array(z.string()).exactOptional(),
            name: z.string().min(1),
            original: z.string().min(1),
            originalName: z.string().min(1),
            unit: z.string().min(0),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      gaps: z.string().min(1),
      glutenFree: z.boolean(),
      healthScore: z.number(),
      id: z.int(),
      image: z.string().min(1),
      imageType: z.string().min(1),
      instructions: z.string(),
      ketogenic: z.boolean(),
      license: z.string().min(1),
      lowFodmap: z.boolean(),
      occasions: z.array(z.string()),
      pricePerServing: z.number(),
      readyInMinutes: z.int(),
      servings: z.number(),
      sourceName: z.string().min(1),
      sourceUrl: z.string().min(1),
      spoonacularScore: z.number(),
      spoonacularSourceUrl: z.string().min(1),
      summary: z.string().min(1),
      sustainable: z.boolean(),
      title: z.string().min(1),
      vegan: z.boolean(),
      vegetarian: z.boolean(),
      veryHealthy: z.boolean(),
      veryPopular: z.boolean(),
      weightWatcherSmartPoints: z.number(),
      whole30: z.boolean(),
      winePairing: z.object({
        pairedWines: z.array(z.string()),
        pairingText: z.string().min(1),
        productMatches: z
          .array(
            z.object({
              averageRating: z.number(),
              description: z.string().min(1),
              id: z.int(),
              imageUrl: z.string().min(1),
              link: z.string().min(1),
              price: z.string().min(1),
              ratingCount: z.int(),
              score: z.number(),
              title: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      }),
    })
    .meta({ description: '' }),
})

export const getRecipesIdIngredientWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
    measure: z
      .enum(['us', 'metric'])
      .meta({ examples: ['metric'] })
      .exactOptional(),
  }),
})

export const getRecipesIdIngredientWidgetJsonHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1003464] }),
  }),
  response: z
    .object({
      ingredients: z
        .array(
          z.object({
            amount: z
              .object({
                metric: z.object({ unit: z.string().min(0), value: z.number() }),
                us: z.object({ unit: z.string().min(0), value: z.number() }),
              })
              .exactOptional(),
            image: z.string().min(1),
            name: z.string().min(1),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    })
    .meta({ description: '' }),
})

export const getRecipesIdIngredientWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
  query: z.object({
    measure: z
      .enum(['us', 'metric'])
      .meta({ examples: ['metric'] })
      .exactOptional(),
  }),
})

export const getRecipesIdNutritionLabelHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [641166] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getRecipesIdNutritionLabelPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [641166] }),
  }),
  query: z.object({
    showOptionalNutrients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showZeroValues: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    showIngredients: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getRecipesIdNutritionWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z
      .enum(['application/json', 'text/html', 'media/*'])
      .meta({ examples: ['application/json'] })
      .exactOptional(),
  }),
})

export const getRecipesIdNutritionWidgetJsonHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1003464] }),
  }),
  response: z
    .object({
      bad: z
        .array(
          z.object({
            amount: z.string().min(1),
            indented: z.boolean(),
            name: z.string().min(1),
            percentOfDailyNeeds: z.number(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      calories: z.string().min(1),
      carbs: z.string().min(1),
      fat: z.string().min(1),
      good: z
        .array(
          z.object({
            amount: z.string().min(1),
            indented: z.boolean(),
            name: z.string().min(1),
            percentOfDailyNeeds: z.number(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      protein: z.string().min(1),
    })
    .meta({ description: '' }),
})

export const getRecipesIdNutritionWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
})

export const getRecipesIdPriceBreakdownWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
  query: z.object({
    defaultCss: z
      .stringbool()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
})

export const getRecipesIdPriceBreakdownWidgetJsonHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1003464] }),
  }),
  response: z
    .object({
      ingredients: z
        .array(
          z.object({
            amount: z
              .object({
                metric: z.object({ unit: z.string().min(0), value: z.number() }),
                us: z.object({ unit: z.string().min(0), value: z.number() }),
              })
              .exactOptional(),
            image: z.string().min(1),
            name: z.string().min(1),
            price: z.number(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length),
      totalCost: z.number(),
      totalCostPerServing: z.number(),
    })
    .meta({ description: '' }),
})

export const getRecipesIdPriceBreakdownWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1082038] }),
  }),
})

export const getRecipesIdSimilarHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [715538] }),
  }),
  query: z.object({
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    limitLicense: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        id: z.int(),
        imageType: z.string().min(1),
        readyInMinutes: z.int(),
        servings: z.number(),
        sourceUrl: z.string().min(1),
        title: z.string().min(1),
      }),
    )
    .min(0)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: '' }),
})

export const getRecipesIdSummaryHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [4632] }),
  }),
  response: z
    .object({ id: z.int(), summary: z.string().min(1), title: z.string().min(1) })
    .meta({ description: '' }),
})

export const getRecipesIdTasteWidgetHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [69095] }),
  }),
  query: z.object({
    normalize: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    rgb: z
      .string()
      .meta({ examples: ['75,192,192'] })
      .exactOptional(),
  }),
})

export const getRecipesIdTasteWidgetJsonHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [69095] }),
  }),
  query: z.object({
    normalize: z
      .stringbool()
      .pipe(z.union([z.literal(false), z.literal(true)]))
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z
    .object({
      bitterness: z.number(),
      fattiness: z.number(),
      saltiness: z.number(),
      savoriness: z.number(),
      sourness: z.number(),
      spiciness: z.number(),
      sweetness: z.number(),
    })
    .meta({ description: '' }),
})

export const getRecipesIdTasteWidgetPngHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [69095] }),
  }),
  query: z.object({
    normalize: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    rgb: z
      .string()
      .meta({ examples: ['75,192,192'] })
      .exactOptional(),
  }),
})

export const postUsersConnectHandler = defineHandler({
  json: z
    .object({
      email: z.string().min(1),
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      username: z.string().min(1),
    })
    .meta({ description: '' }),
  response: z
    .object({ hash: z.string().min(1), username: z.string().min(1) })
    .meta({ description: '' }),
})
