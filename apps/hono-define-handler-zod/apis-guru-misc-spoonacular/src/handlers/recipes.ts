import { Hono } from 'hono'
import {
  postRecipesAnalyzeHandler,
  postRecipesAnalyzeInstructionsHandler,
  getRecipesAutocompleteHandler,
  getRecipesComplexSearchHandler,
  getRecipesConvertHandler,
  postRecipesCuisineHandler,
  getRecipesExtractHandler,
  getRecipesFindByIngredientsHandler,
  getRecipesFindByNutrientsHandler,
  getRecipesGuessNutritionHandler,
  getRecipesInformationBulkHandler,
  postRecipesParseIngredientsHandler,
  getRecipesQueriesAnalyzeHandler,
  getRecipesQuickAnswerHandler,
  getRecipesRandomHandler,
  postRecipesVisualizeEquipmentHandler,
  postRecipesVisualizeIngredientsHandler,
  postRecipesVisualizeNutritionHandler,
  postRecipesVisualizePriceEstimatorHandler,
  postRecipesVisualizeRecipeHandler,
  postRecipesVisualizeTasteHandler,
  getRecipesIdAnalyzedInstructionsHandler,
  getRecipesIdCardHandler,
  getRecipesIdEquipmentWidgetHandler,
  getRecipesIdEquipmentWidgetJsonHandler,
  getRecipesIdEquipmentWidgetPngHandler,
  getRecipesIdInformationHandler,
  getRecipesIdIngredientWidgetHandler,
  getRecipesIdIngredientWidgetJsonHandler,
  getRecipesIdIngredientWidgetPngHandler,
  getRecipesIdNutritionLabelHandler,
  getRecipesIdNutritionLabelPngHandler,
  getRecipesIdNutritionWidgetHandler,
  getRecipesIdNutritionWidgetJsonHandler,
  getRecipesIdNutritionWidgetPngHandler,
  getRecipesIdPriceBreakdownWidgetHandler,
  getRecipesIdPriceBreakdownWidgetJsonHandler,
  getRecipesIdPriceBreakdownWidgetPngHandler,
  getRecipesIdSimilarHandler,
  getRecipesIdSummaryHandler,
  getRecipesIdTasteWidgetHandler,
  getRecipesIdTasteWidgetJsonHandler,
  getRecipesIdTasteWidgetPngHandler,
} from '../routes'

export const recipesHandler = new Hono()
  .post(
    '/recipes/analyze',
    postRecipesAnalyzeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/analyzeInstructions',
    postRecipesAnalyzeInstructionsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/autocomplete',
    getRecipesAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/complexSearch',
    getRecipesComplexSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/convert',
    getRecipesConvertHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/cuisine',
    postRecipesCuisineHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/extract',
    getRecipesExtractHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/findByIngredients',
    getRecipesFindByIngredientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/findByNutrients',
    getRecipesFindByNutrientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/guessNutrition',
    getRecipesGuessNutritionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/informationBulk',
    getRecipesInformationBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/parseIngredients',
    postRecipesParseIngredientsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/queries/analyze',
    getRecipesQueriesAnalyzeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/quickAnswer',
    getRecipesQuickAnswerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/random',
    getRecipesRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizeEquipment',
    postRecipesVisualizeEquipmentHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizeIngredients',
    postRecipesVisualizeIngredientsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizeNutrition',
    postRecipesVisualizeNutritionHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizePriceEstimator',
    postRecipesVisualizePriceEstimatorHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizeRecipe',
    postRecipesVisualizeRecipeHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipes/visualizeTaste',
    postRecipesVisualizeTasteHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/analyzedInstructions',
    getRecipesIdAnalyzedInstructionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/card',
    getRecipesIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/equipmentWidget',
    getRecipesIdEquipmentWidgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/equipmentWidget.json',
    getRecipesIdEquipmentWidgetJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/equipmentWidget.png',
    getRecipesIdEquipmentWidgetPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/information',
    getRecipesIdInformationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/ingredientWidget',
    getRecipesIdIngredientWidgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/ingredientWidget.json',
    getRecipesIdIngredientWidgetJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/ingredientWidget.png',
    getRecipesIdIngredientWidgetPngHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/nutritionLabel',
    getRecipesIdNutritionLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/nutritionLabel.png',
    getRecipesIdNutritionLabelPngHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/nutritionWidget',
    getRecipesIdNutritionWidgetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/nutritionWidget.json',
    getRecipesIdNutritionWidgetJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/nutritionWidget.png',
    getRecipesIdNutritionWidgetPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/priceBreakdownWidget',
    getRecipesIdPriceBreakdownWidgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/priceBreakdownWidget.json',
    getRecipesIdPriceBreakdownWidgetJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/priceBreakdownWidget.png',
    getRecipesIdPriceBreakdownWidgetPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/similar',
    getRecipesIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/summary',
    getRecipesIdSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/tasteWidget',
    getRecipesIdTasteWidgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/tasteWidget.json',
    getRecipesIdTasteWidgetJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipes/:id/tasteWidget.png',
    getRecipesIdTasteWidgetPngHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
