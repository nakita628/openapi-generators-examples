import { Elysia, t } from 'elysia'
import { FoodModel } from './model'

export const food = new Elysia()
  .get('/food/converse', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.talkToChatbotQuery,
    response: {
      200: FoodModel.talkToChatbotResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Talk to Chatbot',
      description:
        'This endpoint can be used to have a conversation about food with the spoonacular chatbot. Use the "Get Conversation Suggests" endpoint to show your user what he or she can say.',
      operationId: 'talkToChatbot',
    },
  })
  .get('/food/converse/suggest', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getConversationSuggestsQuery,
    response: {
      200: FoodModel.getConversationSuggestsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Conversation Suggests',
      description:
        'This endpoint returns suggestions for things the user can say or ask the chatbot.',
      operationId: 'getConversationSuggests',
    },
  })
  .get('/food/customFoods/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchCustomFoodsQuery,
    response: {
      200: FoodModel.searchCustomFoodsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Search Custom Foods',
      description: "Search custom foods in a user's account.",
      operationId: 'searchCustomFoods',
    },
  })
  .post('/food/detect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FoodModel.detectFoodInTextHeaders,
    body: FoodModel.detectFoodInTextBody,
    response: {
      200: FoodModel.detectFoodInTextResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Detect Food in Text',
      description:
        'Take any text and find all mentions of food contained within it. This task is also called Named Entity Recognition (NER). In this case, the entities are foods. Either dishes, such as pizza or cheeseburger, or ingredients, such as cucumber or almonds.',
      operationId: 'detectFoodInText',
    },
  })
  .get('/food/images/analyze', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.imageAnalysisByURLQuery,
    response: {
      200: FoodModel.imageAnalysisByURLResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Image Analysis by URL',
      description:
        'Analyze a food image. The API tries to classify the image, guess the nutrition, and find a matching recipes.',
      operationId: 'imageAnalysisByURL',
    },
  })
  .get('/food/images/classify', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.imageClassificationByURLQuery,
    response: {
      200: FoodModel.imageClassificationByURLResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Image Classification by URL',
      description: 'Classify a food image.',
      operationId: 'imageClassificationByURL',
    },
  })
  .get('/food/ingredients/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.autocompleteIngredientSearchQuery,
    response: {
      200: FoodModel.autocompleteIngredientSearchResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Autocomplete Ingredient Search',
      description: 'Autocomplete the entry of an ingredient.',
      operationId: 'autocompleteIngredientSearch',
    },
  })
  .post('/food/ingredients/glycemicLoad', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoodModel.computeGlycemicLoadQuery,
    body: FoodModel.computeGlycemicLoadBody,
    response: {
      200: FoodModel.computeGlycemicLoadResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['recipes'],
      summary: 'Compute Glycemic Load',
      description:
        'Retrieve the glycemic index for a list of ingredients and compute the individual and total glycemic load.',
      operationId: 'computeGlycemicLoad',
    },
  })
  .post('/food/ingredients/map', ({ body }) => { throw new Error('Not implemented') }, {
    body: FoodModel.mapIngredientsToGroceryProductsBody,
    response: {
      200: FoodModel.mapIngredientsToGroceryProductsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Map Ingredients to Grocery Products',
      description: 'Map a set of ingredients to products you can buy in the grocery store.',
      operationId: 'mapIngredientsToGroceryProducts',
    },
  })
  .get('/food/ingredients/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.ingredientSearchQuery,
    response: {
      200: FoodModel.ingredientSearchResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Ingredient Search',
      description:
        'Search for simple whole foods (e.g. fruits, vegetables, nuts, grains, meat, fish, dairy etc.).',
      operationId: 'ingredientSearch',
    },
  })
  .get('/food/ingredients/substitutes', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getIngredientSubstitutesQuery,
    response: {
      200: FoodModel.getIngredientSubstitutesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Get Ingredient Substitutes',
      description: 'Search for substitutes for a given ingredient.',
      operationId: 'getIngredientSubstitutes',
    },
  })
  .get('/food/ingredients/:id/amount', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.computeIngredientAmountParams,
    query: FoodModel.computeIngredientAmountQuery,
    response: {
      200: FoodModel.computeIngredientAmountResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Compute Ingredient Amount',
      description:
        'Compute the amount you need of a certain ingredient for a certain nutritional goal. For example, how much pineapple do you have to eat to get 10 grams of protein?',
      operationId: 'computeIngredientAmount',
    },
  })
  .get('/food/ingredients/:id/information', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.getIngredientInformationParams,
    query: FoodModel.getIngredientInformationQuery,
    response: {
      200: FoodModel.getIngredientInformationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Get Ingredient Information',
      description:
        'Use an ingredient id to get all available information about an ingredient, such as its image and supermarket aisle.',
      operationId: 'getIngredientInformation',
    },
  })
  .get('/food/ingredients/:id/substitutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.getIngredientSubstitutesByIDParams,
    response: {
      200: FoodModel.getIngredientSubstitutesByIDResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['ingredients'],
      summary: 'Get Ingredient Substitutes by ID',
      description: 'Search for substitutes for a given ingredient.',
      operationId: 'getIngredientSubstitutesByID',
    },
  })
  .get('/food/jokes/random', () => { throw new Error('Not implemented') }, {
    response: {
      200: FoodModel.getARandomFoodJokeResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Random Food Joke',
      description:
        'Get a random joke that is related to food. Caution: this is an endpoint for adults!',
      operationId: 'getARandomFoodJoke',
    },
  })
  .get('/food/menuItems/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchMenuItemsQuery,
    response: {
      200: FoodModel.searchMenuItemsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['menu items'],
      summary: 'Search Menu Items',
      description:
        "Search over 115,000 menu items from over 800 fast food and chain restaurants. For example, McDonald's Big Mac or Starbucks Mocha.",
      operationId: 'searchMenuItems',
    },
  })
  .get('/food/menuItems/suggest', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.autocompleteMenuItemSearchQuery,
    response: {
      200: FoodModel.autocompleteMenuItemSearchResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['menu items'],
      summary: 'Autocomplete Menu Item Search',
      description:
        'Generate suggestions for menu items based on a (partial) query. The matches will be found by looking in the title only.',
      operationId: 'autocompleteMenuItemSearch',
    },
  })
  .get('/food/menuItems/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.getMenuItemInformationParams,
    response: {
      200: FoodModel.getMenuItemInformationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['menu items'],
      summary: 'Get Menu Item Information',
      description:
        'Use a menu item id to get all available information about a menu item, such as nutrition.',
      operationId: 'getMenuItemInformation',
    },
  })
  .get('/food/menuItems/:id/nutritionLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.menuItemNutritionLabelWidgetParams,
    query: FoodModel.menuItemNutritionLabelWidgetQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['menu items'],
      summary: 'Menu Item Nutrition Label Widget',
      description: "Visualize a menu item's nutritional label information as HTML including CSS.",
      operationId: 'menuItemNutritionLabelWidget',
    },
  })
  .get('/food/menuItems/:id/nutritionLabel.png', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.menuItemNutritionLabelImageParams,
    query: FoodModel.menuItemNutritionLabelImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['menu items'],
      summary: 'Menu Item Nutrition Label Image',
      description: "Visualize a menu item's nutritional label information as an image.",
      operationId: 'menuItemNutritionLabelImage',
    },
  })
  .get('/food/menuItems/:id/nutritionWidget', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FoodModel.visualizeMenuItemNutritionByIDParams,
    query: FoodModel.visualizeMenuItemNutritionByIDQuery,
    headers: FoodModel.visualizeMenuItemNutritionByIDHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['menu items'],
      summary: 'Menu Item Nutrition by ID Widget',
      description: "Visualize a menu item's nutritional information as HTML including CSS.",
      operationId: 'visualizeMenuItemNutritionByID',
    },
  })
  .get('/food/menuItems/:id/nutritionWidget.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.menuItemNutritionByIDImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['menu items'],
      summary: 'Menu Item Nutrition by ID Image',
      description: "Visualize a menu item's nutritional information as HTML including CSS.",
      operationId: 'menuItemNutritionByIDImage',
    },
  })
  .post('/food/products/classify', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoodModel.classifyGroceryProductQuery,
    body: FoodModel.classifyGroceryProductBody,
    response: {
      200: FoodModel.classifyGroceryProductResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Classify Grocery Product',
      description:
        'This endpoint allows you to match a packaged food to a basic category, e.g. a specific brand of milk to the category milk.',
      operationId: 'classifyGroceryProduct',
    },
  })
  .post('/food/products/classifyBatch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoodModel.classifyGroceryProductBulkQuery,
    body: FoodModel.classifyGroceryProductBulkBody,
    response: {
      200: FoodModel.classifyGroceryProductBulkResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Classify Grocery Product Bulk',
      description: 'Provide a set of product jsons, get back classified products.',
      operationId: 'classifyGroceryProductBulk',
    },
  })
  .get('/food/products/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchGroceryProductsQuery,
    response: {
      200: FoodModel.searchGroceryProductsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Search Grocery Products',
      description: 'Search packaged food products, such as frozen pizza or Greek yogurt.',
      operationId: 'searchGroceryProducts',
    },
  })
  .get('/food/products/suggest', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.autocompleteProductSearchQuery,
    response: {
      200: FoodModel.autocompleteProductSearchResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Autocomplete Product Search',
      description:
        'Generate suggestions for grocery products based on a (partial) query. The matches will be found by looking in the title only.',
      operationId: 'autocompleteProductSearch',
    },
  })
  .get('/food/products/upc/:upc', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.searchGroceryProductsByUPCParams,
    response: {
      200: FoodModel.searchGroceryProductsByUPCResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Search Grocery Products by UPC',
      description: 'Get information about a packaged food using its UPC.',
      operationId: 'searchGroceryProductsByUPC',
    },
  })
  .get('/food/products/upc/:upc/comparable', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.getComparableProductsParams,
    response: {
      200: FoodModel.getComparableProductsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Get Comparable Products',
      description: 'Find comparable products to the given one.',
      operationId: 'getComparableProducts',
    },
  })
  .get('/food/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.getProductInformationParams,
    response: {
      200: FoodModel.getProductInformationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['products'],
      summary: 'Get Product Information',
      description:
        'Use a product id to get full information about a product, such as ingredients, nutrition, etc. The nutritional information is per serving.',
      operationId: 'getProductInformation',
    },
  })
  .get('/food/products/:id/nutritionLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.productNutritionLabelWidgetParams,
    query: FoodModel.productNutritionLabelWidgetQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Product Nutrition Label Widget',
      description: "Get a product's nutrition label as an HTML widget.",
      operationId: 'productNutritionLabelWidget',
    },
  })
  .get('/food/products/:id/nutritionLabel.png', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoodModel.productNutritionLabelImageParams,
    query: FoodModel.productNutritionLabelImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Product Nutrition Label Image',
      description: "Get a product's nutrition label as an image.",
      operationId: 'productNutritionLabelImage',
    },
  })
  .get('/food/products/:id/nutritionWidget', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FoodModel.visualizeProductNutritionByIDParams,
    query: FoodModel.visualizeProductNutritionByIDQuery,
    headers: FoodModel.visualizeProductNutritionByIDHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Product Nutrition by ID Widget',
      description: "Visualize a product's nutritional information as HTML including CSS.",
      operationId: 'visualizeProductNutritionByID',
    },
  })
  .get('/food/products/:id/nutritionWidget.png', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoodModel.productNutritionByIDImageParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Product Nutrition by ID Image',
      description: "Visualize a product's nutritional information as an image.",
      operationId: 'productNutritionByIDImage',
    },
  })
  .get('/food/restaurants/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchRestaurantsQuery,
    response: {
      200: FoodModel.searchRestaurantsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Search Restaurants',
      description:
        'Search through thousands of restaurants (in North America) by location, cuisine, budget, and more.',
      operationId: 'searchRestaurants',
    },
  })
  .get('/food/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchAllFoodQuery,
    response: {
      200: FoodModel.searchAllFoodResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Search All Food',
      description:
        'Search all food content with one call. That includes recipes, grocery products, menu items, simple foods (ingredients), and food videos.',
      operationId: 'searchAllFood',
    },
  })
  .get('/food/site/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchSiteContentQuery,
    response: {
      200: FoodModel.searchSiteContentResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Search Site Content',
      description:
        "Search spoonacular's site content. You'll be able to find everything that you could also find using the search suggestions on spoonacular.com. This is a suggest API so you can send partial strings as queries.",
      operationId: 'searchSiteContent',
    },
  })
  .get('/food/trivia/random', () => { throw new Error('Not implemented') }, {
    response: {
      200: FoodModel.getRandomFoodTriviaResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Random Food Trivia',
      description: 'Returns random food trivia.',
      operationId: 'getRandomFoodTrivia',
    },
  })
  .get('/food/videos/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.searchFoodVideosQuery,
    response: {
      200: FoodModel.searchFoodVideosResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['misc'],
      summary: 'Search Food Videos',
      description: 'Find recipe and other food related videos.',
      operationId: 'searchFoodVideos',
    },
  })
  .get('/food/wine/description', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getWineDescriptionQuery,
    response: {
      200: FoodModel.getWineDescriptionResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['wine'],
      summary: 'Wine Description',
      description:
        'Get a simple description of a certain wine, e.g. "malbec", "riesling", or "merlot".',
      operationId: 'getWineDescription',
    },
  })
  .get('/food/wine/dishes', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getDishPairingForWineQuery,
    response: {
      200: FoodModel.getDishPairingForWineResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['wine'],
      summary: 'Dish Pairing for Wine',
      description: 'Find a dish that goes well with a given wine.',
      operationId: 'getDishPairingForWine',
    },
  })
  .get('/food/wine/pairing', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getWinePairingQuery,
    response: {
      200: FoodModel.getWinePairingResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['wine'],
      summary: 'Wine Pairing',
      description:
        'Find a wine that goes well with a food. Food can be a dish name ("steak"), an ingredient name ("salmon"), or a cuisine ("italian").',
      operationId: 'getWinePairing',
    },
  })
  .get('/food/wine/recommendation', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getWineRecommendationQuery,
    response: {
      200: FoodModel.getWineRecommendationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['wine'],
      summary: 'Wine Recommendation',
      description:
        'Get a specific wine recommendation (concrete product) for a given wine type, e.g. "merlot".',
      operationId: 'getWineRecommendation',
    },
  })
