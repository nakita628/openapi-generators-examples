import { t, type UnwrapSchema } from 'elysia'

export const FoodModel = {
  talkToChatbotQuery: t.Object({
    text: t.String({ example: 'donut recipes' }),
    contextId: t.Optional(t.String({ example: '342938' })),
  }),
  talkToChatbotResponse200: t.Object(
    { answerText: t.String({ minLength: 1 }), media: t.Array(t.Object({})) },
    { description: '' },
  ),
  getConversationSuggestsQuery: t.Object({
    query: t.String({ example: 'tell' }),
    number: t.Optional(t.Number({ example: 5 })),
  }),
  getConversationSuggestsResponse200: t.Object(
    {
      suggests: t.Object({
        _: t.Array(t.Object({ name: t.String({ minLength: 1 }) }), {
          minItems: 0,
          uniqueItems: true,
        }),
      }),
      words: t.Array(t.Object({})),
    },
    { description: '' },
  ),
  searchCustomFoodsQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    username: t.String({ example: 'dsky' }),
    hash: t.String({ example: '4b5v4398573406' }),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
  }),
  searchCustomFoodsResponse200: t.Object(
    {
      customFoods: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          imageUrl: t.String({ minLength: 1 }),
          price: t.Number(),
          servings: t.Number(),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      number: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      type: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  detectFoodInTextHeaders: t.Object({
    'content-type': t.Optional(
      t.UnionEnum(
        ['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'],
        { example: 'application/json', default: undefined },
      ),
    ),
  }),
  detectFoodInTextBody: t.String(),
  detectFoodInTextResponse200: t.Object(
    {
      annotations: t.Array(
        t.Object({
          annotation: t.String({ minLength: 1 }),
          image: t.String({ minLength: 1 }),
          tag: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  imageAnalysisByURLQuery: t.Object({
    imageUrl: t.String({ example: 'https://spoonacular.com/recipeImages/635350-240x150.jpg' }),
  }),
  imageAnalysisByURLResponse200: t.Object(
    {
      category: t.Object({ name: t.String({ minLength: 1 }), probability: t.Number() }),
      nutrition: t.Object({
        calories: t.Object({
          confidenceRange95Percent: t.Object({ max: t.Number(), min: t.Number() }),
          standardDeviation: t.Number(),
          unit: t.String({ minLength: 1 }),
          value: t.Number(),
        }),
        carbs: t.Object({
          confidenceRange95Percent: t.Object({ max: t.Number(), min: t.Number() }),
          standardDeviation: t.Number(),
          unit: t.String({ minLength: 1 }),
          value: t.Number(),
        }),
        fat: t.Object({
          confidenceRange95Percent: t.Object({ max: t.Number(), min: t.Number() }),
          standardDeviation: t.Number(),
          unit: t.String({ minLength: 1 }),
          value: t.Number(),
        }),
        protein: t.Object({
          confidenceRange95Percent: t.Object({ max: t.Number(), min: t.Number() }),
          standardDeviation: t.Number(),
          unit: t.String({ minLength: 1 }),
          value: t.Number(),
        }),
        recipesUsed: t.Integer({ maximum: 9007199254740991 }),
      }),
      recipes: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          imageType: t.String({ minLength: 1 }),
          title: t.String({ minLength: 1 }),
          url: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  imageClassificationByURLQuery: t.Object({
    imageUrl: t.String({ example: 'https://spoonacular.com/recipeImages/635350-240x150.jpg' }),
  }),
  imageClassificationByURLResponse200: t.Object(
    { category: t.String({ minLength: 1 }), probability: t.Number() },
    { description: '' },
  ),
  autocompleteIngredientSearchQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    metaInformation: t.Optional(t.Boolean({ example: false })),
    intolerances: t.Optional(t.String({ example: 'egg' })),
    language: t.Optional(t.UnionEnum(['en', 'de'], { example: 'en', default: undefined })),
  }),
  autocompleteIngredientSearchResponse200: t.Array(
    t.Object({
      aisle: t.Optional(t.String({ minLength: 1 })),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      image: t.String({ minLength: 1 }),
      name: t.String({ minLength: 1 }),
      possibleUnits: t.Optional(t.Array(t.String())),
    }),
    { minItems: 0, uniqueItems: true, description: '' },
  ),
  computeGlycemicLoadQuery: t.Object({
    language: t.Optional(t.UnionEnum(['en', 'de'], { example: 'en', default: undefined })),
  }),
  computeGlycemicLoadBody: t.Object({ ingredients: t.Array(t.String()) }, { description: '' }),
  computeGlycemicLoadResponse200: t.Object(
    {
      ingredients: t.Array(
        t.Object({
          glycemicIndex: t.Number(),
          glycemicLoad: t.Number(),
          id: t.Integer({ maximum: 9007199254740991 }),
          original: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      totalGlycemicLoad: t.Number(),
    },
    { description: '' },
  ),
  mapIngredientsToGroceryProductsBody: t.Object(
    { ingredients: t.Array(t.String()), servings: t.Number() },
    { description: '' },
  ),
  mapIngredientsToGroceryProductsResponse200: t.Array(
    t.Object({
      ingredientImage: t.String({ minLength: 1 }),
      meta: t.Array(t.String()),
      original: t.String({ minLength: 1 }),
      originalName: t.String({ minLength: 1 }),
      products: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          title: t.String({ minLength: 1 }),
          upc: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    }),
    { minItems: 0, uniqueItems: true, description: '' },
  ),
  ingredientSearchQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    addChildren: t.Optional(t.Boolean({ example: true })),
    minProteinPercent: t.Optional(t.Number({ example: 10 })),
    maxProteinPercent: t.Optional(t.Number({ example: 90 })),
    minFatPercent: t.Optional(t.Number({ example: 10 })),
    maxFatPercent: t.Optional(t.Number({ example: 90 })),
    minCarbsPercent: t.Optional(t.Number({ example: 10 })),
    maxCarbsPercent: t.Optional(t.Number({ example: 90 })),
    metaInformation: t.Optional(t.Boolean({ example: false })),
    intolerances: t.Optional(t.String({ example: 'egg' })),
    sort: t.Optional(t.String({ example: 'calories' })),
    sortDirection: t.Optional(t.String({ example: 'asc' })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    language: t.Optional(t.UnionEnum(['en', 'de'], { example: 'en', default: undefined })),
  }),
  ingredientSearchResponse200: t.Object(
    {
      number: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      results: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          image: t.String({ minLength: 1 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      totalResults: t.Integer({ maximum: 9007199254740991 }),
    },
    { description: '' },
  ),
  getIngredientSubstitutesQuery: t.Object({ ingredientName: t.String({ example: 'butter' }) }),
  getIngredientSubstitutesResponse200: t.Object(
    {
      ingredient: t.String({ minLength: 1 }),
      message: t.String({ minLength: 1 }),
      substitutes: t.Array(t.String()),
    },
    { description: '' },
  ),
  computeIngredientAmountParams: t.Object({ id: t.Number({ example: 9266 }) }),
  computeIngredientAmountQuery: t.Object({
    nutrient: t.String({ example: 'protein' }),
    target: t.Number({ example: 2 }),
    unit: t.Optional(t.String({ example: 'oz' })),
  }),
  computeIngredientAmountResponse200: t.Object(
    { amount: t.Number(), unit: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  getIngredientInformationParams: t.Object({ id: t.Number({ example: 9266 }) }),
  getIngredientInformationQuery: t.Object({
    amount: t.Optional(t.Number({ example: 150 })),
    unit: t.Optional(t.String({ example: 'grams' })),
  }),
  getIngredientInformationResponse200: t.Object(
    {
      aisle: t.String({ minLength: 1 }),
      amount: t.Number(),
      categoryPath: t.Array(t.String()),
      consistency: t.String({ minLength: 1 }),
      estimatedCost: t.Object({ unit: t.String({ minLength: 1 }), value: t.Number() }),
      id: t.Integer({ maximum: 9007199254740991 }),
      image: t.String({ minLength: 1 }),
      meta: t.Array(t.Object({})),
      name: t.String({ minLength: 1 }),
      nameClean: t.String({ minLength: 1 }),
      nutrition: t.Object({
        caloricBreakdown: t.Object({
          percentCarbs: t.Number(),
          percentFat: t.Number(),
          percentProtein: t.Number(),
        }),
        nutrients: t.Array(
          t.Object({
            amount: t.Number(),
            name: t.String({ minLength: 1 }),
            percentOfDailyNeeds: t.Number(),
            unit: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
        properties: t.Array(
          t.Object({ amount: t.Number(), name: t.String({ minLength: 1 }), unit: t.String() }),
          { minItems: 0, uniqueItems: true },
        ),
        weightPerServing: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
      }),
      original: t.String({ minLength: 1 }),
      originalName: t.String({ minLength: 1 }),
      possibleUnits: t.Array(t.String()),
      shoppingListUnits: t.Array(t.String()),
      unit: t.String(),
      unitLong: t.String(),
      unitShort: t.String(),
    },
    { description: '' },
  ),
  getIngredientSubstitutesByIDParams: t.Object({ id: t.Number({ example: 1001 }) }),
  getIngredientSubstitutesByIDResponse200: t.Object(
    {
      ingredient: t.String({ minLength: 1 }),
      message: t.String({ minLength: 1 }),
      substitutes: t.Array(t.String()),
    },
    { description: '' },
  ),
  getARandomFoodJokeResponse200: t.Object(
    { text: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  searchMenuItemsQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    minCalories: t.Optional(t.Number({ example: 50 })),
    maxCalories: t.Optional(t.Number({ example: 800 })),
    minCarbs: t.Optional(t.Number({ example: 10 })),
    maxCarbs: t.Optional(t.Number({ example: 100 })),
    minProtein: t.Optional(t.Number({ example: 10 })),
    maxProtein: t.Optional(t.Number({ example: 100 })),
    minFat: t.Optional(t.Number({ example: 1 })),
    maxFat: t.Optional(t.Number({ example: 100 })),
    addMenuItemInformation: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('false'), t.Literal('true')]),
            t.Union([t.Literal(false), t.Literal(true)], { example: true }),
          ]),
        )
        .Decode((v): false | true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
  }),
  searchMenuItemsResponse200: t.Object(
    {
      menuItems: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          image: t.String({ minLength: 1 }),
          imageType: t.String({ minLength: 1 }),
          restaurantChain: t.String({ minLength: 1 }),
          servings: t.Optional(
            t.Object({ number: t.Number(), size: t.Number(), unit: t.String({ minLength: 1 }) }),
          ),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      number: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      totalMenuItems: t.Integer({ maximum: 9007199254740991 }),
      type: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  autocompleteMenuItemSearchQuery: t.Object({
    query: t.String({ example: 'chicke' }),
    number: t.Optional(t.Number({ minimum: 1, maximum: 25, example: 10 })),
  }),
  autocompleteMenuItemSearchResponse200: t.Object(
    {
      results: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  getMenuItemInformationParams: t.Object({ id: t.Number({ example: 424571 }) }),
  getMenuItemInformationResponse200: t.Object(
    {
      badges: t.Array(t.String()),
      breadcrumbs: t.Array(t.String()),
      generatedText: t.Optional(t.String()),
      id: t.Integer({ maximum: 9007199254740991 }),
      imageType: t.String({ minLength: 1 }),
      likes: t.Number(),
      nutrition: t.Object({
        caloricBreakdown: t.Object({
          percentCarbs: t.Number(),
          percentFat: t.Number(),
          percentProtein: t.Number(),
        }),
        nutrients: t.Array(
          t.Object({
            amount: t.Number(),
            name: t.String({ minLength: 1 }),
            percentOfDailyNeeds: t.Number(),
            unit: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
      }),
      price: t.Optional(t.Number()),
      restaurantChain: t.String({ minLength: 1 }),
      servings: t.Object({
        number: t.Number(),
        size: t.Number(),
        unit: t.String({ minLength: 1 }),
      }),
      spoonacularScore: t.Optional(t.Number()),
      title: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  menuItemNutritionLabelWidgetParams: t.Object({ id: t.Number({ example: 342313 }) }),
  menuItemNutritionLabelWidgetQuery: t.Object({
    defaultCss: t.Optional(t.Boolean({ example: false, default: true })),
    showOptionalNutrients: t.Optional(t.Boolean({ example: false })),
    showZeroValues: t.Optional(t.Boolean({ example: false })),
    showIngredients: t.Optional(t.Boolean({ example: false })),
  }),
  menuItemNutritionLabelImageParams: t.Object({ id: t.Number({ example: 342313 }) }),
  menuItemNutritionLabelImageQuery: t.Object({
    showOptionalNutrients: t.Optional(t.Boolean({ example: false })),
    showZeroValues: t.Optional(t.Boolean({ example: false })),
    showIngredients: t.Optional(t.Boolean({ example: false })),
  }),
  visualizeMenuItemNutritionByIDParams: t.Object({ id: t.Number({ example: 1003464 }) }),
  visualizeMenuItemNutritionByIDQuery: t.Object({
    defaultCss: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  visualizeMenuItemNutritionByIDHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/html', 'media/*'], {
        example: 'application/json',
        default: undefined,
      }),
    ),
  }),
  menuItemNutritionByIDImageParams: t.Object({ id: t.Number({ example: 424571 }) }),
  classifyGroceryProductQuery: t.Object({
    locale: t.Optional(t.UnionEnum(['en_US', 'en_GB'], { example: 'en_US', default: undefined })),
  }),
  classifyGroceryProductBody: t.Object(
    { plu_code: t.String(), title: t.String({ minLength: 1 }), upc: t.String() },
    { description: '' },
  ),
  classifyGroceryProductResponse200: t.Object(
    {
      breadcrumbs: t.Array(t.String()),
      category: t.String({ minLength: 1 }),
      cleanTitle: t.String({ minLength: 1 }),
      image: t.String({ minLength: 1 }),
      usdaCode: t.Integer({ maximum: 9007199254740991 }),
    },
    { description: '' },
  ),
  classifyGroceryProductBulkQuery: t.Object({ locale: t.Optional(t.String({ example: 'en_US' })) }),
  classifyGroceryProductBulkBody: t.Array(
    t.Object({ plu_code: t.String(), title: t.String({ minLength: 1 }), upc: t.String() }),
    { minItems: 0, uniqueItems: true, description: '' },
  ),
  classifyGroceryProductBulkResponse200: t.Array(
    t.Object({
      breadcrumbs: t.Array(t.String()),
      category: t.String({ minLength: 1 }),
      cleanTitle: t.String({ minLength: 1 }),
      image: t.String({ minLength: 1 }),
      usdaCode: t.Integer({ maximum: 9007199254740991 }),
    }),
    { minItems: 0, uniqueItems: true, description: '' },
  ),
  searchGroceryProductsQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    minCalories: t.Optional(t.Number({ example: 50 })),
    maxCalories: t.Optional(t.Number({ example: 800 })),
    minCarbs: t.Optional(t.Number({ example: 10 })),
    maxCarbs: t.Optional(t.Number({ example: 100 })),
    minProtein: t.Optional(t.Number({ example: 10 })),
    maxProtein: t.Optional(t.Number({ example: 100 })),
    minFat: t.Optional(t.Number({ example: 1 })),
    maxFat: t.Optional(t.Number({ example: 100 })),
    addProductInformation: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('false'), t.Literal('true')]),
            t.Union([t.Literal(false), t.Literal(true)], { example: true }),
          ]),
        )
        .Decode((v): false | true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
  }),
  searchGroceryProductsResponse200: t.Object(
    {
      number: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      products: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          imageType: t.String({ minLength: 1 }),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      totalProducts: t.Integer({ maximum: 9007199254740991 }),
      type: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  autocompleteProductSearchQuery: t.Object({
    query: t.String({ example: 'chicke' }),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 25, example: 10 })),
  }),
  autocompleteProductSearchResponse200: t.Object(
    {
      results: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  searchGroceryProductsByUPCParams: t.Object({ upc: t.Number({ example: 41631000564 }) }),
  searchGroceryProductsByUPCResponse200: t.Object(
    {
      badges: t.Array(t.String()),
      breadcrumbs: t.Array(t.String()),
      generatedText: t.String({ minLength: 1 }),
      id: t.Integer({ maximum: 9007199254740991 }),
      imageType: t.String({ minLength: 1 }),
      importantBadges: t.Array(t.String()),
      ingredientCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      ingredientList: t.String({ minLength: 1 }),
      ingredients: t.Array(
        t.Object({
          description: t.Optional(t.Unknown()),
          name: t.String(),
          safety_level: t.Optional(t.Unknown()),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      likes: t.Number(),
      nutrition: t.Object({
        caloricBreakdown: t.Object({
          percentCarbs: t.Number(),
          percentFat: t.Number(),
          percentProtein: t.Number(),
        }),
        nutrients: t.Array(
          t.Object({
            amount: t.Number(),
            name: t.String({ minLength: 1 }),
            percentOfDailyNeeds: t.Number(),
            unit: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
      }),
      price: t.Number(),
      servings: t.Object({
        number: t.Number(),
        size: t.Number(),
        unit: t.String({ minLength: 1 }),
      }),
      spoonacularScore: t.Number(),
      title: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  getComparableProductsParams: t.Object({ upc: t.Number({ example: 33698816271 }) }),
  getComparableProductsResponse200: t.Object(
    {
      comparableProducts: t.Object({
        calories: t.Array(t.Object({})),
        likes: t.Array(t.Object({})),
        price: t.Array(t.Object({})),
        protein: t.Array(
          t.Object({
            difference: t.Number(),
            id: t.Integer({ maximum: 9007199254740991 }),
            image: t.String({ minLength: 1 }),
            title: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
        spoonacularScore: t.Array(
          t.Object({
            difference: t.Number(),
            id: t.Integer({ maximum: 9007199254740991 }),
            image: t.String({ minLength: 1 }),
            title: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
        sugar: t.Array(t.Object({})),
      }),
    },
    { description: '' },
  ),
  getProductInformationParams: t.Object({ id: t.Number({ example: 22347 }) }),
  getProductInformationResponse200: t.Object(
    {
      aisle: t.String({ minLength: 1 }),
      badges: t.Array(t.String()),
      breadcrumbs: t.Array(t.String()),
      generatedText: t.Optional(t.Unknown()),
      id: t.Integer({ maximum: 9007199254740991 }),
      imageType: t.String({ minLength: 1 }),
      importantBadges: t.Array(t.String()),
      ingredientCount: t.Integer({ maximum: 9007199254740991 }),
      ingredientList: t.String({ minLength: 1 }),
      ingredients: t.Array(
        t.Object({
          description: t.Optional(t.Unknown()),
          name: t.String({ minLength: 1 }),
          safety_level: t.Optional(t.Unknown()),
        }),
        { minItems: 0, uniqueItems: false },
      ),
      likes: t.Number(),
      nutrition: t.Object({
        caloricBreakdown: t.Object({
          percentCarbs: t.Number(),
          percentFat: t.Number(),
          percentProtein: t.Number(),
        }),
        nutrients: t.Array(
          t.Object({
            amount: t.Number(),
            name: t.String({ minLength: 1 }),
            percentOfDailyNeeds: t.Number(),
            unit: t.String({ minLength: 1 }),
          }),
          { minItems: 0, uniqueItems: true },
        ),
      }),
      price: t.Number(),
      servings: t.Object({
        number: t.Number(),
        size: t.Number(),
        unit: t.String({ minLength: 1 }),
      }),
      spoonacularScore: t.Number(),
      title: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  productNutritionLabelWidgetParams: t.Object({ id: t.Number({ example: 22347 }) }),
  productNutritionLabelWidgetQuery: t.Object({
    defaultCss: t.Optional(t.Boolean({ example: false, default: true })),
    showOptionalNutrients: t.Optional(t.Boolean({ example: false })),
    showZeroValues: t.Optional(t.Boolean({ example: false })),
    showIngredients: t.Optional(t.Boolean({ example: false })),
  }),
  productNutritionLabelImageParams: t.Object({ id: t.Number({ example: 22347 }) }),
  productNutritionLabelImageQuery: t.Object({
    showOptionalNutrients: t.Optional(t.Boolean({ example: false })),
    showZeroValues: t.Optional(t.Boolean({ example: false })),
    showIngredients: t.Optional(t.Boolean({ example: false })),
  }),
  visualizeProductNutritionByIDParams: t.Object({ id: t.Number({ example: 7657 }) }),
  visualizeProductNutritionByIDQuery: t.Object({
    defaultCss: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  visualizeProductNutritionByIDHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/html', 'media/*'], {
        example: 'application/json',
        default: undefined,
      }),
    ),
  }),
  productNutritionByIDImageParams: t.Object({ id: t.Number({ example: 7657 }) }),
  searchRestaurantsQuery: t.Object({
    query: t.Optional(t.String({ example: 'beach cafe' })),
    lat: t.Optional(t.Number({ example: 37.7786357 })),
    lng: t.Optional(t.Number({ example: -122.3918135 })),
    distance: t.Optional(t.Number({ example: 2 })),
    budget: t.Optional(t.Number({ example: 20 })),
    cuisine: t.Optional(t.String({ example: 'italian' })),
    'min-rating': t.Optional(t.Number({ example: 4.4 })),
    'is-open': t.Optional(t.Boolean({ example: true })),
    sort: t.Optional(t.String({ example: 'distance' })),
    page: t.Optional(t.Number({ example: 0 })),
  }),
  searchRestaurantsResponse200: t.Object({
    restaurants: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          address: t.Optional(
            t.Object({
              city: t.Optional(t.String()),
              country: t.Optional(t.String()),
              lat: t.Optional(t.Number()),
              latitude: t.Optional(t.Number()),
              lon: t.Optional(t.Number()),
              longitude: t.Optional(t.Number()),
              state: t.Optional(t.String()),
              street_addr: t.Optional(t.String()),
              street_addr_2: t.Optional(t.String()),
              zipcode: t.Optional(t.String()),
            }),
          ),
          aggregated_rating_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          cuisines: t.Optional(t.Array(t.String())),
          delivery_enabled: t.Optional(t.Boolean()),
          description: t.Optional(t.String()),
          dollar_signs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          food_photos: t.Optional(t.Array(t.String())),
          is_open: t.Optional(t.Boolean()),
          local_hours: t.Optional(
            t.Object({
              delivery: t.Optional(
                t.Object({
                  Friday: t.Optional(t.String()),
                  Monday: t.Optional(t.String()),
                  Saturday: t.Optional(t.String()),
                  Sunday: t.Optional(t.String()),
                  Thursday: t.Optional(t.String()),
                  Tuesday: t.Optional(t.String()),
                  Wednesday: t.Optional(t.String()),
                }),
              ),
              dine_in: t.Optional(
                t.Object({
                  Friday: t.Optional(t.String()),
                  Monday: t.Optional(t.String()),
                  Saturday: t.Optional(t.String()),
                  Sunday: t.Optional(t.String()),
                  Thursday: t.Optional(t.String()),
                  Tuesday: t.Optional(t.String()),
                  Wednesday: t.Optional(t.String()),
                }),
              ),
              operational: t.Optional(
                t.Object({
                  Friday: t.Optional(t.String()),
                  Monday: t.Optional(t.String()),
                  Saturday: t.Optional(t.String()),
                  Sunday: t.Optional(t.String()),
                  Thursday: t.Optional(t.String()),
                  Tuesday: t.Optional(t.String()),
                  Wednesday: t.Optional(t.String()),
                }),
              ),
              pickup: t.Optional(
                t.Object({
                  Friday: t.Optional(t.String()),
                  Monday: t.Optional(t.String()),
                  Saturday: t.Optional(t.String()),
                  Sunday: t.Optional(t.String()),
                  Thursday: t.Optional(t.String()),
                  Tuesday: t.Optional(t.String()),
                  Wednesday: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          logo_photos: t.Optional(t.Array(t.String())),
          miles: t.Optional(t.Number()),
          name: t.Optional(t.String()),
          offers_first_party_delivery: t.Optional(t.Boolean()),
          offers_third_party_delivery: t.Optional(t.Boolean()),
          phone_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          pickup_enabled: t.Optional(t.Boolean()),
          store_photos: t.Optional(t.Array(t.Object({}))),
          type: t.Optional(t.String()),
          weighted_rating_value: t.Optional(t.Number()),
        }),
      ),
    ),
  }),
  searchAllFoodQuery: t.Object({
    query: t.String({ example: 'apple' }),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
  }),
  searchAllFoodResponse200: t.Object(
    {
      limit: t.Integer({ maximum: 9007199254740991 }),
      offset: t.Integer({ maximum: 9007199254740991 }),
      query: t.String({ minLength: 1 }),
      searchResults: t.Array(
        t.Object({
          name: t.String({ minLength: 1 }),
          results: t.Optional(
            t.Array(
              t.Object({
                content: t.Union([t.String({ minLength: 0 }), t.Null()]),
                id: t.String(),
                image: t.Union([t.String({ minLength: 1 }), t.Null()]),
                link: t.Union([t.String({ minLength: 1 }), t.Null()]),
                name: t.String({ minLength: 1 }),
                relevance: t.Number(),
                type: t.String({ minLength: 1 }),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          totalResults: t.Integer({ maximum: 9007199254740991 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      totalResults: t.Integer({ maximum: 9007199254740991 }),
    },
    { description: '' },
  ),
  searchSiteContentQuery: t.Object({ query: t.String({ example: 'past' }) }),
  searchSiteContentResponse200: t.Object(
    {
      Articles: t.Array(
        t.Object({
          dataPoints: t.Optional(t.Array(t.Object({}))),
          image: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      'Grocery Products': t.Array(
        t.Object({
          dataPoints: t.Optional(
            t.Array(
              t.Object({ key: t.String({ minLength: 1 }), value: t.String({ minLength: 1 }) }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          image: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      'Menu Items': t.Array(
        t.Object({
          dataPoints: t.Optional(
            t.Array(
              t.Object({ key: t.String({ minLength: 1 }), value: t.String({ minLength: 1 }) }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          image: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      Recipes: t.Array(
        t.Object({
          dataPoints: t.Optional(
            t.Array(
              t.Object({ key: t.String({ minLength: 1 }), value: t.String({ minLength: 1 }) }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          image: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  getRandomFoodTriviaResponse200: t.Object(
    { text: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  searchFoodVideosQuery: t.Object({
    query: t.Optional(t.String({ example: 'burger' })),
    type: t.Optional(t.String({ example: 'main course' })),
    cuisine: t.Optional(t.String({ example: 'italian' })),
    diet: t.Optional(t.String({ example: 'vegetarian' })),
    includeIngredients: t.Optional(t.String({ example: 'tomato,cheese' })),
    excludeIngredients: t.Optional(t.String({ example: 'eggs' })),
    minLength: t.Optional(t.Number({ example: 0 })),
    maxLength: t.Optional(t.Number({ example: 999 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 900 })),
    number: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
  }),
  searchFoodVideosResponse200: t.Object(
    {
      totalResults: t.Integer({ maximum: 9007199254740991 }),
      videos: t.Array(
        t.Object({
          length: t.Integer({ maximum: 9007199254740991 }),
          rating: t.Number(),
          shortTitle: t.String({ minLength: 1 }),
          thumbnail: t.String({ minLength: 1 }),
          title: t.String({ minLength: 1 }),
          views: t.Integer({ maximum: 9007199254740991 }),
          youTubeId: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  getWineDescriptionQuery: t.Object({ wine: t.String({ example: 'merlot' }) }),
  getWineDescriptionResponse200: t.Object(
    { wineDescription: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  getDishPairingForWineQuery: t.Object({ wine: t.String({ example: 'malbec' }) }),
  getDishPairingForWineResponse200: t.Object(
    { pairings: t.Array(t.String()), text: t.String({ minLength: 1 }) },
    { description: '' },
  ),
  getWinePairingQuery: t.Object({
    food: t.String({ example: 'steak' }),
    maxPrice: t.Optional(t.Number({ example: 50 })),
  }),
  getWinePairingResponse200: t.Object(
    {
      pairedWines: t.Array(t.String()),
      pairingText: t.String({ minLength: 1 }),
      productMatches: t.Array(
        t.Object({
          averageRating: t.Number(),
          description: t.Optional(t.Unknown()),
          id: t.Integer({ maximum: 9007199254740991 }),
          imageUrl: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          price: t.String({ minLength: 1 }),
          ratingCount: t.Integer({ maximum: 9007199254740991 }),
          score: t.Number(),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  getWineRecommendationQuery: t.Object({
    wine: t.String({ example: 'merlot' }),
    maxPrice: t.Optional(t.Number({ example: 50 })),
    minRating: t.Optional(t.Number({ example: 0.7 })),
    number: t.Optional(t.Number({ minimum: 1, maximum: 100, example: 3, default: 10 })),
  }),
  getWineRecommendationResponse200: t.Object(
    {
      recommendedWines: t.Array(
        t.Object({
          averageRating: t.Number(),
          description: t.String({ minLength: 1 }),
          id: t.Integer({ maximum: 9007199254740991 }),
          imageUrl: t.String({ minLength: 1 }),
          link: t.String({ minLength: 1 }),
          price: t.String({ minLength: 1 }),
          ratingCount: t.Integer({ maximum: 9007199254740991 }),
          score: t.Number(),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      totalFound: t.Integer({ maximum: 9007199254740991 }),
    },
    { description: '' },
  ),
} as const

export type FoodModel = { [k in keyof typeof FoodModel]: UnwrapSchema<(typeof FoodModel)[k]> }
