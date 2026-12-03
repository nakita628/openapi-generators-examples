import { Elysia } from 'elysia'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
  API2GroceryListDepartmentResultSchema,
  BigOvenModelAPIGroceryGroceryListSchema,
  BigOvenModelAPIGroceryItemSchema,
  BigOvenModelAPIRecipeInfoSchema,
  BigOvenModelAPIUserInfoSchema,
  BigOvenModelAPI2GroceryListSchema,
  BigOvenModelAPI2RecipeInfoxSchema,
  BigOvenModelAPI2UserInfoTinyxSchema,
  BigOvenModelShoppingListLineSchema,
  SystemObjectSchema,
} from '../../components/schemas'
import { GrocerylistModel } from './model'

export const grocerylist = new Elysia()
  .model({
    API2ControllersWebAPIGroceryListControllerDepartmentModel:
      API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
    API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest:
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
    API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest:
      API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
    API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest:
      API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
    API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest:
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
    API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest:
      API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
    API2GroceryListDepartmentResult: API2GroceryListDepartmentResultSchema,
    BigOvenModelAPIGroceryGroceryList: BigOvenModelAPIGroceryGroceryListSchema,
    BigOvenModelAPIGroceryItem: BigOvenModelAPIGroceryItemSchema,
    BigOvenModelAPIRecipeInfo: BigOvenModelAPIRecipeInfoSchema,
    BigOvenModelAPIUserInfo: BigOvenModelAPIUserInfoSchema,
    BigOvenModelAPI2GroceryList: BigOvenModelAPI2GroceryListSchema,
    BigOvenModelAPI2RecipeInfox: BigOvenModelAPI2RecipeInfoxSchema,
    BigOvenModelAPI2UserInfoTinyx: BigOvenModelAPI2UserInfoTinyxSchema,
    BigOvenModelShoppingListLine: BigOvenModelShoppingListLineSchema,
    SystemObject: SystemObjectSchema,
  })
  .get('/grocerylist', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BigOvenModelAPI2GroceryList' },
    detail: {
      tags: ['GroceryList'],
      summary: "Get the user's grocery list.  User is determined by Basic Authentication.",
      operationId: 'GroceryList_Get',
    },
  })
  .delete('/grocerylist', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['GroceryList'],
      summary:
        'Delete all the items on a grocery list; faster operation than a sync with deleted items.',
      operationId: 'GroceryList_Delete',
    },
  })
  .post('/grocerylist/clearcheckedlines', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BigOvenModelAPI2GroceryList' },
    detail: {
      tags: ['GroceryList'],
      summary: 'Clears the checked lines.',
      operationId: 'GroceryList_GroceryListRemoveMarkedItems',
    },
  })
  .post('/grocerylist/department', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ControllersWebAPIGroceryListControllerDepartmentModel',
    response: { 200: GrocerylistModel.GroceryList_DepartmentResponse200 },
    detail: {
      tags: ['GroceryList'],
      summary: 'Departmentalize a list of strings -- used for ad-hoc grocery list item addition',
      operationId: 'GroceryList_Department',
    },
  })
  .post('/grocerylist/item', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest',
    response: { 200: 'BigOvenModelShoppingListLine' },
    detail: {
      tags: ['GroceryList'],
      summary: 'Add a single line item to the grocery list',
      operationId: 'postGrocerylistItem',
    },
  })
  .put('/grocerylist/item/:guid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GrocerylistModel.GroceryList_GroceryListItemGuidParams,
    body: 'API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest',
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['GroceryList'],
      summary: 'Update a grocery item by GUID',
      operationId: 'GroceryList_GroceryListItemGuid',
    },
  })
  .delete('/grocerylist/item/:guid', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrocerylistModel.GroceryList_DeleteItemByGuidParams,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['GroceryList'],
      summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
      operationId: 'GroceryList_DeleteItemByGuid',
    },
  })
  .post('/grocerylist/line', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest',
    response: { 200: 'BigOvenModelShoppingListLine' },
    detail: {
      tags: ['GroceryList'],
      summary: 'Add a single line item to the grocery list',
      operationId: 'GroceryList_Post',
    },
  })
  .post('/grocerylist/recipe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest',
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['GroceryList'],
      summary:
        'Add a Recipe to the grocery list.  In the request data, pass in recipeId, scale (scale=1.0 says to keep the recipe the same size as originally posted), markAsPending (true/false) to indicate that\r\n            the lines in the recipe should be marked in a "pending" (unconfirmed by user) state.',
      operationId: 'GroceryList_AddRecipe',
    },
  })
  .post('/grocerylist/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest',
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['GroceryList'],
      summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
      operationId: 'GroceryList_PostGroceryListSync',
    },
  })
