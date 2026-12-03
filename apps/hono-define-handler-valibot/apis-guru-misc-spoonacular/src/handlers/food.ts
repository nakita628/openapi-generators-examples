import { Hono } from 'hono'
import {
  getFoodConverseHandler,
  getFoodConverseSuggestHandler,
  getFoodCustomFoodsSearchHandler,
  postFoodDetectHandler,
  getFoodImagesAnalyzeHandler,
  getFoodImagesClassifyHandler,
  getFoodIngredientsAutocompleteHandler,
  postFoodIngredientsGlycemicLoadHandler,
  postFoodIngredientsMapHandler,
  getFoodIngredientsSearchHandler,
  getFoodIngredientsSubstitutesHandler,
  getFoodIngredientsIdAmountHandler,
  getFoodIngredientsIdInformationHandler,
  getFoodIngredientsIdSubstitutesHandler,
  getFoodJokesRandomHandler,
  getFoodMenuItemsSearchHandler,
  getFoodMenuItemsSuggestHandler,
  getFoodMenuItemsIdHandler,
  getFoodMenuItemsIdNutritionLabelHandler,
  getFoodMenuItemsIdNutritionLabelPngHandler,
  getFoodMenuItemsIdNutritionWidgetHandler,
  getFoodMenuItemsIdNutritionWidgetPngHandler,
  postFoodProductsClassifyHandler,
  postFoodProductsClassifyBatchHandler,
  getFoodProductsSearchHandler,
  getFoodProductsSuggestHandler,
  getFoodProductsUpcUpcHandler,
  getFoodProductsUpcUpcComparableHandler,
  getFoodProductsIdHandler,
  getFoodProductsIdNutritionLabelHandler,
  getFoodProductsIdNutritionLabelPngHandler,
  getFoodProductsIdNutritionWidgetHandler,
  getFoodProductsIdNutritionWidgetPngHandler,
  getFoodRestaurantsSearchHandler,
  getFoodSearchHandler,
  getFoodSiteSearchHandler,
  getFoodTriviaRandomHandler,
  getFoodVideosSearchHandler,
  getFoodWineDescriptionHandler,
  getFoodWineDishesHandler,
  getFoodWinePairingHandler,
  getFoodWineRecommendationHandler,
} from '../routes'

export const foodHandler = new Hono()
  .get(
    '/food/converse',
    getFoodConverseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/converse/suggest',
    getFoodConverseSuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/customFoods/search',
    getFoodCustomFoodsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/detect',
    postFoodDetectHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/images/analyze',
    getFoodImagesAnalyzeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/images/classify',
    getFoodImagesClassifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/autocomplete',
    getFoodIngredientsAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/ingredients/glycemicLoad',
    postFoodIngredientsGlycemicLoadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/ingredients/map',
    postFoodIngredientsMapHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/search',
    getFoodIngredientsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/substitutes',
    getFoodIngredientsSubstitutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/:id/amount',
    getFoodIngredientsIdAmountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/:id/information',
    getFoodIngredientsIdInformationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredients/:id/substitutes',
    getFoodIngredientsIdSubstitutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/jokes/random',
    getFoodJokesRandomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/search',
    getFoodMenuItemsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/suggest',
    getFoodMenuItemsSuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/:id',
    getFoodMenuItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/:id/nutritionLabel',
    getFoodMenuItemsIdNutritionLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/:id/nutritionLabel.png',
    getFoodMenuItemsIdNutritionLabelPngHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/:id/nutritionWidget',
    getFoodMenuItemsIdNutritionWidgetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/menuItems/:id/nutritionWidget.png',
    getFoodMenuItemsIdNutritionWidgetPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/products/classify',
    postFoodProductsClassifyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/food/products/classifyBatch',
    postFoodProductsClassifyBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/search',
    getFoodProductsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/suggest',
    getFoodProductsSuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/upc/:upc',
    getFoodProductsUpcUpcHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/upc/:upc/comparable',
    getFoodProductsUpcUpcComparableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/:id',
    getFoodProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/:id/nutritionLabel',
    getFoodProductsIdNutritionLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/:id/nutritionLabel.png',
    getFoodProductsIdNutritionLabelPngHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/:id/nutritionWidget',
    getFoodProductsIdNutritionWidgetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/products/:id/nutritionWidget.png',
    getFoodProductsIdNutritionWidgetPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/restaurants/search',
    getFoodRestaurantsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/search',
    getFoodSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/site/search',
    getFoodSiteSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/trivia/random',
    getFoodTriviaRandomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/videos/search',
    getFoodVideosSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/wine/description',
    getFoodWineDescriptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/wine/dishes',
    getFoodWineDishesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/wine/pairing',
    getFoodWinePairingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/wine/recommendation',
    getFoodWineRecommendationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
