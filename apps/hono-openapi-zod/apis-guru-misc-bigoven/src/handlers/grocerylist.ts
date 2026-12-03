import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
  API2GroceryListDepartmentResultSchema,
  BigOvenModelAPI2GroceryListSchema,
  BigOvenModelShoppingListLineSchema,
  SystemObjectSchema,
} from '../components'

export const grocerylistHandler = new Hono()
  .get(
    '/grocerylist',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Get the user's grocery list.  User is determined by Basic Authentication.",
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/grocerylist',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Delete all the items on a grocery list; faster operation than a sync with deleted items.',
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/clearcheckedlines',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_GroceryListRemoveMarkedItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2GroceryListSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Clears the checked lines.',
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/department',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Department',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(API2GroceryListDepartmentResultSchema)),
            },
            'application/xml': { schema: resolver(z.array(API2GroceryListDepartmentResultSchema)) },
            'text/json': { schema: resolver(z.array(API2GroceryListDepartmentResultSchema)) },
            'text/xml': { schema: resolver(z.array(API2GroceryListDepartmentResultSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Departmentalize a list of strings -- used for ad-hoc grocery list item addition',
      tags: ['GroceryList'],
    }),
    validator('json', API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    validator('form', API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/item',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'application/xml': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'text/json': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'text/xml': { schema: resolver(BigOvenModelShoppingListLineSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Add a single line item to the grocery list',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
    ),
    validator(
      'form',
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/grocerylist/item/:guid',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_GroceryListItemGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a grocery item by GUID',
      tags: ['GroceryList'],
    }),
    validator('param', z.object({ guid: z.string() })),
    validator('json', API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    validator(
      'form',
      z
        .object({
          department: z
            .string()
            .meta({ description: 'Gets or sets the department.' })
            .exactOptional(),
          guid: z
            .string()
            .meta({ description: 'Gets or sets the unique identifier.' })
            .exactOptional(),
          ischecked: z
            .stringbool()
            .meta({ description: 'Gets or sets the ischecked.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
          notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
          quantity: z.string().meta({ description: 'Gets or sets the quantity.' }).exactOptional(),
          unit: z.string().meta({ description: 'Gets or sets the unit.' }).exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/grocerylist/item/:guid',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_DeleteItemByGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
      tags: ['GroceryList'],
    }),
    validator('param', z.object({ guid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/line',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'application/xml': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'text/json': { schema: resolver(BigOvenModelShoppingListLineSchema) },
            'text/xml': { schema: resolver(BigOvenModelShoppingListLineSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Add a single line item to the grocery list',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
    ),
    validator(
      'form',
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_AddRecipe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Add a Recipe to the grocery list.  In the request data, pass in recipeId, scale (scale=1.0 says to keep the recipe the same size as originally posted), markAsPending (true/false) to indicate that\r\n            the lines in the recipe should be marked in a "pending" (unconfirmed by user) state.',
      tags: ['GroceryList'],
    }),
    validator('json', API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema),
    validator(
      'form',
      z
        .object({
          markAsPending: z
            .stringbool()
            .meta({ description: 'Gets or sets the mark as pending.' })
            .exactOptional(),
          recipeId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the recipe identifier.' })
            .exactOptional(),
          scale: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Gets or sets the scale.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/sync',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_PostGroceryListSync',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
      tags: ['GroceryList'],
    }),
    validator('json', API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema),
    validator(
      'form',
      z
        .object({
          list: z
            .object({
              Items: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      BigOvenObject: z.string().exactOptional(),
                      CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
                      Department: z.string().exactOptional(),
                      DisplayQuantity: z.string().exactOptional(),
                      GUID: z.string().exactOptional(),
                      IsChecked: z.stringbool().exactOptional(),
                      ItemID: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      LastModified: z.iso.datetime({ offset: true }).exactOptional(),
                      LocalStatus: z.string().exactOptional(),
                      Name: z.string().exactOptional(),
                      Notes: z.string().exactOptional(),
                      RecipeID: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .exactOptional(),
                      ThirdPartyURL: z.string().exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              LastModified: z.iso.datetime({ offset: true }).exactOptional(),
              Recipes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      BookmarkURL: z.string().exactOptional(),
                      Category: z.string().exactOptional(),
                      CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
                      Cuisine: z.string().exactOptional(),
                      HasVideos: z.stringbool().exactOptional(),
                      HeroPhotoUrl: z.string().exactOptional(),
                      HideFromPublicSearch: z.stringbool().exactOptional(),
                      ImageURL: z.string().exactOptional(),
                      ImageURL120: z.string().exactOptional(),
                      IsBookmark: z.stringbool().exactOptional(),
                      IsPrivate: z.stringbool().exactOptional(),
                      MaxImageSquare: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .exactOptional(),
                      Microcategory: z.string().exactOptional(),
                      Poster: z
                        .object({
                          FirstName: z.string().exactOptional(),
                          ImageUrl48: z.string().exactOptional(),
                          IsKitchenHelper: z.stringbool().exactOptional(),
                          IsPremium: z.stringbool().exactOptional(),
                          IsUsingRecurly: z.stringbool().exactOptional(),
                          LastName: z.string().exactOptional(),
                          MemberSince: z.iso.datetime({ offset: true }).exactOptional(),
                          PhotoUrl: z.string().exactOptional(),
                          PhotoUrl48: z.string().meta({ readOnly: true }).exactOptional(),
                          PremiumExpiryDate: z.iso.datetime({ offset: true }).exactOptional(),
                          UserID: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.int32(),
                            )
                            .exactOptional(),
                          UserName: z.string().exactOptional(),
                          WebUrl: z.string().meta({ readOnly: true }).exactOptional(),
                        })
                        .exactOptional(),
                      QualityScore: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      RecipeID: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .exactOptional(),
                      ReviewCount: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .exactOptional(),
                      StarRating: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      StarRatingIMG: z.string().exactOptional(),
                      Subcategory: z.string().exactOptional(),
                      Title: z.string().exactOptional(),
                      TotalTries: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.int32(),
                        )
                        .exactOptional(),
                      WebURL: z.string().exactOptional(),
                      YieldNumber: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              VersionGuid: z.string().exactOptional(),
            })
            .exactOptional(),
          since: z.string().meta({ description: 'Gets or sets the since.' }).exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
