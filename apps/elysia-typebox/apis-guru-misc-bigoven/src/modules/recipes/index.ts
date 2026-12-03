import { Elysia } from 'elysia'
import {
  API2ModelsRecipesRecipeResponseSchema,
  API2ModelsRecipesRecipeVideoResponseSchema,
  BigOvenModelAPIIngredientSchema,
  BigOvenModelAPIIngredientInfoSchema,
  BigOvenModelAPINutritionInfoSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelAPIUserInfoSchema,
  BigOvenModelAPIUserInfoTinySchema,
  BigOvenModelAPI2RecipeInfoxSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPI2UserInfoTinyxSchema,
  BigOvenModelInstructionStepSchema,
  BigOvenModelRecipeInfoDateTuple2Schema,
  BigOvenModelRecipeInfoReviewTuple2Schema,
} from '../../components/schemas'
import { RecipesModel } from './model'

export const recipes = new Elysia()
  .model({
    API2ModelsRecipesRecipeResponse: API2ModelsRecipesRecipeResponseSchema,
    API2ModelsRecipesRecipeVideoResponse: API2ModelsRecipesRecipeVideoResponseSchema,
    BigOvenModelAPIIngredient: BigOvenModelAPIIngredientSchema,
    BigOvenModelAPIIngredientInfo: BigOvenModelAPIIngredientInfoSchema,
    BigOvenModelAPINutritionInfo: BigOvenModelAPINutritionInfoSchema,
    BigOvenModelAPIRecipe: BigOvenModelAPIRecipeSchema,
    BigOvenModelAPIReply: BigOvenModelAPIReplySchema,
    BigOvenModelAPIReview: BigOvenModelAPIReviewSchema,
    BigOvenModelAPIUserInfo: BigOvenModelAPIUserInfoSchema,
    BigOvenModelAPIUserInfoTiny: BigOvenModelAPIUserInfoTinySchema,
    BigOvenModelAPI2RecipeInfox: BigOvenModelAPI2RecipeInfoxSchema,
    BigOvenModelAPI2RecipeSearchResult: BigOvenModelAPI2RecipeSearchResultSchema,
    BigOvenModelAPI2UserInfoTinyx: BigOvenModelAPI2UserInfoTinyxSchema,
    BigOvenModelInstructionStep: BigOvenModelInstructionStepSchema,
    BigOvenModelRecipeInfoDateTuple2: BigOvenModelRecipeInfoDateTuple2Schema,
    BigOvenModelRecipeInfoReviewTuple2: BigOvenModelRecipeInfoReviewTuple2Schema,
  })
  .get('/recipes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.Recipe_RecipeSearchQuery,
    response: { 200: 'BigOvenModelAPI2RecipeSearchResult' },
    detail: {
      tags: ['Recipe'],
      summary:
        'Search for recipes. There are many parameters that you can apply. Starting with the most common, use title_kw to search within a title.\r\n            Use any_kw to search across the entire recipe.\r\n            If you\'d like to limit by course, set the parameter "include_primarycat" to one of (appetizers,bread,breakfast,dessert,drinks,maindish,salad,sidedish,soup,marinades,other).\r\n            If you\'d like to exclude a category, set exclude_cat to one or more (comma-separated) list of those categories to exclude.\r\n            If you\'d like to include a category, set include_cat to one or more (comma-separated) of those categories to include.\r\n            To explicitly include an ingredient in your search, set the parameter "include_ing" to a CSV of up to three ingredients, e.g.:include_ing=mustard,chicken,beef%20tips\r\n            To explicitly exclude an ingredient in your search, set the parameter "exclude_ing" to a CSV of up to three ingredients.\r\n            All searches must contain the paging parameters pg and rpp, which are integers, and represent the page number (1-based) and results per page (rpp).\r\n            So, to get the third page of a result set paged with 25 recipes per page, you\'d pass pg=3&amp;rpp=25\r\n            If you\'d like to target searches to just a single target user\'s recipes, set userId=the target userId (number).\r\n            Or, you can set username=theirusername\r\n            vtn;vgn;chs;glf;ntf;dyf;sff;slf;tnf;wmf;rmf;cps\r\n            cuisine\r\n            photos\r\n            filter=added,try,favorites,myrecipes\\r\\n\\r\\n\r\n            folder=FolderNameCaseSensitive\r\n            coll=ID of Collection',
      operationId: 'Recipe_RecipeSearch',
    },
  })
  .get('/recipes/random', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BigOvenModelAPIRecipe' },
    detail: {
      tags: ['Recipe'],
      summary: 'Get a random, home-page-quality Recipe.',
      operationId: 'Recipe_GetRandomRecipe',
    },
  })
  .get('/recipes/raves', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.Recipe_RavesQuery,
    response: { 200: RecipesModel.Recipe_RavesResponse200 },
    detail: {
      tags: ['Recipe'],
      summary: 'Get the recipe/comment tuples for those recipes with 4 or 5 star ratings',
      operationId: 'Recipe_Raves',
    },
  })
  .get('/recipes/recentviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.Recipe_RecentViewsQuery,
    response: { 200: RecipesModel.Recipe_RecentViewsResponse200 },
    detail: {
      tags: ['Recipe'],
      summary: 'Get a list of recipes that the authenticated user has most recently viewed',
      operationId: 'Recipe_RecentViews',
    },
  })
  .get('/recipes/top25random', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.Recipe_RecipeSearchRandomQuery,
    response: { 200: 'BigOvenModelAPI2RecipeSearchResult' },
    detail: {
      tags: ['Recipe'],
      summary:
        'Search for recipes. There are many parameters that you can apply. Starting with the most common, use title_kw to search within a title.\r\n            Use any_kw to search across the entire recipe.\r\n            If you\'d like to limit by course, set the parameter "include_primarycat" to one of (appetizers,bread,breakfast,dessert,drinks,maindish,salad,sidedish,soup,marinades,other).\r\n            If you\'d like to exclude a category, set exclude_cat to one or more (comma-separated) list of those categories to exclude.\r\n            If you\'d like to include a category, set include_cat to one or more (comma-separated) of those categories to include.\r\n            To explicitly include an ingredient in your search, set the parameter "include_ing" to a CSV of up to three ingredients, e.g.:include_ing=mustard,chicken,beef%20tips\r\n            To explicitly exclude an ingredient in your search, set the parameter "exclude_ing" to a CSV of up to three ingredients.\r\n            All searches must contain the paging parameters pg and rpp, which are integers, and represent the page number (1-based) and results per page (rpp).\r\n            So, to get the third page of a result set paged with 25 recipes per page, you\'d pass pg=3&amp;rpp=25\r\n            If you\'d like to target searches to just a single target user\'s recipes, set userId=the target userId (number).\r\n            Or, you can set username=theirusername\r\n            vtn;vgn;chs;glf;ntf;dyf;sff;slf;tnf;wmf;rmf;cps\r\n            cuisine\r\n            photos\r\n            filter=added,try,favorites,myrecipes\\r\\n\\r\\n\r\n            folder=FolderNameCaseSensitive\r\n            coll=ID of Collection',
      operationId: 'Recipe_RecipeSearchRandom',
    },
  })
  .get('/recipes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.Recipe_GetV2Params,
    query: RecipesModel.Recipe_GetV2Query,
    response: { 200: 'API2ModelsRecipesRecipeResponse' },
    detail: {
      tags: ['Recipe'],
      summary: 'Same as GET recipe but also includes the recipe videos (if any)',
      operationId: 'Recipe_GetV2',
    },
  })
