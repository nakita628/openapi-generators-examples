import { Elysia, t } from 'elysia'
import { RecipesModel } from './model'

export const recipes = new Elysia()
  .post('/recipes/analyze', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.analyzeRecipeQuery,
    body: RecipesModel.analyzeRecipeBody,
    response: {
      200: RecipesModel.analyzeRecipeResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Analyze Recipe',
      description:
        'This endpoint allows you to send raw recipe information, such as title, servings, and ingredients, to then see what we compute (badges, diets, nutrition, and more). This is useful if you have your own recipe data and want to enrich it with our semantic analysis.',
      operationId: 'analyzeRecipe',
    },
  })
  .post('/recipes/analyzeInstructions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipesModel.analyzeRecipeInstructionsHeaders,
    body: RecipesModel.analyzeRecipeInstructionsBody,
    response: {
      200: RecipesModel.analyzeRecipeInstructionsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Analyze Recipe Instructions',
      description:
        "This endpoint allows you to break down instructions into atomic steps. Furthermore, each step will contain the ingredients and equipment required. Additionally, all ingredients and equipment from the recipe's instructions will be extracted independently of the step they're used in.",
      operationId: 'analyzeRecipeInstructions',
    },
  })
  .get('/recipes/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.autocompleteRecipeSearchQuery,
    response: {
      200: RecipesModel.autocompleteRecipeSearchResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Autocomplete Recipe Search',
      description: 'Autocomplete a partial input to suggest possible recipe names.',
      operationId: 'autocompleteRecipeSearch',
    },
  })
  .get('/recipes/complexSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.searchRecipesQuery,
    response: {
      200: RecipesModel.searchRecipesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Search Recipes',
      description:
        'Search through hundreds of thousands of recipes using advanced filtering and ranking. NOTE: This method combines searching by query, by ingredients, and by nutrients into one endpoint.',
      operationId: 'searchRecipes',
    },
  })
  .get('/recipes/convert', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.convertAmountsQuery,
    response: {
      200: RecipesModel.convertAmountsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Convert Amounts',
      description: 'Convert amounts like "2 cups of flour to grams".',
      operationId: 'convertAmounts',
    },
  })
  .post('/recipes/cuisine', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipesModel.classifyCuisineHeaders,
    body: RecipesModel.classifyCuisineBody,
    response: {
      200: RecipesModel.classifyCuisineResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Classify Cuisine',
      description: "Classify the recipe's cuisine.",
      operationId: 'classifyCuisine',
    },
  })
  .get('/recipes/extract', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.extractRecipeFromWebsiteQuery,
    response: {
      200: RecipesModel.extractRecipeFromWebsiteResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Extract Recipe from Website',
      description:
        'This endpoint lets you extract recipe data such as title, ingredients, and instructions from any properly formatted Website.',
      operationId: 'extractRecipeFromWebsite',
    },
  })
  .get('/recipes/findByIngredients', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.searchRecipesByIngredientsQuery,
    response: {
      200: RecipesModel.searchRecipesByIngredientsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Search Recipes by Ingredients',
      description:
        "\nEver wondered what recipes you can cook with the ingredients you have in your fridge or pantry? This endpoint lets you find recipes that either maximize the usage of ingredients you have at hand (pre shopping) or minimize the ingredients that you don't currently have (post shopping).\n        ",
      operationId: 'searchRecipesByIngredients',
    },
  })
  .get('/recipes/findByNutrients', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.searchRecipesByNutrientsQuery,
    response: {
      200: RecipesModel.searchRecipesByNutrientsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Search Recipes by Nutrients',
      description:
        'Find a set of recipes that adhere to the given nutritional limits. You may set limits for macronutrients (calories, protein, fat, and carbohydrate) and/or many micronutrients.',
      operationId: 'searchRecipesByNutrients',
    },
  })
  .get('/recipes/guessNutrition', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.guessNutritionByDishNameQuery,
    response: {
      200: RecipesModel.guessNutritionByDishNameResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Guess Nutrition by Dish Name',
      description: 'Estimate the macronutrients of a dish based on its title.',
      operationId: 'guessNutritionByDishName',
    },
  })
  .get('/recipes/informationBulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.getRecipeInformationBulkQuery,
    response: {
      200: RecipesModel.getRecipeInformationBulkResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Get Recipe Information Bulk',
      description:
        'Get information about multiple recipes at once. This is equivalent to calling the Get Recipe Information endpoint multiple times, but faster.',
      operationId: 'getRecipeInformationBulk',
    },
  })
  .post('/recipes/parseIngredients', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.parseIngredientsQuery,
    headers: RecipesModel.parseIngredientsHeaders,
    body: RecipesModel.parseIngredientsBody,
    response: {
      200: RecipesModel.parseIngredientsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Parse Ingredients',
      description: 'Extract an ingredient from plain text.',
      operationId: 'parseIngredients',
    },
  })
  .get('/recipes/queries/analyze', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.analyzeARecipeSearchQueryQuery,
    response: {
      200: RecipesModel.analyzeARecipeSearchQueryResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Analyze a Recipe Search Query',
      description: 'Parse a recipe search query to find out its intention.',
      operationId: 'analyzeARecipeSearchQuery',
    },
  })
  .get('/recipes/quickAnswer', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.quickAnswerQuery,
    response: {
      200: RecipesModel.quickAnswerResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Quick Answer',
      description: 'Answer a nutrition related natural language question.',
      operationId: 'quickAnswer',
    },
  })
  .get('/recipes/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.getRandomRecipesQuery,
    response: {
      200: RecipesModel.getRandomRecipesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Get Random Recipes',
      description:
        'Find random (popular) recipes. If you need to filter recipes by diet, nutrition etc. you might want to consider using the complex recipe search endpoint and set the sort request parameter to random.',
      operationId: 'getRandomRecipes',
    },
  })
  .post('/recipes/visualizeEquipment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipesModel.visualizeEquipmentHeaders,
    body: RecipesModel.visualizeEquipmentBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Equipment Widget',
      description: 'Visualize the equipment used to make a recipe.',
      operationId: 'visualizeEquipment',
    },
  })
  .post('/recipes/visualizeIngredients', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.visualizeIngredientsQuery,
    headers: RecipesModel.visualizeIngredientsHeaders,
    body: RecipesModel.visualizeIngredientsBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ingredients'],
      summary: 'Ingredients Widget',
      description: 'Visualize ingredients of a recipe. You can play around with that endpoint!',
      operationId: 'visualizeIngredients',
    },
  })
  .post('/recipes/visualizeNutrition', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.visualizeRecipeNutritionQuery,
    headers: RecipesModel.visualizeRecipeNutritionHeaders,
    body: RecipesModel.visualizeRecipeNutritionBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Nutrition Widget',
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
      operationId: 'visualizeRecipeNutrition',
    },
  })
  .post('/recipes/visualizePriceEstimator', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.visualizePriceBreakdownQuery,
    headers: RecipesModel.visualizePriceBreakdownHeaders,
    body: RecipesModel.visualizePriceBreakdownBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Price Breakdown Widget',
      description: 'Visualize the price breakdown of a recipe.',
      operationId: 'visualizePriceBreakdown',
    },
  })
  .post('/recipes/visualizeRecipe', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipesModel.createRecipeCardHeaders,
    body: RecipesModel.createRecipeCardBody,
    response: {
      200: RecipesModel.createRecipeCardResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Create Recipe Card',
      description: 'Generate a recipe card for a recipe.',
      operationId: 'createRecipeCard',
    },
  })
  .post('/recipes/visualizeTaste', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.visualizeRecipeTasteQuery,
    headers: RecipesModel.visualizeRecipeTasteHeaders,
    body: RecipesModel.visualizeRecipeTasteBody,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Taste Widget',
      description:
        "Visualize a recipe's taste information as HTML including CSS. You can play around with that endpoint!",
      operationId: 'visualizeRecipeTaste',
    },
  })
  .get('/recipes/:id/analyzedInstructions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getAnalyzedRecipeInstructionsParams,
    query: RecipesModel.getAnalyzedRecipeInstructionsQuery,
    response: {
      200: RecipesModel.getAnalyzedRecipeInstructionsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Get Analyzed Recipe Instructions',
      description:
        "Get an analyzed breakdown of a recipe's instructions. Each step is enriched with the ingredients and equipment required.",
      operationId: 'getAnalyzedRecipeInstructions',
    },
  })
  .get('/recipes/:id/card', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.createRecipeCardGetParams,
    query: RecipesModel.createRecipeCardGetQuery,
    response: {
      200: RecipesModel.createRecipeCardGetResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Create Recipe Card',
      description: 'Generate a recipe card for a recipe.',
      operationId: 'createRecipeCardGet',
    },
  })
  .get('/recipes/:id/equipmentWidget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.visualizeRecipeEquipmentByIDParams,
    query: RecipesModel.visualizeRecipeEquipmentByIDQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Equipment by ID Widget',
      description: "Visualize a recipe's equipment list.",
      operationId: 'visualizeRecipeEquipmentByID',
    },
  })
  .get('/recipes/:id/equipmentWidget.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipeEquipmentByIDParams,
    response: {
      200: RecipesModel.getRecipeEquipmentByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Equipment by ID',
      description: "Get a recipe's equipment list.",
      operationId: 'getRecipeEquipmentByID',
    },
  })
  .get('/recipes/:id/equipmentWidget.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.equipmentByIDImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Equipment by ID Image',
      description: "Visualize a recipe's equipment list as an image.",
      operationId: 'equipmentByIDImage',
    },
  })
  .get('/recipes/:id/information', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipeInformationParams,
    query: RecipesModel.getRecipeInformationQuery,
    response: {
      200: RecipesModel.getRecipeInformationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Get Recipe Information',
      description:
        'Use a recipe id to get full information about a recipe, such as ingredients, nutrition, diet and allergen information, etc.',
      operationId: 'getRecipeInformation',
    },
  })
  .get('/recipes/:id/ingredientWidget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.visualizeRecipeIngredientsByIDParams,
    query: RecipesModel.visualizeRecipeIngredientsByIDQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Ingredients by ID Widget',
      description: "Visualize a recipe's ingredient list.",
      operationId: 'visualizeRecipeIngredientsByID',
    },
  })
  .get('/recipes/:id/ingredientWidget.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipeIngredientsByIDParams,
    response: {
      200: RecipesModel.getRecipeIngredientsByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Ingredients by ID',
      description: "Get a recipe's ingredient list.",
      operationId: 'getRecipeIngredientsByID',
    },
  })
  .get('/recipes/:id/ingredientWidget.png', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.ingredientsByIDImageParams,
    query: RecipesModel.ingredientsByIDImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['ingredients', 'recipes'],
      summary: 'Ingredients by ID Image',
      description: "Visualize a recipe's ingredient list.",
      operationId: 'ingredientsByIDImage',
    },
  })
  .get('/recipes/:id/nutritionLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.recipeNutritionLabelWidgetParams,
    query: RecipesModel.recipeNutritionLabelWidgetQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Nutrition Label Widget',
      description: "Get a recipe's nutrition label as an HTML widget.",
      operationId: 'recipeNutritionLabelWidget',
    },
  })
  .get('/recipes/:id/nutritionLabel.png', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.recipeNutritionLabelImageParams,
    query: RecipesModel.recipeNutritionLabelImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Nutrition Label Image',
      description: "Get a recipe's nutrition label as an image.",
      operationId: 'recipeNutritionLabelImage',
    },
  })
  .get('/recipes/:id/nutritionWidget', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.visualizeRecipeNutritionByIDParams,
    query: RecipesModel.visualizeRecipeNutritionByIDQuery,
    headers: RecipesModel.visualizeRecipeNutritionByIDHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Nutrition by ID Widget',
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
      operationId: 'visualizeRecipeNutritionByID',
    },
  })
  .get('/recipes/:id/nutritionWidget.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipeNutritionWidgetByIDParams,
    response: {
      200: RecipesModel.getRecipeNutritionWidgetByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Nutrition by ID',
      description: "Get a recipe's nutrition data.",
      operationId: 'getRecipeNutritionWidgetByID',
    },
  })
  .get('/recipes/:id/nutritionWidget.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.recipeNutritionByIDImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Nutrition by ID Image',
      description: "Visualize a recipe's nutritional information as an image.",
      operationId: 'recipeNutritionByIDImage',
    },
  })
  .get('/recipes/:id/priceBreakdownWidget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.visualizeRecipePriceBreakdownByIDParams,
    query: RecipesModel.visualizeRecipePriceBreakdownByIDQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Price Breakdown by ID Widget',
      description: "Visualize a recipe's price breakdown.",
      operationId: 'visualizeRecipePriceBreakdownByID',
    },
  })
  .get('/recipes/:id/priceBreakdownWidget.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipePriceBreakdownByIDParams,
    response: {
      200: RecipesModel.getRecipePriceBreakdownByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Price Breakdown by ID',
      description: "Get a recipe's price breakdown data.",
      operationId: 'getRecipePriceBreakdownByID',
    },
  })
  .get('/recipes/:id/priceBreakdownWidget.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.priceBreakdownByIDImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Price Breakdown by ID Image',
      description: "Visualize a recipe's price breakdown.",
      operationId: 'priceBreakdownByIDImage',
    },
  })
  .get('/recipes/:id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getSimilarRecipesParams,
    query: RecipesModel.getSimilarRecipesQuery,
    response: {
      200: RecipesModel.getSimilarRecipesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Get Similar Recipes',
      description: 'Find recipes which are similar to the given one.',
      operationId: 'getSimilarRecipes',
    },
  })
  .get('/recipes/:id/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.summarizeRecipeParams,
    response: {
      200: RecipesModel.summarizeRecipeResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Summarize Recipe',
      description:
        'Automatically generate a short description that summarizes key information about the recipe.',
      operationId: 'summarizeRecipe',
    },
  })
  .get('/recipes/:id/tasteWidget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.visualizeRecipeTasteByIDParams,
    query: RecipesModel.visualizeRecipeTasteByIDQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Taste by ID Widget',
      description:
        "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      operationId: 'visualizeRecipeTasteByID',
    },
  })
  .get('/recipes/:id/tasteWidget.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.getRecipeTasteByIDParams,
    query: RecipesModel.getRecipeTasteByIDQuery,
    response: {
      200: RecipesModel.getRecipeTasteByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Taste by ID',
      description:
        "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      operationId: 'getRecipeTasteByID',
    },
  })
  .get('/recipes/:id/tasteWidget.png', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.recipeTasteByIDImageParams,
    query: RecipesModel.recipeTasteByIDImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['recipes'],
      summary: 'Recipe Taste by ID Image',
      description:
        "Get a recipe's taste as an image. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      operationId: 'recipeTasteByIDImage',
    },
  })
