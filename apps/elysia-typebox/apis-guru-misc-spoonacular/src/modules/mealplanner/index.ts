import { Elysia, t } from 'elysia'
import { MealplannerModel } from './model'

export const mealplanner = new Elysia()
  .get('/mealplanner/generate', ({ query }) => { throw new Error('Not implemented') }, {
    query: MealplannerModel.generateMealPlanQuery,
    response: {
      200: MealplannerModel.generateMealPlanResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Generate Meal Plan',
      description: 'Generate a meal plan with three meals per day (breakfast, lunch, and dinner).',
      operationId: 'generateMealPlan',
    },
  })
  .delete('/mealplanner/:username/day/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.clearMealPlanDayParams,
    query: MealplannerModel.clearMealPlanDayQuery,
    response: {
      200: MealplannerModel.clearMealPlanDayResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Clear Meal Plan Day',
      description: "Delete all planned items from the user's meal plan for a specific day.",
      operationId: 'clearMealPlanDay',
    },
  })
  .post('/mealplanner/:username/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.addToMealPlanParams,
    query: MealplannerModel.addToMealPlanQuery,
    body: MealplannerModel.addToMealPlanBody,
    response: {
      200: MealplannerModel.addToMealPlanResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Add to Meal Plan',
      description: "Add an item to the user's meal plan.",
      operationId: 'addToMealPlan',
    },
  })
  .delete('/mealplanner/:username/items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.deleteFromMealPlanParams,
    query: MealplannerModel.deleteFromMealPlanQuery,
    response: {
      200: MealplannerModel.deleteFromMealPlanResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Delete from Meal Plan',
      description: "Delete an item from the user's meal plan.",
      operationId: 'deleteFromMealPlan',
    },
  })
  .get('/mealplanner/:username/shopping-list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.getShoppingListParams,
    query: MealplannerModel.getShoppingListQuery,
    response: {
      200: MealplannerModel.getShoppingListResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Get Shopping List',
      description: 'Get the current shopping list for the given user.',
      operationId: 'getShoppingList',
    },
  })
  .post('/mealplanner/:username/shopping-list/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.addToShoppingListParams,
    query: MealplannerModel.addToShoppingListQuery,
    body: MealplannerModel.addToShoppingListBody,
    response: {
      200: MealplannerModel.addToShoppingListResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Add to Shopping List',
      description: 'Add an item to the current shopping list of a user.',
      operationId: 'addToShoppingList',
    },
  })
  .delete('/mealplanner/:username/shopping-list/items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.deleteFromShoppingListParams,
    query: MealplannerModel.deleteFromShoppingListQuery,
    response: {
      200: MealplannerModel.deleteFromShoppingListResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Delete from Shopping List',
      description: 'Delete an item from the current shopping list of the user.',
      operationId: 'deleteFromShoppingList',
    },
  })
  .post('/mealplanner/:username/shopping-list/:start-date/:end-date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.generateShoppingListParams,
    query: MealplannerModel.generateShoppingListQuery,
    response: {
      200: MealplannerModel.generateShoppingListResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Generate Shopping List',
      description:
        'Generate the shopping list for a user from the meal planner in a given time frame.',
      operationId: 'generateShoppingList',
    },
  })
  .get('/mealplanner/:username/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.getMealPlanTemplatesParams,
    query: MealplannerModel.getMealPlanTemplatesQuery,
    response: {
      200: MealplannerModel.getMealPlanTemplatesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Get Meal Plan Templates',
      description: 'Get meal plan templates from user or public ones.',
      operationId: 'getMealPlanTemplates',
    },
  })
  .post('/mealplanner/:username/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.addMealPlanTemplateParams,
    query: MealplannerModel.addMealPlanTemplateQuery,
    response: {
      200: MealplannerModel.addMealPlanTemplateResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Add Meal Plan Template',
      description: 'Add a meal plan template for a user.',
      operationId: 'addMealPlanTemplate',
    },
  })
  .get('/mealplanner/:username/templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.getMealPlanTemplateParams,
    query: MealplannerModel.getMealPlanTemplateQuery,
    response: {
      200: MealplannerModel.getMealPlanTemplateResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Get Meal Plan Template',
      description: 'Get information about a meal plan template.',
      operationId: 'getMealPlanTemplate',
    },
  })
  .delete('/mealplanner/:username/templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.deleteMealPlanTemplateParams,
    query: MealplannerModel.deleteMealPlanTemplateQuery,
    response: {
      200: MealplannerModel.deleteMealPlanTemplateResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Delete Meal Plan Template',
      description: 'Delete a meal plan template for a user.',
      operationId: 'deleteMealPlanTemplate',
    },
  })
  .get('/mealplanner/:username/week/:start-date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MealplannerModel.getMealPlanWeekParams,
    query: MealplannerModel.getMealPlanWeekQuery,
    response: {
      200: MealplannerModel.getMealPlanWeekResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['meal planning'],
      summary: 'Get Meal Plan Week',
      description:
        "Retrieve a meal planned week for the given user. The username must be a spoonacular user and the hash must the the user's hash that can be found in his/her account.",
      operationId: 'getMealPlanWeek',
    },
  })
