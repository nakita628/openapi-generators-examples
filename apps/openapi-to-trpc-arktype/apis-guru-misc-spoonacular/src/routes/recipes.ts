import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const recipesRouter = t.router({
  postRecipesAnalyze: t.procedure
    .input(
      type({
        'language?': 'string',
        'includeNutrition?': 'boolean',
        'includeTaste?': 'boolean',
        'ingredients?': 'string[]',
        'instructions?': 'string',
        'servings?': 'number.integer',
        'title?': 'string',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesAnalyzeInstructions: t.procedure
    .output(
      type({
        equipment: type(
          type(
            type({
              id: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ingredients: type(
          type(
            type({
              id: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        parsedInstructions: type(
          type(
            type({
              name: 'string',
              'steps?': type(
                type(
                  type({
                    'equipment?': type(
                      type(
                        type({
                          id: 'number',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    'ingredients?': type(
                      type(
                        type({
                          id: 'number',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    number: 'number',
                    step: type('string').narrow(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesAutocomplete: t.procedure
    .input(type({ 'query?': 'string', 'number?': 'number.integer >= 1 & number.integer <= 100' }))
    .output(
      type(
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
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesComplexSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'cuisine?': 'string',
        'excludeCuisine?': 'string',
        'diet?': 'string',
        'intolerances?': 'string',
        'equipment?': 'string',
        'includeIngredients?': 'string',
        'excludeIngredients?': 'string',
        'type?': 'string',
        'instructionsRequired?': 'boolean',
        'fillIngredients?': 'boolean',
        'addRecipeInformation?': 'boolean',
        'addRecipeNutrition?': 'boolean',
        'author?': 'string',
        'tags?': 'string',
        'recipeBoxId?': 'number',
        'titleMatch?': 'string',
        'maxReadyTime?': 'number',
        'ignorePantry?': 'boolean',
        'sort?': 'string',
        'sortDirection?': 'string',
        'minCarbs?': 'number',
        'maxCarbs?': 'number',
        'minProtein?': 'number',
        'maxProtein?': 'number',
        'minCalories?': 'number',
        'maxCalories?': 'number',
        'minFat?': 'number',
        'maxFat?': 'number',
        'minAlcohol?': 'number',
        'maxAlcohol?': 'number',
        'minCaffeine?': 'number',
        'maxCaffeine?': 'number',
        'minCopper?': 'number',
        'maxCopper?': 'number',
        'minCalcium?': 'number',
        'maxCalcium?': 'number',
        'minCholine?': 'number',
        'maxCholine?': 'number',
        'minCholesterol?': 'number',
        'maxCholesterol?': 'number',
        'minFluoride?': 'number',
        'maxFluoride?': 'number',
        'minSaturatedFat?': 'number',
        'maxSaturatedFat?': 'number',
        'minVitaminA?': 'number',
        'maxVitaminA?': 'number',
        'minVitaminC?': 'number',
        'maxVitaminC?': 'number',
        'minVitaminD?': 'number',
        'maxVitaminD?': 'number',
        'minVitaminE?': 'number',
        'maxVitaminE?': 'number',
        'minVitaminK?': 'number',
        'maxVitaminK?': 'number',
        'minVitaminB1?': 'number',
        'maxVitaminB1?': 'number',
        'minVitaminB2?': 'number',
        'maxVitaminB2?': 'number',
        'minVitaminB5?': 'number',
        'maxVitaminB5?': 'number',
        'minVitaminB3?': 'number',
        'maxVitaminB3?': 'number',
        'minVitaminB6?': 'number',
        'maxVitaminB6?': 'number',
        'minVitaminB12?': 'number',
        'maxVitaminB12?': 'number',
        'minFiber?': 'number',
        'maxFiber?': 'number',
        'minFolate?': 'number',
        'maxFolate?': 'number',
        'minFolicAcid?': 'number',
        'maxFolicAcid?': 'number',
        'minIodine?': 'number',
        'maxIodine?': 'number',
        'minIron?': 'number',
        'maxIron?': 'number',
        'minMagnesium?': 'number',
        'maxMagnesium?': 'number',
        'minManganese?': 'number',
        'maxManganese?': 'number',
        'minPhosphorus?': 'number',
        'maxPhosphorus?': 'number',
        'minPotassium?': 'number',
        'maxPotassium?': 'number',
        'minSelenium?': 'number',
        'maxSelenium?': 'number',
        'minSodium?': 'number',
        'maxSodium?': 'number',
        'minSugar?': 'number',
        'maxSugar?': 'number',
        'minZinc?': 'number',
        'maxZinc?': 'number',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'limitLicense?': 'boolean',
      }),
    )
    .output(
      type({
        number: 'number.integer',
        offset: 'number.integer',
        results: type(
          type(
            type({
              calories: 'number',
              carbs: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              fat: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              protein: type('string').narrow(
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
        totalResults: 'number.integer',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesConvert: t.procedure
    .input(
      type({
        ingredientName: 'string',
        sourceAmount: 'number',
        sourceUnit: 'string',
        targetUnit: 'string',
      }),
    )
    .output(
      type({
        answer: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceAmount: 'number',
        sourceUnit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        targetAmount: 'number',
        targetUnit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesCuisine: t.procedure
    .output(
      type({
        confidence: 'number',
        cuisine: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesExtract: t.procedure
    .input(
      type({
        url: 'string',
        'forceExtraction?': 'boolean',
        'analyze?': 'boolean',
        'includeNutrition?': 'boolean',
        'includeTaste?': 'boolean',
      }),
    )
    .output(
      type({
        aggregateLikes: 'number.integer',
        analyzedInstructions: type(type({})).array(),
        cheap: 'boolean',
        creditsText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
        dairyFree: 'boolean',
        diets: 'string[]',
        dishTypes: 'string[]',
        extendedIngredients: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              amount: 'number',
              consitency: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'measures?': type({
                metric: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
                us: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              }),
              'meta?': 'string[]',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              original: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              originalName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        gaps: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        glutenFree: 'boolean',
        healthScore: 'number',
        id: 'number.integer',
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        instructions: 'string',
        ketogenic: 'boolean',
        license: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lowFodmap: 'boolean',
        occasions: 'string[]',
        pricePerServing: 'number',
        readyInMinutes: 'number.integer',
        servings: 'number',
        sourceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        spoonacularScore: 'number',
        spoonacularSourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sustainable: 'boolean',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vegan: 'boolean',
        vegetarian: 'boolean',
        veryHealthy: 'boolean',
        veryPopular: 'boolean',
        weightWatcherSmartPoints: 'number',
        whole30: 'boolean',
        winePairing: type({
          pairedWines: 'string[]',
          pairingText: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          productMatches: type(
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
        }),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByIngredients: t.procedure
    .input(
      type({
        'ingredients?': 'string',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'limitLicense?': 'boolean',
        'ranking?': 'number',
        'ignorePantry?': 'boolean',
      }),
    )
    .output(
      type(
        type(
          type({
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            likes: 'number.integer',
            missedIngredientCount: 'number.integer',
            missedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unusedIngredients: type(type(type({})).array()).and(type('unknown[] >= 0')),
            usedIngredientCount: 'number',
            usedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByNutrients: t.procedure
    .input(
      type({
        'minCarbs?': 'number',
        'maxCarbs?': 'number',
        'minProtein?': 'number',
        'maxProtein?': 'number',
        'minCalories?': 'number',
        'maxCalories?': 'number',
        'minFat?': 'number',
        'maxFat?': 'number',
        'minAlcohol?': 'number',
        'maxAlcohol?': 'number',
        'minCaffeine?': 'number',
        'maxCaffeine?': 'number',
        'minCopper?': 'number',
        'maxCopper?': 'number',
        'minCalcium?': 'number',
        'maxCalcium?': 'number',
        'minCholine?': 'number',
        'maxCholine?': 'number',
        'minCholesterol?': 'number',
        'maxCholesterol?': 'number',
        'minFluoride?': 'number',
        'maxFluoride?': 'number',
        'minSaturatedFat?': 'number',
        'maxSaturatedFat?': 'number',
        'minVitaminA?': 'number',
        'maxVitaminA?': 'number',
        'minVitaminC?': 'number',
        'maxVitaminC?': 'number',
        'minVitaminD?': 'number',
        'maxVitaminD?': 'number',
        'minVitaminE?': 'number',
        'maxVitaminE?': 'number',
        'minVitaminK?': 'number',
        'maxVitaminK?': 'number',
        'minVitaminB1?': 'number',
        'maxVitaminB1?': 'number',
        'minVitaminB2?': 'number',
        'maxVitaminB2?': 'number',
        'minVitaminB5?': 'number',
        'maxVitaminB5?': 'number',
        'minVitaminB3?': 'number',
        'maxVitaminB3?': 'number',
        'minVitaminB6?': 'number',
        'maxVitaminB6?': 'number',
        'minVitaminB12?': 'number',
        'maxVitaminB12?': 'number',
        'minFiber?': 'number',
        'maxFiber?': 'number',
        'minFolate?': 'number',
        'maxFolate?': 'number',
        'minFolicAcid?': 'number',
        'maxFolicAcid?': 'number',
        'minIodine?': 'number',
        'maxIodine?': 'number',
        'minIron?': 'number',
        'maxIron?': 'number',
        'minMagnesium?': 'number',
        'maxMagnesium?': 'number',
        'minManganese?': 'number',
        'maxManganese?': 'number',
        'minPhosphorus?': 'number',
        'maxPhosphorus?': 'number',
        'minPotassium?': 'number',
        'maxPotassium?': 'number',
        'minSelenium?': 'number',
        'maxSelenium?': 'number',
        'minSodium?': 'number',
        'maxSodium?': 'number',
        'minSugar?': 'number',
        'maxSugar?': 'number',
        'minZinc?': 'number',
        'maxZinc?': 'number',
        'offset?': 'number.integer >= 0 & number.integer <= 900',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'random?': 'boolean',
        'limitLicense?': 'boolean',
      }),
    )
    .output(
      type(
        type(
          type({
            calories: 'number',
            carbs: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            fat: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            protein: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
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
  getRecipesGuessNutrition: t.procedure
    .input(type({ title: 'string' }))
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesInformationBulk: t.procedure
    .input(type({ ids: 'string', 'includeNutrition?': 'boolean' }))
    .output(
      type(
        type(
          type({
            aggregateLikes: 'number.integer',
            analyzedInstructions: 'string[]',
            cheap: 'boolean',
            creditsText: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            cuisines: 'string[]',
            dairyFree: 'boolean',
            diets: 'string[]',
            dishTypes: 'string[]',
            extendedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  consitency: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'measures?': type({
                    metric: type({
                      amount: 'number',
                      unitLong: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                      unitShort: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                    }),
                    us: type({
                      amount: 'number',
                      unitLong: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                      unitShort: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                    }),
                  }),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            gaps: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            glutenFree: 'boolean',
            healthScore: 'number',
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            instructions: 'string',
            ketogenic: 'boolean',
            license: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            lowFodmap: 'boolean',
            occasions: 'string[]',
            pricePerServing: 'number',
            readyInMinutes: 'number.integer',
            servings: 'number',
            sourceName: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            sourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            spoonacularScore: 'number',
            spoonacularSourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            summary: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            sustainable: 'boolean',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            vegan: 'boolean',
            vegetarian: 'boolean',
            veryHealthy: 'boolean',
            veryPopular: 'boolean',
            weightWatcherSmartPoints: 'number',
            whole30: 'boolean',
            winePairing: type({
              pairedWines: 'string[]',
              pairingText: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              productMatches: type(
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
            }),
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
  postRecipesParseIngredients: t.procedure
    .input(type({ 'language?': "'en' | 'de'" }))
    .output(
      type(
        type(
          type({
            aisle: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            amount: 'number',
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
            meta: 'string[]',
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
              flavonoids: type(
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
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unitLong: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unitShort: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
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
  getRecipesQueriesAnalyze: t.procedure
    .input(type({ q: 'string' }))
    .output(
      type({
        cuisines: 'string[]',
        dishes: type(
          type(
            type({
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
        ingredients: type(
          type(
            type({
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              include: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        modifiers: 'string[]',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQuickAnswer: t.procedure
    .input(type({ q: 'string' }))
    .output(
      type({
        answer: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure
    .input(
      type({
        'limitLicense?': 'boolean',
        'tags?': 'string',
        'number?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        recipes: type(
          type(
            type({
              aggregateLikes: 'number',
              'analyzedInstructions?': type(type({})).array(),
              cheap: 'boolean',
              creditsText: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'cuisines?': 'string[]',
              dairyFree: 'boolean',
              'diets?': 'string[]',
              'dishTypes?': 'string[]',
              'extendedIngredients?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    amount: 'number',
                    consitency: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    id: 'number.integer',
                    image: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unitLong: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                        unitShort: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unitLong: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                        unitShort: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                      }),
                    }),
                    'meta?': 'string[]',
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    original: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    originalName: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              gaps: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              glutenFree: 'boolean',
              healthScore: 'number',
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              instructions: 'string',
              ketogenic: 'boolean',
              license: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              lowFodmap: 'boolean',
              'occasions?': 'string[]',
              pricePerServing: 'number',
              readyInMinutes: 'number.integer',
              servings: 'number',
              sourceName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              sourceUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              spoonacularScore: 'number',
              spoonacularSourceUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              summary: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              sustainable: 'boolean',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              vegan: 'boolean',
              vegetarian: 'boolean',
              veryHealthy: 'boolean',
              veryPopular: 'boolean',
              weightWatcherSmartPoints: 'number',
              whole30: 'boolean',
              'winePairing?': type({
                pairedWines: 'string[]',
                pairingText: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                productMatches: type(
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
              }),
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
  postRecipesVisualizeEquipment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRecipesVisualizeIngredients: t.procedure
    .input(type({ 'language?': "'en' | 'de'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeNutrition: t.procedure
    .input(type({ 'language?': "'en' | 'de'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizePriceEstimator: t.procedure
    .input(type({ 'language?': "'en' | 'de'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeRecipe: t.procedure
    .output(
      type({
        url: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeTaste: t.procedure
    .input(type({ 'language?': "'en' | 'de'", 'normalize?': 'boolean', 'rgb?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdAnalyzedInstructions: t.procedure
    .input(type({ id: 'number', 'stepBreakdown?': 'boolean' }))
    .output(
      type({
        equipment: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ingredients: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        parsedInstructions: type(
          type(
            type({
              name: 'string',
              'steps?': type(
                type(
                  type({
                    'equipment?': type(
                      type(
                        type({
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    'ingredients?': type(
                      type(
                        type({
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    number: 'number',
                    step: type('string').narrow(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdCard: t.procedure
    .input(
      type({
        id: 'number',
        'mask?': 'string',
        'backgroundImage?': 'string',
        'backgroundColor?': 'string',
        'fontColor?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetJson: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        equipment: type(
          type(
            type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetPng: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipesIdInformation: t.procedure
    .input(type({ id: 'number', 'includeNutrition?': 'boolean' }))
    .output(
      type({
        aggregateLikes: 'number.integer',
        analyzedInstructions: type(type({})).array(),
        cheap: 'boolean',
        creditsText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
        dairyFree: 'boolean',
        diets: 'string[]',
        dishTypes: 'string[]',
        extendedIngredients: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              amount: 'number',
              consitency: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'measures?': type({
                metric: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
                us: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              }),
              'meta?': 'string[]',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              original: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              originalName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        gaps: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        glutenFree: 'boolean',
        healthScore: 'number',
        id: 'number.integer',
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        instructions: 'string',
        ketogenic: 'boolean',
        license: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lowFodmap: 'boolean',
        occasions: 'string[]',
        pricePerServing: 'number',
        readyInMinutes: 'number.integer',
        servings: 'number',
        sourceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        spoonacularScore: 'number',
        spoonacularSourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sustainable: 'boolean',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vegan: 'boolean',
        vegetarian: 'boolean',
        veryHealthy: 'boolean',
        veryPopular: 'boolean',
        weightWatcherSmartPoints: 'number',
        whole30: 'boolean',
        winePairing: type({
          pairedWines: 'string[]',
          pairingText: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          productMatches: type(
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
        }),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean', 'measure?': "'us' | 'metric'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetJson: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        ingredients: type(
          type(
            type({
              'amount?': type({
                metric: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
                us: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
              }),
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetPng: t.procedure
    .input(type({ id: 'number', 'measure?': "'us' | 'metric'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabel: t.procedure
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
  getRecipesIdNutritionLabelPng: t.procedure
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
  getRecipesIdNutritionWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetJson: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        bad: type(
          type(
            type({
              amount: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              indented: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        calories: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        carbs: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        fat: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        good: type(
          type(
            type({
              amount: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              indented: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        protein: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetPng: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipesIdPriceBreakdownWidget: t.procedure
    .input(type({ id: 'number', 'defaultCss?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetJson: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        ingredients: type(
          type(
            type({
              'amount?': type({
                metric: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
                us: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
              }),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              price: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalCost: 'number',
        totalCostPerServing: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetPng: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipesIdSimilar: t.procedure
    .input(
      type({
        id: 'number',
        'number?': 'number.integer >= 1 & number.integer <= 100',
        'limitLicense?': 'boolean',
      }),
    )
    .output(
      type(
        type(
          type({
            id: 'number.integer',
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            readyInMinutes: 'number.integer',
            servings: 'number',
            sourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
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
  getRecipesIdSummary: t.procedure
    .input(type({ id: 'number' }))
    .output(
      type({
        id: 'number.integer',
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidget: t.procedure
    .input(type({ id: 'number', 'normalize?': 'true | false', 'rgb?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetJson: t.procedure
    .input(type({ id: 'number', 'normalize?': 'false | true' }))
    .output(
      type({
        bitterness: 'number',
        fattiness: 'number',
        saltiness: 'number',
        savoriness: 'number',
        sourness: 'number',
        spiciness: 'number',
        sweetness: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetPng: t.procedure
    .input(type({ id: 'number', 'normalize?': 'boolean', 'rgb?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
