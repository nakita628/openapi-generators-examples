import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const foodHandler = new Hono()
  .get(
    '/food/converse',
    sValidator(
      'query',
      z.object({
        text: z.string().meta({ examples: ['donut recipes'] }),
        contextId: z
          .string()
          .meta({ examples: ['342938'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/converse/suggest',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/customFoods/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/detect',
    sValidator(
      'header',
      z.object({
        'content-type': z
          .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
    sValidator('form', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/images/analyze',
    sValidator(
      'query',
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/images/classify',
    sValidator(
      'query',
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/autocomplete',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/ingredients/glycemicLoad',
    sValidator(
      'query',
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ ingredients: z.array(z.string()) }).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/ingredients/map',
    sValidator(
      'json',
      z
        .object({ ingredients: z.array(z.string()), servings: z.number() })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/search',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/substitutes',
    sValidator('query', z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/amount',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/information',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/substitutes',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/food/jokes/random', (c) => { throw new Error('Not implemented') })
  .get(
    '/food/menuItems/search',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/suggest',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionLabel',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionLabel.png',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionWidget',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/html', 'media/*'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionWidget.png',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/products/classify',
    sValidator(
      'query',
      z.object({
        locale: z
          .enum(['en_US', 'en_GB'])
          .meta({ examples: ['en_US'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/products/classifyBatch',
    sValidator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(z.object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() }))
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/search',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/suggest',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/upc/:upc',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/upc/:upc/comparable',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionLabel',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionLabel.png',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionWidget',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/html', 'media/*'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionWidget.png',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/restaurants/search',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/search',
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ examples: ['apple'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/site/search',
    sValidator('query', z.object({ query: z.string().meta({ examples: ['past'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/food/trivia/random', (c) => { throw new Error('Not implemented') })
  .get(
    '/food/videos/search',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/description',
    sValidator('query', z.object({ wine: z.string().meta({ examples: ['merlot'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/dishes',
    sValidator('query', z.object({ wine: z.string().meta({ examples: ['malbec'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/pairing',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/recommendation',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
