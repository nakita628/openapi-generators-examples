import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(API2GroceryListDepartmentResultSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(API2GroceryListDepartmentResultSchema).array()),
            },
            'text/json': { schema: resolver(type(API2GroceryListDepartmentResultSchema).array()) },
            'text/xml': { schema: resolver(type(API2GroceryListDepartmentResultSchema).array()) },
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
    validator('param', type({ guid: 'string' })),
    validator('json', API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    validator(
      'form',
      type({
        'department?': type('string').describe('Gets or sets the department.'),
        'guid?': type('string').describe('Gets or sets the unique identifier.'),
        'ischecked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Gets or sets the ischecked.'),
        'name?': type('string').describe('Gets or sets the name.'),
        'notes?': type('string').describe('Gets or sets the notes.'),
        'quantity?': type('string').describe('Gets or sets the quantity.'),
        'unit?': type('string').describe('Gets or sets the unit.'),
      }).describe(''),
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
    validator('param', type({ guid: 'string' })),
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
      type({
        'markAsPending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Gets or sets the mark as pending.'),
        'recipeId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the recipe identifier.'),
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Gets or sets the scale.'),
      }).describe(''),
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
      type({
        'list?': type({
          'Items?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'BigOvenObject?': 'string',
                'CreationDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'Department?': 'string',
                'DisplayQuantity?': 'string',
                'GUID?': 'string',
                'IsChecked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'ItemID?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'LastModified?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'LocalStatus?': 'string',
                'Name?': 'string',
                'Notes?': 'string',
                'RecipeID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'ThirdPartyURL?': 'string',
              }),
            ).array(),
          ),
          'LastModified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Recipes?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'BookmarkURL?': 'string',
                'Category?': 'string',
                'CreationDate?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'Cuisine?': 'string',
                'HasVideos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'HeroPhotoUrl?': 'string',
                'HideFromPublicSearch?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'ImageURL?': 'string',
                'ImageURL120?': 'string',
                'IsBookmark?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'IsPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'MaxImageSquare?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Microcategory?': 'string',
                'Poster?': type({
                  'FirstName?': 'string',
                  'ImageUrl48?': 'string',
                  'IsKitchenHelper?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'IsPremium?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'IsUsingRecurly?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'LastName?': 'string',
                  'MemberSince?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'PhotoUrl?': 'string',
                  'PhotoUrl48?': 'string',
                  'PremiumExpiryDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'UserID?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  'UserName?': 'string',
                  'WebUrl?': 'string',
                }),
                'QualityScore?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'RecipeID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'ReviewCount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'StarRating?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'StarRatingIMG?': 'string',
                'Subcategory?': 'string',
                'Title?': 'string',
                'TotalTries?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'WebURL?': 'string',
                'YieldNumber?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              }),
            ).array(),
          ),
          'VersionGuid?': 'string',
        }),
        'since?': type('string').describe('Gets or sets the since.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
