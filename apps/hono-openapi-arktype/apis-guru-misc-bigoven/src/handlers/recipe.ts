import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ControllersWebAPINoteControllerNoteRequestSchema,
  API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  API2ControllersWebAPIReviewControllerReviewRequestSchema,
  API2ControllersWebAPIReviewControllerReviewRequestLegacySchema,
  API2ModelsRecipesFeedbackDTOSchema,
  API2ResultSchema,
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIRecipeNoteSchema,
  BigOvenModelAPIRecipeNoteListSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelAPI2RecipeSchema,
  BigOvenModelAPI2RecipeNoteSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenResultSchema,
  SystemObjectSchema,
} from '../components'

export const recipeHandler = new Hono()
  .put(
    '/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a recipe',
      tags: ['Recipe'],
    }),
    validator('json', BigOvenModelAPIRecipeSchema),
    validator(
      'form',
      type({
        'ActiveMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'AdTags?': 'string',
        'AdminBoost?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'AllCategoriesText?': 'string',
        'BookmarkImageURL?': 'string',
        'BookmarkSiteLogo?': 'string',
        'BookmarkURL?': 'string',
        'Category?': 'string',
        'Collection?': 'string',
        'CollectionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Cuisine?': 'string',
        'Description?': 'string',
        'FavoriteCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'HeroPhotoUrl?': 'string',
        'ImageSquares?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'ImageURL?': 'string',
        'Ingredients?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'DisplayIndex?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'DisplayQuantity?': 'string',
              'HTMLName?': 'string',
              'IngredientID?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'IngredientInfo?': type({
                'Department?': 'string',
                'MasterIngredientID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
                'UsuallyOnHand?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              }),
              'IsHeading?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'IsLinked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'MetricDisplayQuantity?': 'string',
              'MetricQuantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'MetricUnit?': 'string',
              'Name?': 'string',
              'PreparationNotes?': 'string',
              'Quantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Unit?': 'string',
            }),
          ).array(),
        ),
        'IngredientsTextBlock?': 'string',
        'Instructions?': 'string',
        'IsBookmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsRecipeScan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsSponsored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'LastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MaxImageSquare?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'MedalCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'MenuCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Microcategory?': 'string',
        'NotesCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'NutritionInfo?': type({
          'CaloriesFromFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Cholesterol?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'CholesterolPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'DietaryFiber?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'DietaryFiberPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'MonoFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'PolyFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Potassium?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'PotassiumPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Protein?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'ProteinPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SatFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SatFatPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SingularYieldUnit?': 'string',
          'Sodium?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SodiumPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Sugar?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCalories?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCarbs?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCarbsPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalFatPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TransFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        }),
        'Poster?': type({
          'FirstName?': 'string',
          'ImageUrl48?': 'string',
          'IsKitchenHelper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsPremium?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsUsingRecurly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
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
        'PrimaryIngredient?': 'string',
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
        'Subcategory?': 'string',
        'Title?': 'string',
        'TotalMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'VariantOfRecipeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'VerifiedByClass?': 'string',
        'VerifiedDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'WebURL?': 'string',
        'YieldNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'YieldUnit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Add a new recipe',
      tags: ['Recipe'],
    }),
    validator('json', BigOvenModelAPIRecipeSchema),
    validator(
      'form',
      type({
        'ActiveMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'AdTags?': 'string',
        'AdminBoost?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'AllCategoriesText?': 'string',
        'BookmarkImageURL?': 'string',
        'BookmarkSiteLogo?': 'string',
        'BookmarkURL?': 'string',
        'Category?': 'string',
        'Collection?': 'string',
        'CollectionID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Cuisine?': 'string',
        'Description?': 'string',
        'FavoriteCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'HeroPhotoUrl?': 'string',
        'ImageSquares?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'ImageURL?': 'string',
        'Ingredients?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'DisplayIndex?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'DisplayQuantity?': 'string',
              'HTMLName?': 'string',
              'IngredientID?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'IngredientInfo?': type({
                'Department?': 'string',
                'MasterIngredientID?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
                'UsuallyOnHand?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              }),
              'IsHeading?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'IsLinked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'MetricDisplayQuantity?': 'string',
              'MetricQuantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'MetricUnit?': 'string',
              'Name?': 'string',
              'PreparationNotes?': 'string',
              'Quantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Unit?': 'string',
            }),
          ).array(),
        ),
        'IngredientsTextBlock?': 'string',
        'Instructions?': 'string',
        'IsBookmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsRecipeScan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsSponsored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'LastModified?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MaxImageSquare?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'MedalCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'MenuCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Microcategory?': 'string',
        'NotesCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'NutritionInfo?': type({
          'CaloriesFromFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Cholesterol?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'CholesterolPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'DietaryFiber?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'DietaryFiberPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'MonoFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'PolyFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Potassium?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'PotassiumPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Protein?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'ProteinPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SatFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SatFatPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SingularYieldUnit?': 'string',
          'Sodium?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'SodiumPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Sugar?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCalories?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCarbs?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalCarbsPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TotalFatPct?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TransFat?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        }),
        'Poster?': type({
          'FirstName?': 'string',
          'ImageUrl48?': 'string',
          'IsKitchenHelper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsPremium?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsUsingRecurly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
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
        'PrimaryIngredient?': 'string',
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
        'Subcategory?': 'string',
        'Title?': 'string',
        'TotalMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'VariantOfRecipeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'VerifiedByClass?': 'string',
        'VerifiedDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'WebURL?': 'string',
        'YieldNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'YieldUnit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoComplete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
      },
      summary:
        'Given a query, return recipe titles starting with query. Query must be at least 3 chars in length.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete/all',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoCompleteAllRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()),
            },
            'application/xml': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete all recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete/mine',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoCompleteMyRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()),
            },
            'application/xml': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelRecipeInfoTinySchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete my recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/categories',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(BigOvenModelRecipeCategorySchema).array()),
            },
            'application/xml': { schema: resolver(type(BigOvenModelRecipeCategorySchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelRecipeCategorySchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelRecipeCategorySchema).array()) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
      tags: ['Recipe'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/get/active/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetActiveRecipe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenResultSchema) },
            'application/xml': { schema: resolver(BigOvenResultSchema) },
            'text/json': { schema: resolver(BigOvenResultSchema) },
            'text/xml': { schema: resolver(BigOvenResultSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns last active recipe for the user',
      tags: ['Recipe'],
    }),
    validator('query', type({ userName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/get/saved/step',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetStep',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets recipe single step as text',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        userName: 'string',
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        stepId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/get/step/number',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetStepNumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ResultSchema) },
            'application/xml': { schema: resolver(API2ResultSchema) },
            'text/json': { schema: resolver(API2ResultSchema) },
            'text/xml': { schema: resolver(API2ResultSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns stored step number and number of steps in recipe',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        userName: 'string',
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/photos/pending',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetPendingByUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'application/xml': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'text/json': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'text/xml': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the pending by user.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/post/step',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetSteps',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenResultSchema) },
            'application/xml': { schema: resolver(BigOvenResultSchema) },
            'text/json': { schema: resolver(BigOvenResultSchema) },
            'text/xml': { schema: resolver(BigOvenResultSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Stores recipe step number and returns saved step data',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        userName: 'string',
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        stepId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/review/replies/:replyId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PutReply',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReplySchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReplySchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReplySchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReplySchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Update (PUT) a reply to a given review. Authenticated user must be the original one that posted the reply.',
      tags: ['Review'],
    }),
    validator('param', type({ replyId: 'string' })),
    validator('json', API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    validator('form', API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/review/replies/:replyId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_DeleteReply',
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
        'DELETE a reply to a given review. Authenticated user must be the one who originally posted the reply.',
      tags: ['Review'],
    }),
    validator('param', type({ replyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/review/:reviewId',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a given review by string-style ID. This will return a payload with FeaturedReply, ReplyCount.\r\n            Recommended display is to list top-level reviews with one featured reply underneath. \r\n            Currently, the FeaturedReply is the most recent one for that rating.',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a given top-level review.',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestSchema),
    validator(
      'form',
      type({
        'ActiveMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
          ),
        'Comment?': type('string').describe('The notes'),
        'MakeAgain?': type('string').describe('"yes" or "no"'),
        'StarRating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }).describe('Payload for reviews'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/review/:reviewId/replies',
    describeRoute({
      deprecated: false,
      operationId: 'Review_GetReplies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BigOvenModelAPIReplySchema).array()) },
            'application/xml': { schema: resolver(type(BigOvenModelAPIReplySchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelAPIReplySchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelAPIReplySchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a paged list of replies for a given review.',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator(
      'query',
      type({
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/review/:reviewId/replies',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PostReply',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReplySchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReplySchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReplySchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReplySchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'POST a reply to a given review. The date will be set by server. Note that replies no longer have star ratings, only top-level reviews do.',
      tags: ['Review'],
    }),
    validator('param', type({ reviewId: 'string' })),
    validator('json', API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    validator('form', API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/scan',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Scan',
      responses: {
        '401': { description: 'Not authorized' },
        '402': { description: 'Payment required (not enough credits)' },
        '415': { description: 'Bad media type (bad JPG)' },
        '500': {
          description:
            'General error on initiating RecipeScan task; please try again or contact us at support[at]bigoven.com',
        },
      },
      summary:
        'POST an image as a new RecipeScan request\r\n                1)  Fetch the filename -- DONE\r\n                2)  Copy it to the pics/scan folder - ENSURE NO NAMING COLLISIONS -- DONE\r\n                3)  Create 120 thumbnail size  in pics/scan/120 -- DONE\r\n                4)  Insert the CloudTasks record\r\n                5)  Create the HIT\r\n                6)  Update the CloudTasks record with the HIT ID\r\n                7)  Email the requesing user\r\n                8)  Call out to www.bigoven.com to fetch the image and re-create the thumbnail',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      type({
        'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'devicetype?': 'string',
        'lat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'lng?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/steps/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetRecipeWithSteps',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Return full Recipe detail with steps. Returns 403 if the recipe is owned by someone else.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2RecipeSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return full Recipe detail. Returns 403 if the recipe is owned by someone else.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Delete',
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
      summary: 'Delete a Recipe (you must be authenticated as an owner of the recipe)',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:id/zap',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_ZapRecipe',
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
      summary: 'Zaps the recipe.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/feedback',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Feedback',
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
      summary: 'Feedback on a Recipe -- for internal BigOven editors',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', API2ModelsRecipesFeedbackDTOSchema),
    validator('form', API2ModelsRecipesFeedbackDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/image',
    describeRoute({
      deprecated: false,
      operationId: 'Images_UploadRecipeImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'if bad request (e.g., missing parameters)' },
        '401': { description: 'if the user is unknown' },
        '415': { description: 'if unsupported media type (e.g., bad JPG)' },
      },
      summary:
        'POST: /recipe/{recipeId}/image?lat=42&amp;lng=21&amp;caption=this%20is%20my%20caption\r\n             \r\n             Note that caption, lng and lat are all optional, but must go on the request URI as params because this endpoint\r\n             needs a multipart/mime content header and will not parse JSON in the body along with it.\r\n            \r\n             Testing with Postman (validated 11/20/2015):\r\n             1) Remove the Content-Type header; add authentication information\r\n             2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n             change the type of the input from Text to File.  Browse and choose a JPG.',
      tags: ['Images'],
    }),
    validator('param', type({ recipeId: 'string' })),
    validator(
      'query',
      type({
        'caption?': 'string',
        'lat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'lng?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/images',
    describeRoute({
      deprecated: false,
      operationId: 'Images_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'application/xml': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Get all the images for a recipe. DEPRECATED. Please use /recipe/{recipeId}/photos.',
      tags: ['Images'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/note',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2RecipeNoteSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2RecipeNoteSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2RecipeNoteSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2RecipeNoteSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'HTTP POST a new note into the system.',
      tags: ['Note'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', API2ControllersWebAPINoteControllerNoteRequestSchema),
    validator(
      'form',
      type({
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the creation date.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the date.'),
        'DateDT?': type('string').describe('Gets or sets the date dt.'),
        'GUID?': type('string').describe('Gets or sets the unique identifier.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the identifier.'),
        'Notes?': type('string').describe('Gets or sets the notes.'),
        'People?': type('string').describe('Gets or sets the people.'),
        'RecipeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the recipe identifier.'),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the user identifier.'),
        'Variations?': type('string').describe('Gets or sets the variations.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        "Get a given note. Make sure you're passing authentication information in the header for the user who owns the note.",
      tags: ['Note'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        noteId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIRecipeNoteSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'HTTP PUT (update) a Recipe note (RecipeNote).',
      tags: ['Note'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        noteId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', API2ControllersWebAPINoteControllerNoteRequestSchema),
    validator(
      'form',
      type({
        'CreationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the creation date.'),
        'Date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Gets or sets the date.'),
        'DateDT?': type('string').describe('Gets or sets the date dt.'),
        'GUID?': type('string').describe('Gets or sets the unique identifier.'),
        'ID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the identifier.'),
        'Notes?': type('string').describe('Gets or sets the notes.'),
        'People?': type('string').describe('Gets or sets the people.'),
        'RecipeID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the recipe identifier.'),
        'UserID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Gets or sets the user identifier.'),
        'Variations?': type('string').describe('Gets or sets the variations.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Delete',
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
      summary: 'Delete a review\r\n                do a DELETE Http request of /note/{ID}',
      tags: ['Note'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        noteId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/notes',
    describeRoute({
      deprecated: false,
      operationId: 'Note_GetNotes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIRecipeNoteListSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIRecipeNoteListSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIRecipeNoteListSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIRecipeNoteListSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'recipe/100/notes',
      tags: ['Note'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/photos',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetRecipePhotos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'application/xml': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'text/json': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
            'text/xml': {
              schema: resolver(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all the photos for a recipe',
      tags: ['Images'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/related',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get recipes related to the given recipeId',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/review',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get *my* review for the recipe {recipeId}, where "me" is determined by standard authentication headers',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/review',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Post',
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
        'Add a new review. Only one review can be provided per {userId, recipeId} pair. Otherwise your review will be updated.',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestSchema),
    validator(
      'form',
      type({
        'ActiveMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
          ),
        'Comment?': type('string').describe('The notes'),
        'MakeAgain?': type('string').describe('"yes" or "no"'),
        'StarRating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }).describe('Payload for reviews'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a given review - DEPRECATED. See recipe/review/{reviewId} for the current usage.\r\n            Beginning in January 2017, BigOven moded from an integer-based ID system to a GUID-style string-based ID system for reviews and replies.\r\n            We are also supporting more of a "Google Play" style model for Reviews and Replies. That is, there are top-level Reviews and then\r\n            an unlimited list of replies (which do not carry star ratings) underneath existing reviews. Also, a given user can only have one review \r\n            per recipe. Existing legacy endpoints will continue to work, but we strongly recommend you migrate to using the newer endpoints listed\r\n            which do NOT carry the "DEPRECATED" flag.',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        reviewId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PutLegacy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/json': { schema: resolver(BigOvenModelAPIReviewSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPIReviewSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'HTTP PUT (update) a recipe review. DEPRECATED. Please see recipe/review/{reviewId} PUT for the new endpoint.\r\n            We are moving to a string-based primary key system, no longer integers, for reviews and replies.',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        reviewId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestLegacySchema),
    validator(
      'form',
      type({
        'ActiveMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Comment?': 'string',
        'GUID?': 'string',
        'MakeAgain?': 'string',
        'ParentID?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'StarRating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'TotalMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }).describe(
        'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Delete',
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
        'DEPRECATED! - Deletes a review by recipeId and reviewId. Please use recipe/review/{reviewId} instead.',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reviewId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/reviews',
    describeRoute({
      deprecated: false,
      operationId: 'Review_GetReviews',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BigOvenModelAPIReviewSchema).array()) },
            'application/xml': { schema: resolver(type(BigOvenModelAPIReviewSchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelAPIReviewSchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelAPIReviewSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get paged list of reviews for a recipe. Each review will have at most one FeaturedReply, as well as a ReplyCount.',
      tags: ['Review'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/scans',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetScanImages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'application/xml': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'text/json': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
            'text/xml': { schema: resolver(type(BigOvenModelAPIImageSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
      tags: ['Images'],
    }),
    validator(
      'param',
      type({
        recipeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
