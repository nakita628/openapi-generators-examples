import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(API2GroceryListDepartmentResultSchema)),
            },
            'application/xml': { schema: resolver(v.array(API2GroceryListDepartmentResultSchema)) },
            'text/json': { schema: resolver(v.array(API2GroceryListDepartmentResultSchema)) },
            'text/xml': { schema: resolver(v.array(API2GroceryListDepartmentResultSchema)) },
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
    validator('param', v.object({ guid: v.string() })),
    validator('json', API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            department: v.pipe(v.string(), v.description('Gets or sets the department.')),
            guid: v.pipe(v.string(), v.description('Gets or sets the unique identifier.')),
            ischecked: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Gets or sets the ischecked.'),
            ),
            name: v.pipe(v.string(), v.description('Gets or sets the name.')),
            notes: v.pipe(v.string(), v.description('Gets or sets the notes.')),
            quantity: v.pipe(v.string(), v.description('Gets or sets the quantity.')),
            unit: v.pipe(v.string(), v.description('Gets or sets the unit.')),
          }),
        ),
        v.description(''),
      ),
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
    validator('param', v.object({ guid: v.string() })),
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
      v.pipe(
        v.partial(
          v.object({
            markAsPending: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Gets or sets the mark as pending.'),
            ),
            recipeId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Gets or sets the recipe identifier.'),
            ),
            scale: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Gets or sets the scale.'),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            list: v.partial(
              v.object({
                Items: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        BigOvenObject: v.string(),
                        CreationDate: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        Department: v.string(),
                        DisplayQuantity: v.string(),
                        GUID: v.string(),
                        IsChecked: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        ItemID: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        LastModified: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        LocalStatus: v.string(),
                        Name: v.string(),
                        Notes: v.string(),
                        RecipeID: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        ThirdPartyURL: v.string(),
                      }),
                    ),
                  ),
                ),
                LastModified: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                Recipes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        BookmarkURL: v.string(),
                        Category: v.string(),
                        CreationDate: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        Cuisine: v.string(),
                        HasVideos: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        HeroPhotoUrl: v.string(),
                        HideFromPublicSearch: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        ImageURL: v.string(),
                        ImageURL120: v.string(),
                        IsBookmark: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        IsPrivate: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        MaxImageSquare: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        Microcategory: v.string(),
                        Poster: v.partial(
                          v.object({
                            FirstName: v.string(),
                            ImageUrl48: v.string(),
                            IsKitchenHelper: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            IsPremium: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            IsUsingRecurly: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            LastName: v.string(),
                            MemberSince: v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            PhotoUrl: v.string(),
                            PhotoUrl48: v.pipe(v.string(), v.metadata({ readOnly: true })),
                            PremiumExpiryDate: v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            UserID: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                minimum: -2147483648,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            UserName: v.string(),
                            WebUrl: v.pipe(v.string(), v.metadata({ readOnly: true })),
                          }),
                        ),
                        QualityScore: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        RecipeID: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        ReviewCount: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        StarRating: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        StarRatingIMG: v.string(),
                        Subcategory: v.string(),
                        Title: v.string(),
                        TotalTries: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            minimum: -2147483648,
                            maximum: 2147483647,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        WebURL: v.string(),
                        YieldNumber: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                      }),
                    ),
                  ),
                ),
                VersionGuid: v.string(),
              }),
            ),
            since: v.pipe(v.string(), v.description('Gets or sets the since.')),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
