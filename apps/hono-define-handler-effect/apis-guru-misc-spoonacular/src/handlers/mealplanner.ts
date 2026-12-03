import { Hono } from 'hono'
import {
  getMealplannerGenerateHandler,
  deleteMealplannerUsernameDayDateHandler,
  postMealplannerUsernameItemsHandler,
  deleteMealplannerUsernameItemsIdHandler,
  getMealplannerUsernameShoppingListHandler,
  postMealplannerUsernameShoppingListItemsHandler,
  deleteMealplannerUsernameShoppingListItemsIdHandler,
  postMealplannerUsernameShoppingListStartDateEndDateHandler,
  getMealplannerUsernameTemplatesHandler,
  postMealplannerUsernameTemplatesHandler,
  getMealplannerUsernameTemplatesIdHandler,
  deleteMealplannerUsernameTemplatesIdHandler,
  getMealplannerUsernameWeekStartDateHandler,
} from '../routes'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    getMealplannerGenerateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mealplanner/:username/day/:date',
    deleteMealplannerUsernameDayDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mealplanner/:username/items',
    postMealplannerUsernameItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mealplanner/:username/items/:id',
    deleteMealplannerUsernameItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mealplanner/:username/shopping-list',
    getMealplannerUsernameShoppingListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    postMealplannerUsernameShoppingListItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    deleteMealplannerUsernameShoppingListItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    postMealplannerUsernameShoppingListStartDateEndDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mealplanner/:username/templates',
    getMealplannerUsernameTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mealplanner/:username/templates',
    postMealplannerUsernameTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mealplanner/:username/templates/:id',
    getMealplannerUsernameTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    deleteMealplannerUsernameTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    getMealplannerUsernameWeekStartDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
