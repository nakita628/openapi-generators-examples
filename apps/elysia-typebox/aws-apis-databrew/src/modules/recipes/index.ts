import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchDeleteRecipeVersionResponseSchema,
  ConditionSchema,
  ConditionExpressionSchema,
  ConditionExpressionListSchema,
  ConditionValueSchema,
  ConflictExceptionSchema,
  CreateRecipeResponseSchema,
  CreatedBySchema,
  DateSchema,
  DeleteRecipeVersionResponseSchema,
  DescribeRecipeResponseSchema,
  ErrorCodeSchema,
  LastModifiedBySchema,
  ListRecipesResponseSchema,
  NextTokenSchema,
  OperationSchema,
  ParameterMapSchema,
  ParameterValueSchema,
  ProjectNameSchema,
  PublishRecipeResponseSchema,
  PublishedBySchema,
  RecipeSchema,
  RecipeActionSchema,
  RecipeDescriptionSchema,
  RecipeErrorListSchema,
  RecipeErrorMessageSchema,
  RecipeListSchema,
  RecipeNameSchema,
  RecipeStepSchema,
  RecipeStepListSchema,
  RecipeVersionSchema,
  RecipeVersionErrorDetailSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TargetColumnSchema,
  UpdateRecipeResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { RecipesModel } from './model'

export const recipes = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchDeleteRecipeVersionResponse: BatchDeleteRecipeVersionResponseSchema,
    Condition: ConditionSchema,
    ConditionExpression: ConditionExpressionSchema,
    ConditionExpressionList: ConditionExpressionListSchema,
    ConditionValue: ConditionValueSchema,
    ConflictException: ConflictExceptionSchema,
    CreateRecipeResponse: CreateRecipeResponseSchema,
    CreatedBy: CreatedBySchema,
    Date: DateSchema,
    DeleteRecipeVersionResponse: DeleteRecipeVersionResponseSchema,
    DescribeRecipeResponse: DescribeRecipeResponseSchema,
    ErrorCode: ErrorCodeSchema,
    LastModifiedBy: LastModifiedBySchema,
    ListRecipesResponse: ListRecipesResponseSchema,
    NextToken: NextTokenSchema,
    Operation: OperationSchema,
    ParameterMap: ParameterMapSchema,
    ParameterValue: ParameterValueSchema,
    ProjectName: ProjectNameSchema,
    PublishRecipeResponse: PublishRecipeResponseSchema,
    PublishedBy: PublishedBySchema,
    Recipe: RecipeSchema,
    RecipeAction: RecipeActionSchema,
    RecipeDescription: RecipeDescriptionSchema,
    RecipeErrorList: RecipeErrorListSchema,
    RecipeErrorMessage: RecipeErrorMessageSchema,
    RecipeList: RecipeListSchema,
    RecipeName: RecipeNameSchema,
    RecipeStep: RecipeStepSchema,
    RecipeStepList: RecipeStepListSchema,
    RecipeVersion: RecipeVersionSchema,
    RecipeVersionErrorDetail: RecipeVersionErrorDetailSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TargetColumn: TargetColumnSchema,
    UpdateRecipeResponse: UpdateRecipeResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/recipes/:name/batchDeleteRecipeVersion', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.BatchDeleteRecipeVersionParams,
    headers: RecipesModel.BatchDeleteRecipeVersionHeaders,
    body: RecipesModel.BatchDeleteRecipeVersionBody,
    response: {
      200: 'BatchDeleteRecipeVersionResponse',
      480: 'ConflictException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes one or more versions of a recipe at a time.</p> <p>The entire request will be rejected if:</p> <ul> <li> <p>The recipe does not exist.</p> </li> <li> <p>There is an invalid version identifier in the list of versions.</p> </li> <li> <p>The version list is empty.</p> </li> <li> <p>The version list size exceeds 50.</p> </li> <li> <p>The version list contains duplicate entries.</p> </li> </ul> <p>The request will complete successfully, but with partial failures, if:</p> <ul> <li> <p>A version does not exist.</p> </li> <li> <p>A version is being used by a job.</p> </li> <li> <p>You specify <code>LATEST_WORKING</code>, but it's being used by a project.</p> </li> <li> <p>The version fails to be deleted.</p> </li> </ul> <p>The <code>LATEST_WORKING</code> version will only be deleted if the recipe has no other versions. If you try to delete <code>LATEST_WORKING</code> while other versions exist (or if they can't be deleted), then <code>LATEST_WORKING</code> will be listed as partial failure in the response.</p>",
      operationId: 'BatchDeleteRecipeVersion',
    },
  })
  .get('/recipes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RecipesModel.ListRecipesQuery,
    headers: RecipesModel.ListRecipesHeaders,
    response: { 200: 'ListRecipesResponse', 480: 'ValidationException' },
    detail: {
      tags: [],
      description: 'Lists all of the DataBrew recipes that are defined.',
      operationId: 'ListRecipes',
    },
  })
  .post('/recipes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecipesModel.CreateRecipeHeaders,
    body: RecipesModel.CreateRecipeBody,
    response: {
      200: 'CreateRecipeResponse',
      480: 'ConflictException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Creates a new DataBrew recipe.',
      operationId: 'CreateRecipe',
    },
  })
  .delete('/recipes/:name/recipeVersion/:recipeVersion', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.DeleteRecipeVersionParams,
    headers: RecipesModel.DeleteRecipeVersionHeaders,
    response: {
      200: 'DeleteRecipeVersionResponse',
      480: 'ConflictException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a single version of a DataBrew recipe.',
      operationId: 'DeleteRecipeVersion',
    },
  })
  .get('/recipes/:name', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.DescribeRecipeParams,
    query: RecipesModel.DescribeRecipeQuery,
    headers: RecipesModel.DescribeRecipeHeaders,
    response: {
      200: 'DescribeRecipeResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns the definition of a specific DataBrew recipe corresponding to a particular version.',
      operationId: 'DescribeRecipe',
    },
  })
  .put('/recipes/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.UpdateRecipeParams,
    headers: RecipesModel.UpdateRecipeHeaders,
    body: RecipesModel.UpdateRecipeBody,
    response: {
      200: 'UpdateRecipeResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Modifies the definition of the <code>LATEST_WORKING</code> version of a DataBrew recipe.',
      operationId: 'UpdateRecipe',
    },
  })
  .post('/recipes/:name/publishRecipe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RecipesModel.PublishRecipeParams,
    headers: RecipesModel.PublishRecipeHeaders,
    body: RecipesModel.PublishRecipeBody,
    response: {
      200: 'PublishRecipeResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description: 'Publishes a new version of a DataBrew recipe.',
      operationId: 'PublishRecipe',
    },
  })
