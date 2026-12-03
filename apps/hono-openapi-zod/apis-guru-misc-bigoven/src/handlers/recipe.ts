import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ActiveMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AdTags: z.string().exactOptional(),
        AdminBoost: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AllCategoriesText: z.string().exactOptional(),
        BookmarkImageURL: z.string().exactOptional(),
        BookmarkSiteLogo: z.string().exactOptional(),
        BookmarkURL: z.string().exactOptional(),
        Category: z.string().exactOptional(),
        Collection: z.string().exactOptional(),
        CollectionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
        Cuisine: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        FavoriteCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        HeroPhotoUrl: z.string().exactOptional(),
        ImageSquares: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        ImageURL: z.string().exactOptional(),
        Ingredients: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DisplayIndex: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DisplayQuantity: z.string().exactOptional(),
                HTMLName: z.string().exactOptional(),
                IngredientID: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                IngredientInfo: z
                  .object({
                    Department: z.string().exactOptional(),
                    MasterIngredientID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UsuallyOnHand: z.stringbool().exactOptional(),
                  })
                  .exactOptional(),
                IsHeading: z.stringbool().exactOptional(),
                IsLinked: z.stringbool().exactOptional(),
                MetricDisplayQuantity: z.string().exactOptional(),
                MetricQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                MetricUnit: z.string().exactOptional(),
                Name: z.string().exactOptional(),
                PreparationNotes: z.string().exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Unit: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        IngredientsTextBlock: z.string().exactOptional(),
        Instructions: z.string().exactOptional(),
        IsBookmark: z.stringbool().exactOptional(),
        IsPrivate: z.stringbool().exactOptional(),
        IsRecipeScan: z.stringbool().exactOptional(),
        IsSponsored: z.stringbool().exactOptional(),
        LastModified: z.iso.datetime({ offset: true }).exactOptional(),
        MaxImageSquare: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        MedalCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        MenuCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Microcategory: z.string().exactOptional(),
        NotesCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        NutritionInfo: z
          .object({
            CaloriesFromFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Cholesterol: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            CholesterolPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DietaryFiber: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DietaryFiberPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            MonoFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            PolyFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Potassium: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            PotassiumPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Protein: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            ProteinPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SatFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SatFatPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SingularYieldUnit: z.string().exactOptional(),
            Sodium: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SodiumPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Sugar: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCalories: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCarbs: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCarbsPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalFatPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TransFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
          })
          .exactOptional(),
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
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserName: z.string().exactOptional(),
            WebUrl: z.string().meta({ readOnly: true }).exactOptional(),
          })
          .exactOptional(),
        PrimaryIngredient: z.string().exactOptional(),
        RecipeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ReviewCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        StarRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Subcategory: z.string().exactOptional(),
        Title: z.string().exactOptional(),
        TotalMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        VariantOfRecipeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        VerifiedByClass: z.string().exactOptional(),
        VerifiedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        WebURL: z.string().exactOptional(),
        YieldNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        YieldUnit: z.string().exactOptional(),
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
      z.object({
        ActiveMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AdTags: z.string().exactOptional(),
        AdminBoost: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AllCategoriesText: z.string().exactOptional(),
        BookmarkImageURL: z.string().exactOptional(),
        BookmarkSiteLogo: z.string().exactOptional(),
        BookmarkURL: z.string().exactOptional(),
        Category: z.string().exactOptional(),
        Collection: z.string().exactOptional(),
        CollectionID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
        Cuisine: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        FavoriteCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        HeroPhotoUrl: z.string().exactOptional(),
        ImageSquares: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        ImageURL: z.string().exactOptional(),
        Ingredients: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DisplayIndex: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DisplayQuantity: z.string().exactOptional(),
                HTMLName: z.string().exactOptional(),
                IngredientID: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                IngredientInfo: z
                  .object({
                    Department: z.string().exactOptional(),
                    MasterIngredientID: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UsuallyOnHand: z.stringbool().exactOptional(),
                  })
                  .exactOptional(),
                IsHeading: z.stringbool().exactOptional(),
                IsLinked: z.stringbool().exactOptional(),
                MetricDisplayQuantity: z.string().exactOptional(),
                MetricQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                MetricUnit: z.string().exactOptional(),
                Name: z.string().exactOptional(),
                PreparationNotes: z.string().exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Unit: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        IngredientsTextBlock: z.string().exactOptional(),
        Instructions: z.string().exactOptional(),
        IsBookmark: z.stringbool().exactOptional(),
        IsPrivate: z.stringbool().exactOptional(),
        IsRecipeScan: z.stringbool().exactOptional(),
        IsSponsored: z.stringbool().exactOptional(),
        LastModified: z.iso.datetime({ offset: true }).exactOptional(),
        MaxImageSquare: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        MedalCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        MenuCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Microcategory: z.string().exactOptional(),
        NotesCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        NutritionInfo: z
          .object({
            CaloriesFromFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Cholesterol: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            CholesterolPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DietaryFiber: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DietaryFiberPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            MonoFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            PolyFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Potassium: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            PotassiumPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Protein: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            ProteinPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SatFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SatFatPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SingularYieldUnit: z.string().exactOptional(),
            Sodium: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SodiumPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Sugar: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCalories: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCarbs: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalCarbsPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalFatPct: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TransFat: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
          })
          .exactOptional(),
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
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserName: z.string().exactOptional(),
            WebUrl: z.string().meta({ readOnly: true }).exactOptional(),
          })
          .exactOptional(),
        PrimaryIngredient: z.string().exactOptional(),
        RecipeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ReviewCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        StarRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Subcategory: z.string().exactOptional(),
        Title: z.string().exactOptional(),
        TotalMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        VariantOfRecipeID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        VerifiedByClass: z.string().exactOptional(),
        VerifiedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        WebURL: z.string().exactOptional(),
        YieldNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        YieldUnit: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete all recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      z.object({
        query: z.string(),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'application/json': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelRecipeInfoTinySchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete my recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      z.object({
        query: z.string(),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'application/json': { schema: resolver(z.array(BigOvenModelRecipeCategorySchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelRecipeCategorySchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelRecipeCategorySchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelRecipeCategorySchema)) },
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
    validator('query', z.object({ userName: z.string() })),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets recipe single step as text',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      z.object({
        userName: z.string(),
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stepId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        userName: z.string(),
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        userName: z.string(),
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stepId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    validator('param', z.object({ replyId: z.string() })),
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
    validator('param', z.object({ replyId: z.string() })),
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
    validator('param', z.object({ reviewId: z.string() })),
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
    validator('param', z.object({ reviewId: z.string() })),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestSchema),
    validator(
      'form',
      z
        .object({
          ActiveMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
            })
            .exactOptional(),
          Comment: z.string().meta({ description: 'The notes' }).exactOptional(),
          MakeAgain: z.string().meta({ description: '"yes" or "no"' }).exactOptional(),
          StarRating: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: '1, 2, 3, 4, or 5' })
            .exactOptional(),
          TotalMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Payload for reviews' }),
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
            'application/json': { schema: resolver(z.array(BigOvenModelAPIReplySchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelAPIReplySchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelAPIReplySchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelAPIReplySchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a paged list of replies for a given review.',
      tags: ['Review'],
    }),
    validator('param', z.object({ reviewId: z.string() })),
    validator(
      'query',
      z.object({
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ reviewId: z.string() })),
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
      z.object({
        test: z.stringbool().exactOptional(),
        devicetype: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ prefetch: z.stringbool().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ prefetch: z.stringbool().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    validator('param', z.object({ recipeId: z.string() })),
    validator(
      'query',
      z.object({
        caption: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get all the images for a recipe. DEPRECATED. Please use /recipe/{recipeId}/photos.',
      tags: ['Images'],
    }),
    validator(
      'param',
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', API2ControllersWebAPINoteControllerNoteRequestSchema),
    validator(
      'form',
      z
        .object({
          CreationDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets or sets the creation date.' })
            .exactOptional(),
          Date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets or sets the date.' })
            .exactOptional(),
          DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
          GUID: z
            .string()
            .meta({ description: 'Gets or sets the unique identifier.' })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the identifier.' })
            .exactOptional(),
          Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
          People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
          RecipeID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the recipe identifier.' })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the user identifier.' })
            .exactOptional(),
          Variations: z
            .string()
            .meta({ description: 'Gets or sets the variations.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        noteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        noteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', API2ControllersWebAPINoteControllerNoteRequestSchema),
    validator(
      'form',
      z
        .object({
          CreationDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets or sets the creation date.' })
            .exactOptional(),
          Date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Gets or sets the date.' })
            .exactOptional(),
          DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
          GUID: z
            .string()
            .meta({ description: 'Gets or sets the unique identifier.' })
            .exactOptional(),
          ID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the identifier.' })
            .exactOptional(),
          Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
          People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
          RecipeID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the recipe identifier.' })
            .exactOptional(),
          UserID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: 'Gets or sets the user identifier.' })
            .exactOptional(),
          Variations: z
            .string()
            .meta({ description: 'Gets or sets the variations.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        noteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestSchema),
    validator(
      'form',
      z
        .object({
          ActiveMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
            })
            .exactOptional(),
          Comment: z.string().meta({ description: 'The notes' }).exactOptional(),
          MakeAgain: z.string().meta({ description: '"yes" or "no"' }).exactOptional(),
          StarRating: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: '1, 2, 3, 4, or 5' })
            .exactOptional(),
          TotalMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Payload for reviews' }),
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
      z.object({
        reviewId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        reviewId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', API2ControllersWebAPIReviewControllerReviewRequestLegacySchema),
    validator(
      'form',
      z
        .object({
          ActiveMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          Comment: z.string().exactOptional(),
          GUID: z.string().exactOptional(),
          MakeAgain: z.string().exactOptional(),
          ParentID: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          StarRating: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          TotalMinutes: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
        }),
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reviewId: z.coerce.bigint().pipe(z.int64()),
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
            'application/json': { schema: resolver(z.array(BigOvenModelAPIReviewSchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelAPIReviewSchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelAPIReviewSchema)) },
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'application/xml': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'text/json': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
            'text/xml': { schema: resolver(z.array(BigOvenModelAPIImageSchema)) },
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
      z.object({
        recipeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
