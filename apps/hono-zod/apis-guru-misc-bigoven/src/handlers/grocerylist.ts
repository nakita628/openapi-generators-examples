import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ guid: z.string() })),
    sValidator('json', API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    sValidator(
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
  .delete('/grocerylist/item/:guid', sValidator('param', z.object({ guid: z.string() })), (c) => { throw new Error('Not implemented') })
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
    sValidator('json', API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema),
    sValidator(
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
