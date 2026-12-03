import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodConverse: t.procedure
    .input(type({ text: 'string', 'contextId?': 'string' }))
    .output(
      type({
        answerText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        media: type(type({})).array(),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodConverseSuggest: t.procedure
    .input(type({ query: 'string', 'number?': 'number' }))
    .output(
      type({
        suggests: type({
          _: type(
            type(
              type({
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        words: type(type({})).array(),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodCustomFoodsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        username: 'string',
        hash: 'string',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        customFoods: type(
          type(
            type({
              id: 'number.integer',
              imageUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              price: 'number',
              servings: 'number',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        number: 'number.integer',
        offset: 'number.integer',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodDetect: t.procedure
    .output(
      type({
        annotations: type(
          type(
            type({
              annotation: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              tag: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesAnalyze: t.procedure
    .input(type({ imageUrl: 'string' }))
    .output(
      type({
        category: type({
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          probability: 'number',
        }),
        nutrition: type({
          calories: type({
            confidenceRange95Percent: type({ max: 'number', min: 'number' }),
            standardDeviation: 'number',
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            value: 'number',
          }),
          carbs: type({
            confidenceRange95Percent: type({ max: 'number', min: 'number' }),
            standardDeviation: 'number',
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            value: 'number',
          }),
          fat: type({
            confidenceRange95Percent: type({ max: 'number', min: 'number' }),
            standardDeviation: 'number',
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            value: 'number',
          }),
          protein: type({
            confidenceRange95Percent: type({ max: 'number', min: 'number' }),
            standardDeviation: 'number',
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            value: 'number',
          }),
          recipesUsed: 'number.integer',
        }),
        recipes: type(
          type(
            type({
              id: 'number.integer',
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              url: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodImagesClassify: t.procedure
    .input(type({ imageUrl: 'string' }))
    .output(
      type({
        category: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        probability: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsAutocomplete: t.procedure
    .input(
      type({
        'query?': 'string',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'metaInformation?': 'boolean',
        'intolerances?': 'string',
        'language?': "'en' | 'de'",
      }),
    )
    .output(
      type(
        type(
          type({
            'aisle?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'id?': 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'possibleUnits?': 'string[]',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsGlycemicLoad: t.procedure
    .input(type({ 'language?': "'en' | 'de'", ingredients: 'string[]' }))
    .output(
      type({
        ingredients: type(
          type(
            type({
              glycemicIndex: 'number',
              glycemicLoad: 'number',
              id: 'number.integer',
              original: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalGlycemicLoad: 'number',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodIngredientsMap: t.procedure
    .input(type({ ingredients: 'string[]', servings: 'number' }).describe(''))
    .output(
      type(
        type(
          type({
            ingredientImage: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            meta: 'string[]',
            original: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            originalName: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            products: type(
              type(
                type({
                  id: 'number.integer',
                  title: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  upc: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'addChildren?': 'boolean',
        'minProteinPercent?': 'number',
        'maxProteinPercent?': 'number',
        'minFatPercent?': 'number',
        'maxFatPercent?': 'number',
        'minCarbsPercent?': 'number',
        'maxCarbsPercent?': 'number',
        'metaInformation?': 'boolean',
        'intolerances?': 'string',
        'sort?': 'string',
        'sortDirection?': 'string',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'language?': "'en' | 'de'",
      }),
    )
    .output(
      type({
        number: 'number.integer',
        offset: 'number.integer',
        results: type(
          type(
            type({
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalResults: 'number.integer',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsSubstitutes: t.procedure
    .input(type({ ingredientName: 'string' }))
    .output(
      type({
        ingredient: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        message: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        substitutes: 'string[]',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdAmount: t.procedure
    .input(type({ id: 'number', nutrient: 'string', target: 'number', 'unit?': 'string' }))
    .output(
      type({
        amount: 'number',
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdInformation: t.procedure
    .input(type({ id: 'number', 'amount?': 'number', 'unit?': 'string' }))
    .output(
      type({
        aisle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        amount: 'number',
        categoryPath: 'string[]',
        consistency: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        estimatedCost: type({
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          value: 'number',
        }),
        id: 'number.integer',
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        meta: type(type({})).array(),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        nameClean: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        nutrition: type({
          caloricBreakdown: type({
            percentCarbs: 'number',
            percentFat: 'number',
            percentProtein: 'number',
          }),
          nutrients: type(
            type(
              type({
                amount: 'number',
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                percentOfDailyNeeds: 'number',
                unit: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          properties: type(
            type(
              type({
                amount: 'number',
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                unit: 'string',
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          weightPerServing: type({
            amount: 'number',
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        }),
        original: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        originalName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        possibleUnits: 'string[]',
        shoppingListUnits: 'string[]',
        unit: 'string',
        unitLong: 'string',
        unitShort: 'string',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientsIdSubstitutes: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        ingredient: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        message: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        substitutes: 'string[]',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodJokesRandom: t.procedure
    .output(
      type({
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'minCalories?': 'number',
        'maxCalories?': 'number',
        'minCarbs?': 'number',
        'maxCarbs?': 'number',
        'minProtein?': 'number',
        'maxProtein?': 'number',
        'minFat?': 'number',
        'maxFat?': 'number',
        'addMenuItemInformation?': 'false | true',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        menuItems: type(
          type(
            type({
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              restaurantChain: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'servings?': type({
                number: 'number',
                size: 'number',
                unit: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        number: 'number.integer',
        offset: 'number.integer',
        totalMenuItems: 'number.integer',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsSuggest: t.procedure
    .input(type({ query: 'string', 'number?': 'number >= 1 & number <= 25' }))
    .output(
      type({
        results: type(
          type(
            type({
              id: 'number.integer',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsId: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        badges: 'string[]',
        breadcrumbs: 'string[]',
        'generatedText?': 'string',
        id: 'number.integer',
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        likes: 'number',
        nutrition: type({
          caloricBreakdown: type({
            percentCarbs: 'number',
            percentFat: 'number',
            percentProtein: 'number',
          }),
          nutrients: type(
            type(
              type({
                amount: 'number',
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                percentOfDailyNeeds: 'number',
                unit: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        'price?': 'number',
        restaurantChain: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        servings: type({
          number: 'number',
          size: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'spoonacularScore?': 'number',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabel: t.procedure
    .input(
      type({
        id: 'number',
        'defaultCss?': 'boolean',
        'showOptionalNutrients?': 'boolean',
        'showZeroValues?': 'boolean',
        'showIngredients?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionLabelPng: t.procedure
    .input(
      type({
        id: 'number',
        'showOptionalNutrients?': 'boolean',
        'showZeroValues?': 'boolean',
        'showIngredients?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodMenuItemsIdNutritionWidgetPng: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFoodProductsClassify: t.procedure
    .input(
      type({
        'locale?': "'en_US' | 'en_GB'",
        plu_code: 'string',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        upc: 'string',
      }),
    )
    .output(
      type({
        breadcrumbs: 'string[]',
        category: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cleanTitle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        usdaCode: 'number.integer',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodProductsClassifyBatch: t.procedure
    .input(
      type({
        'locale?': 'string',
        body: type(
          type(
            type({
              plu_code: 'string',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              upc: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(''),
      }),
    )
    .output(
      type(
        type(
          type({
            breadcrumbs: 'string[]',
            category: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            cleanTitle: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            usdaCode: 'number.integer',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'minCalories?': 'number',
        'maxCalories?': 'number',
        'minCarbs?': 'number',
        'maxCarbs?': 'number',
        'minProtein?': 'number',
        'maxProtein?': 'number',
        'minFat?': 'number',
        'maxFat?': 'number',
        'addProductInformation?': 'false | true',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        number: 'number.integer',
        offset: 'number.integer',
        products: type(
          type(
            type({
              id: 'number.integer',
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalProducts: 'number.integer',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsSuggest: t.procedure
    .input(type({ query: 'string', 'number?': 'number.integer >= 1 & number.integer <= 25' }))
    .output(
      type({
        results: type(
          type(
            type({
              id: 'number.integer',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpc: t.procedure
    .input(type({ upc: 'number' }))
    .output(
      type({
        badges: 'string[]',
        breadcrumbs: 'string[]',
        generatedText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        id: 'number.integer',
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        importantBadges: 'string[]',
        'ingredientCount?': 'number.integer',
        ingredientList: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ingredients: type(
          type(
            type({ 'description?': 'unknown', name: 'string', 'safety_level?': 'unknown' }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        likes: 'number',
        nutrition: type({
          caloricBreakdown: type({
            percentCarbs: 'number',
            percentFat: 'number',
            percentProtein: 'number',
          }),
          nutrients: type(
            type(
              type({
                amount: 'number',
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                percentOfDailyNeeds: 'number',
                unit: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        price: 'number',
        servings: type({
          number: 'number',
          size: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        spoonacularScore: 'number',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsUpcUpcComparable: t.procedure
    .input(type({ upc: 'number' }))
    .output(
      type({
        comparableProducts: type({
          calories: type(type({})).array(),
          likes: type(type({})).array(),
          price: type(type({})).array(),
          protein: type(
            type(
              type({
                difference: 'number',
                id: 'number.integer',
                image: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                title: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          spoonacularScore: type(
            type(
              type({
                difference: 'number',
                id: 'number.integer',
                image: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                title: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          sugar: type(type({})).array(),
        }),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsId: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        aisle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        badges: 'string[]',
        breadcrumbs: 'string[]',
        'generatedText?': 'unknown',
        id: 'number.integer',
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        importantBadges: 'string[]',
        ingredientCount: 'number.integer',
        ingredientList: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        ingredients: type(
          type(
            type({
              'description?': 'unknown',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'safety_level?': 'unknown',
            }),
          ).array(),
        ).and(type('unknown[] >= 0')),
        likes: 'number',
        nutrition: type({
          caloricBreakdown: type({
            percentCarbs: 'number',
            percentFat: 'number',
            percentProtein: 'number',
          }),
          nutrients: type(
            type(
              type({
                amount: 'number',
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                percentOfDailyNeeds: 'number',
                unit: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
        price: 'number',
        servings: type({
          number: 'number',
          size: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        spoonacularScore: 'number',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabel: t.procedure
    .input(
      type({
        id: 'number',
        'defaultCss?': 'boolean',
        'showOptionalNutrients?': 'boolean',
        'showZeroValues?': 'boolean',
        'showIngredients?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionLabelPng: t.procedure
    .input(
      type({
        id: 'number',
        'showOptionalNutrients?': 'boolean',
        'showZeroValues?': 'boolean',
        'showIngredients?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodProductsIdNutritionWidgetPng: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFoodRestaurantsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'lat?': 'number',
        'lng?': 'number',
        'distance?': 'number',
        'budget?': 'number',
        'cuisine?': 'string',
        'min-rating?': 'number',
        'is-open?': 'boolean',
        'sort?': 'string',
        'page?': 'number',
      }),
    )
    .output(
      type({
        'restaurants?': type(
          type({
            '_id?': 'string',
            'address?': type({
              'city?': 'string',
              'country?': 'string',
              'lat?': 'number',
              'latitude?': 'number',
              'lon?': 'number',
              'longitude?': 'number',
              'state?': 'string',
              'street_addr?': 'string',
              'street_addr_2?': 'string',
              'zipcode?': 'string',
            }),
            'aggregated_rating_count?': 'number.integer',
            'cuisines?': 'string[]',
            'delivery_enabled?': 'boolean',
            'description?': 'string',
            'dollar_signs?': 'number.integer',
            'food_photos?': 'string[]',
            'is_open?': 'boolean',
            'local_hours?': type({
              'delivery?': type({
                'Friday?': 'string',
                'Monday?': 'string',
                'Saturday?': 'string',
                'Sunday?': 'string',
                'Thursday?': 'string',
                'Tuesday?': 'string',
                'Wednesday?': 'string',
              }),
              'dine_in?': type({
                'Friday?': 'string',
                'Monday?': 'string',
                'Saturday?': 'string',
                'Sunday?': 'string',
                'Thursday?': 'string',
                'Tuesday?': 'string',
                'Wednesday?': 'string',
              }),
              'operational?': type({
                'Friday?': 'string',
                'Monday?': 'string',
                'Saturday?': 'string',
                'Sunday?': 'string',
                'Thursday?': 'string',
                'Tuesday?': 'string',
                'Wednesday?': 'string',
              }),
              'pickup?': type({
                'Friday?': 'string',
                'Monday?': 'string',
                'Saturday?': 'string',
                'Sunday?': 'string',
                'Thursday?': 'string',
                'Tuesday?': 'string',
                'Wednesday?': 'string',
              }),
            }),
            'logo_photos?': 'string[]',
            'miles?': 'number',
            'name?': 'string',
            'offers_first_party_delivery?': 'boolean',
            'offers_third_party_delivery?': 'boolean',
            'phone_number?': 'number.integer',
            'pickup_enabled?': 'boolean',
            'store_photos?': type(type({})).array(),
            'type?': 'string',
            'weighted_rating_value?': 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSearch: t.procedure
    .input(
      type({
        query: 'string',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        limit: 'number.integer',
        offset: 'number.integer',
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        searchResults: type(
          type(
            type({
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'results?': type(
                type(
                  type({
                    content: type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                    ).or('null'),
                    id: 'string',
                    image: type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    ).or('null'),
                    link: type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    ).or('null'),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    relevance: 'number',
                    type: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              totalResults: 'number.integer',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalResults: 'number.integer',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSiteSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        Articles: type(
          type(
            type({
              'dataPoints?': type(type({})).array(),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'Grocery Products': type(
          type(
            type({
              'dataPoints?': type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'Menu Items': type(
          type(
            type({
              'dataPoints?': type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        Recipes: type(
          type(
            type({
              'dataPoints?': type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodTriviaRandom: t.procedure
    .output(
      type({
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodVideosSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'type?': 'string',
        'cuisine?': 'string',
        'diet?': 'string',
        'includeIngredients?': 'string',
        'excludeIngredients?': 'string',
        'minLength?': 'number',
        'maxLength?': 'number',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        totalResults: 'number.integer',
        videos: type(
          type(
            type({
              length: 'number.integer',
              rating: 'number',
              shortTitle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              thumbnail: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              views: 'number.integer',
              youTubeId: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDescription: t.procedure
    .input(type({ wine: 'string' }))
    .output(
      type({
        wineDescription: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineDishes: t.procedure
    .input(type({ wine: 'string' }))
    .output(
      type({
        pairings: 'string[]',
        text: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWinePairing: t.procedure
    .input(type({ food: 'string', 'maxPrice?': 'number' }))
    .output(
      type({
        pairedWines: 'string[]',
        pairingText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        productMatches: type(
          type(
            type({
              averageRating: 'number',
              'description?': 'unknown',
              id: 'number.integer',
              imageUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              price: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              ratingCount: 'number.integer',
              score: 'number',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodWineRecommendation: t.procedure
    .input(
      type({
        wine: 'string',
        'maxPrice?': 'number',
        'minRating?': 'number',
        'number?': 'number >= 1 & number <= 100',
      }),
    )
    .output(
      type({
        recommendedWines: type(
          type(
            type({
              averageRating: 'number',
              description: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              imageUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              link: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              price: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              ratingCount: 'number.integer',
              score: 'number',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalFound: 'number.integer',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
