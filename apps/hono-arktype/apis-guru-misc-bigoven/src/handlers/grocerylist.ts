import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
} from '../components'

export const grocerylistHandler = new Hono()
  .get('/grocerylist', (c) => { throw new Error('Not implemented') })
  .delete('/grocerylist', (c) => { throw new Error('Not implemented') })
  .post('/grocerylist/clearcheckedlines', (c) => { throw new Error('Not implemented') })
  .post(
    '/grocerylist/department',
    sValidator('json', API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    sValidator('form', API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/item',
    sValidator(
      'json',
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
    ),
    sValidator(
      'form',
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/grocerylist/item/:guid',
    sValidator('param', type({ guid: 'string' })),
    sValidator('json', API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    sValidator(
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
  .delete('/grocerylist/item/:guid', sValidator('param', type({ guid: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/grocerylist/line',
    sValidator(
      'json',
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
    ),
    sValidator(
      'form',
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/recipe',
    sValidator(
      'json',
      API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
    ),
    sValidator(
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
    sValidator('json', API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema),
    sValidator(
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
