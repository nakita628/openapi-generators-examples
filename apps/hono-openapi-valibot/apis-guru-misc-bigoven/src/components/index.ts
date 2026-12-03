import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ items: v.pipe(v.string(), v.description('Gets or sets the items.')) })),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.GroceryListController.DepartmentModel' }),
)

export type API2ControllersWebAPIGroceryListControllerDepartmentModel = v.InferOutput<
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ text: v.pipe(v.string(), v.description('Gets or sets the text.')) })),
    v.description(''),
  ),
  v.metadata({
    ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListAddLineRequest',
  }),
)

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest = v.InferOutput<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        markAsPending: v.pipe(v.boolean(), v.description('Gets or sets the mark as pending.')),
        recipeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the recipe identifier.'),
        ),
        scale: v.pipe(v.number(), v.description('Gets or sets the scale.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListRecipeRequest' }),
)

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest = v.InferOutput<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema
>

export const BigOvenModelAPIGroceryItemSchema = v.pipe(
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
      IsChecked: v.boolean(),
      ItemID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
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
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ThirdPartyURL: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Grocery.Item' }),
)

export type BigOvenModelAPIGroceryItem = v.InferOutput<typeof BigOvenModelAPIGroceryItemSchema>

export const BigOvenModelAPIUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.string(),
      ImageUrl48: v.string(),
      IsKitchenHelper: v.boolean(),
      IsPremium: v.boolean(),
      IsUsingRecurly: v.boolean(),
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
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserName: v.string(),
      WebUrl: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.UserInfo' }),
)

export type BigOvenModelAPIUserInfo = v.InferOutput<typeof BigOvenModelAPIUserInfoSchema>

export const BigOvenModelAPIRecipeInfoSchema = v.pipe(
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
      HasVideos: v.boolean(),
      HeroPhotoUrl: v.string(),
      HideFromPublicSearch: v.boolean(),
      ImageURL: v.string(),
      ImageURL120: v.string(),
      IsBookmark: v.boolean(),
      IsPrivate: v.boolean(),
      MaxImageSquare: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Microcategory: v.string(),
      Poster: BigOvenModelAPIUserInfoSchema,
      QualityScore: v.number(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReviewCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      StarRating: v.number(),
      StarRatingIMG: v.string(),
      Subcategory: v.string(),
      Title: v.string(),
      TotalTries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      WebURL: v.string(),
      YieldNumber: v.number(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.RecipeInfo' }),
)

export type BigOvenModelAPIRecipeInfo = v.InferOutput<typeof BigOvenModelAPIRecipeInfoSchema>

export const BigOvenModelAPIGroceryGroceryListSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.array(BigOvenModelAPIGroceryItemSchema),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Recipes: v.array(BigOvenModelAPIRecipeInfoSchema),
      VersionGuid: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Grocery.GroceryList' }),
)

export type BigOvenModelAPIGroceryGroceryList = v.InferOutput<
  typeof BigOvenModelAPIGroceryGroceryListSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        list: BigOvenModelAPIGroceryGroceryListSchema,
        since: v.pipe(v.string(), v.description('Gets or sets the since.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListSyncRequest' }),
)

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest = v.InferOutput<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          department: v.pipe(v.string(), v.description('Gets or sets the department.')),
          name: v.pipe(v.string(), v.description('Gets or sets the name.')),
          notes: v.pipe(v.string(), v.description('Gets or sets the notes.')),
          quantity: v.pipe(v.string(), v.description('Gets or sets the quantity.')),
          unit: v.pipe(v.string(), v.description('Gets or sets the unit.')),
        }),
      ),
      v.description(''),
    ),
    v.metadata({
      ref: 'API2.Controllers.WebAPI.GroceryListController.PostToGroceryListRecipeRequest',
    }),
  )

export type API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest =
  v.InferOutput<
    typeof API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema
  >

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        department: v.pipe(v.string(), v.description('Gets or sets the department.')),
        guid: v.pipe(v.string(), v.description('Gets or sets the unique identifier.')),
        ischecked: v.pipe(v.boolean(), v.description('Gets or sets the ischecked.')),
        name: v.pipe(v.string(), v.description('Gets or sets the name.')),
        notes: v.pipe(v.string(), v.description('Gets or sets the notes.')),
        quantity: v.pipe(v.string(), v.description('Gets or sets the quantity.')),
        unit: v.pipe(v.string(), v.description('Gets or sets the unit.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.GroceryListController.UpdateItemByGuidRequest' }),
)

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest = v.InferOutput<
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema
>

export const BigOvenModelAPI2UserInfoTinyxSchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.string(),
      LastName: v.string(),
      PhotoUrl: v.string(),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserName: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.UserInfoTinyx' }),
)

export type BigOvenModelAPI2UserInfoTinyx = v.InferOutput<
  typeof BigOvenModelAPI2UserInfoTinyxSchema
>

export const BigOvenModelAPI2PhotoSchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.string(),
      CreationDate: v.string(),
      ImageID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      IsPrimary: v.boolean(),
      MaxImageSquare: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PhotoUrl: v.string(),
      Poster: BigOvenModelAPI2UserInfoTinyxSchema,
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.Photo' }),
)

export type BigOvenModelAPI2Photo = v.InferOutput<typeof BigOvenModelAPI2PhotoSchema>

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the result count.'),
        ),
        Results: v.pipe(
          v.array(BigOvenModelAPI2PhotoSchema),
          v.description('Gets or sets the results.'),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.ImagesController.RecipePhotosResponse' }),
)

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse = v.InferOutput<
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema
>

export const API2ControllersWebAPIMeControllerOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.pipe(v.string(), v.description('Gets or sets the description.')),
        Key: v.pipe(v.string(), v.description('Gets or sets the key.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.MeController.Option' }),
)

export type API2ControllersWebAPIMeControllerOption = v.InferOutput<
  typeof API2ControllersWebAPIMeControllerOptionSchema
>

export const API2ControllersWebAPIMeControllerEatingStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Options: v.pipe(
          v.array(API2ControllersWebAPIMeControllerOptionSchema),
          v.description('Gets or sets the options.'),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.MeController.EatingStyle' }),
)

export type API2ControllersWebAPIMeControllerEatingStyle = v.InferOutput<
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema
>

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ EatingStyle: API2ControllersWebAPIMeControllerEatingStyleSchema })),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.MeController.PreferenceOptions' }),
)

export type API2ControllersWebAPIMeControllerPreferenceOptions = v.InferOutput<
  typeof API2ControllersWebAPIMeControllerPreferenceOptionsSchema
>

export const API2ControllersWebAPINoteControllerNoteRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the creation date.'),
        ),
        Date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date.'),
        ),
        DateDT: v.pipe(v.string(), v.description('Gets or sets the date dt.')),
        GUID: v.pipe(v.string(), v.description('Gets or sets the unique identifier.')),
        ID: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the identifier.'),
        ),
        Notes: v.pipe(v.string(), v.description('Gets or sets the notes.')),
        People: v.pipe(v.string(), v.description('Gets or sets the people.')),
        RecipeID: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the recipe identifier.'),
        ),
        UserID: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the user identifier.'),
        ),
        Variations: v.pipe(v.string(), v.description('Gets or sets the variations.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.NoteController.NoteRequest' }),
)

export type API2ControllersWebAPINoteControllerNoteRequest = v.InferOutput<
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema
>

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Comment: v.pipe(
          v.string(),
          v.description(
            'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
          ),
        ),
      }),
    ),
    v.description('Reply request parameters'),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.ReviewController.PostReplyReq' }),
)

export type API2ControllersWebAPIReviewControllerPostReplyReq = v.InferOutput<
  typeof API2ControllersWebAPIReviewControllerPostReplyReqSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
          ),
        ),
        Comment: v.pipe(v.string(), v.description('The notes')),
        MakeAgain: v.pipe(v.string(), v.description('"yes" or "no"')),
        StarRating: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('1, 2, 3, 4, or 5'),
        ),
        TotalMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How long, start to finish, in minutes (integer) did it take? Optional.'),
        ),
      }),
    ),
    v.description('Payload for reviews'),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequest' }),
)

export type API2ControllersWebAPIReviewControllerReviewRequest = v.InferOutput<
  typeof API2ControllersWebAPIReviewControllerReviewRequestSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveMinutes: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        Comment: v.string(),
        GUID: v.string(),
        MakeAgain: v.string(),
        ParentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        StarRating: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        TotalMinutes: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    v.description(
      'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
    ),
  ),
  v.metadata({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequestLegacy' }),
)

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy = v.InferOutput<
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema
>

export const API2GroceryListDepartmentResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dept: v.pipe(v.string(), v.description('Gets or sets the dept.')),
        item: v.pipe(v.string(), v.description('Gets or sets the item.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.GroceryListDepartmentResult' }),
)

export type API2GroceryListDepartmentResult = v.InferOutput<
  typeof API2GroceryListDepartmentResultSchema
>

export const API2ModelsAccountingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreditBalance: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
        ),
        MemberSince: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(''),
        ),
        PremiumExpiryDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(''),
        ),
        UserLevel: v.pipe(v.string(), v.description('')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Models.Accounting' }),
)

export type API2ModelsAccounting = v.InferOutput<typeof API2ModelsAccountingSchema>

export const API2ModelsLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        City: v.pipe(v.string(), v.description('')),
        Country: v.pipe(v.string(), v.description('')),
        DMA: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Models.Location' }),
)

export type API2ModelsLocation = v.InferOutput<typeof API2ModelsLocationSchema>

export const API2ModelsPersonalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Email: v.pipe(v.string(), v.description('')),
        Location: API2ModelsLocationSchema,
      }),
    ),
    v.description('Personal level info -- email, location, etc.'),
  ),
  v.metadata({ ref: 'API2.Models.Personal' }),
)

export type API2ModelsPersonal = v.InferOutput<typeof API2ModelsPersonalSchema>

export const API2ModelsPreferenceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ EatingStyle: v.pipe(v.string(), v.description('')) })),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Models.Preference' }),
)

export type API2ModelsPreference = v.InferOutput<typeof API2ModelsPreferenceSchema>

export const API2ModelsCountsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddedCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        FollowersCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        FollowingCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        PrivateRecipeCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        PublicRecipeCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        TotalRecipes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Models.Counts' }),
)

export type API2ModelsCounts = v.InferOutput<typeof API2ModelsCountsSchema>

export const API2ModelsProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AboutMe: v.pipe(v.string(), v.description('')),
        BackgroundUrl: v.pipe(v.string(), v.description('')),
        Counts: API2ModelsCountsSchema,
        FirstName: v.pipe(v.string(), v.description('')),
        FullName: v.pipe(v.string(), v.description('')),
        HomeUrl: v.pipe(v.string(), v.description('')),
        LastName: v.pipe(v.string(), v.description('')),
        PhotoUrl: v.pipe(v.string(), v.description('')),
        UserID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
        ),
        UserName: v.pipe(v.string(), v.description('')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'API2.Models.Profile' }),
)

export type API2ModelsProfile = v.InferOutput<typeof API2ModelsProfileSchema>

export const API2ModelsBigOvenUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Accounting: API2ModelsAccountingSchema,
        BOAuthToken: v.pipe(v.string(), v.description('The user-specific authentication token')),
        LastChangeLogID: v.pipe(v.string(), v.description('Last change log')),
        Personal: API2ModelsPersonalSchema,
        Preferences: API2ModelsPreferenceSchema,
        Profile: API2ModelsProfileSchema,
      }),
    ),
    v.description('An API2 wrapper object for a user'),
  ),
  v.metadata({ ref: 'API2.Models.BigOvenUser' }),
)

export type API2ModelsBigOvenUser = v.InferOutput<typeof API2ModelsBigOvenUserSchema>

export const API2ModelsRecipesFeedbackDTOSchema = v.pipe(
  v.partial(v.object({ feedback: v.string() })),
  v.metadata({ ref: 'API2.Models.Recipes.FeedbackDTO' }),
)

export type API2ModelsRecipesFeedbackDTO = v.InferOutput<typeof API2ModelsRecipesFeedbackDTOSchema>

export const BigOvenModelAPIIngredientInfoSchema = v.pipe(
  v.partial(
    v.object({
      Department: v.string(),
      MasterIngredientID: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Name: v.string(),
      UsuallyOnHand: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.IngredientInfo' }),
)

export type BigOvenModelAPIIngredientInfo = v.InferOutput<
  typeof BigOvenModelAPIIngredientInfoSchema
>

export const BigOvenModelAPIIngredientSchema = v.pipe(
  v.partial(
    v.object({
      DisplayIndex: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DisplayQuantity: v.string(),
      HTMLName: v.string(),
      IngredientID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      IngredientInfo: BigOvenModelAPIIngredientInfoSchema,
      IsHeading: v.boolean(),
      IsLinked: v.boolean(),
      MetricDisplayQuantity: v.string(),
      MetricQuantity: v.number(),
      MetricUnit: v.string(),
      Name: v.string(),
      PreparationNotes: v.string(),
      Quantity: v.number(),
      Unit: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Ingredient' }),
)

export type BigOvenModelAPIIngredient = v.InferOutput<typeof BigOvenModelAPIIngredientSchema>

export const BigOvenModelAPINutritionInfoSchema = v.pipe(
  v.partial(
    v.object({
      CaloriesFromFat: v.number(),
      Cholesterol: v.number(),
      CholesterolPct: v.number(),
      DietaryFiber: v.number(),
      DietaryFiberPct: v.number(),
      MonoFat: v.number(),
      PolyFat: v.number(),
      Potassium: v.number(),
      PotassiumPct: v.number(),
      Protein: v.number(),
      ProteinPct: v.number(),
      SatFat: v.number(),
      SatFatPct: v.number(),
      SingularYieldUnit: v.string(),
      Sodium: v.number(),
      SodiumPct: v.number(),
      Sugar: v.number(),
      TotalCalories: v.number(),
      TotalCarbs: v.number(),
      TotalCarbsPct: v.number(),
      TotalFat: v.number(),
      TotalFatPct: v.number(),
      TransFat: v.number(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.NutritionInfo' }),
)

export type BigOvenModelAPINutritionInfo = v.InferOutput<typeof BigOvenModelAPINutritionInfoSchema>

export const BigOvenModelInstructionStepSchema = v.pipe(
  v.partial(
    v.object({
      EndGantt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      StartGantt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Text: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.InstructionStep' }),
)

export type BigOvenModelInstructionStep = v.InferOutput<typeof BigOvenModelInstructionStepSchema>

export const API2ModelsRecipesRecipeVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InsertedOn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date the video was added.'),
        ),
        IsPrimaryVideo: v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether the video is the primary video of the recipe.',
          ),
        ),
        MediaId: v.pipe(v.string(), v.description('Gets or sets the JWPlayer media id.')),
        VidId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the video id.'),
        ),
      }),
    ),
    v.description('DTO used to return the details of a recipe video'),
  ),
  v.metadata({ ref: 'API2.Models.Recipes.RecipeVideoResponse' }),
)

export type API2ModelsRecipesRecipeVideoResponse = v.InferOutput<
  typeof API2ModelsRecipesRecipeVideoResponseSchema
>

export const API2ModelsRecipesRecipeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveMinutes: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        AdTags: v.string(),
        AdminBoost: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        AllCategoriesText: v.string(),
        BookmarkImageURL: v.string(),
        BookmarkSiteLogo: v.string(),
        BookmarkURL: v.string(),
        Category: v.string(),
        Collection: v.string(),
        CollectionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        CreationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Cuisine: v.string(),
        Description: v.string(),
        FavoriteCount: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ImageSquares: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ImageURL: v.string(),
        Ingredients: v.array(BigOvenModelAPIIngredientSchema),
        IngredientsTextBlock: v.string(),
        Instructions: v.string(),
        IsBookmark: v.boolean(),
        IsPrivate: v.boolean(),
        IsRecipeScan: v.boolean(),
        IsSponsored: v.boolean(),
        LastModified: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        MaxImageSquare: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        MedalCount: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        MenuCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        Microcategory: v.string(),
        NotesCount: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        NutritionInfo: BigOvenModelAPINutritionInfoSchema,
        PhotoUrl: v.string(),
        Poster: BigOvenModelAPIUserInfoSchema,
        PrimaryIngredient: v.string(),
        RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ReviewCount: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        StarRating: v.number(),
        Steps: v.array(BigOvenModelInstructionStepSchema),
        Subcategory: v.string(),
        Title: v.string(),
        TotalMinutes: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        VariantOfRecipeID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        VerifiedByClass: v.string(),
        VerifiedDateTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Videos: v.pipe(
          v.array(API2ModelsRecipesRecipeVideoResponseSchema),
          v.description(
            'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
          ),
        ),
        WebURL: v.string(),
        YieldNumber: v.number(),
        YieldUnit: v.string(),
      }),
    ),
    v.description('DTO used to return a recipe with videos'),
  ),
  v.metadata({ ref: 'API2.Models.Recipes.RecipeResponse' }),
)

export type API2ModelsRecipesRecipeResponse = v.InferOutput<
  typeof API2ModelsRecipesRecipeResponseSchema
>

export const SystemObjectSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'System.Object' }),
)

export type SystemObject = v.InferOutput<typeof SystemObjectSchema>

export const API2ResultSchema = v.pipe(
  v.partial(
    v.object({
      Data: SystemObjectSchema,
      Message: v.string(),
      StatusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'API2.Result' }),
)

export type API2Result = v.InferOutput<typeof API2ResultSchema>

export const BigOvenModelAPIImageSchema = v.pipe(
  v.partial(
    v.object({
      Caption: v.string(),
      CreationDate: v.string(),
      ImageID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ImageSquares: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ImageURL: v.string(),
      ImageURL120: v.string(),
      ImageURL128: v.string(),
      ImageURL200: v.string(),
      ImageURL256: v.string(),
      ImageURL48: v.string(),
      ImageURL64: v.string(),
      IsPrimary: v.boolean(),
      MaxImageSquare: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Poster: BigOvenModelAPIUserInfoSchema,
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Image' }),
)

export type BigOvenModelAPIImage = v.InferOutput<typeof BigOvenModelAPIImageSchema>

export const BigOvenModelAPIRecipeSchema = v.pipe(
  v.partial(
    v.object({
      ActiveMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AdTags: v.string(),
      AdminBoost: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      AllCategoriesText: v.string(),
      BookmarkImageURL: v.string(),
      BookmarkSiteLogo: v.string(),
      BookmarkURL: v.string(),
      Category: v.string(),
      Collection: v.string(),
      CollectionID: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Cuisine: v.string(),
      Description: v.string(),
      FavoriteCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      HeroPhotoUrl: v.string(),
      ImageSquares: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ImageURL: v.string(),
      Ingredients: v.array(BigOvenModelAPIIngredientSchema),
      IngredientsTextBlock: v.string(),
      Instructions: v.string(),
      IsBookmark: v.boolean(),
      IsPrivate: v.boolean(),
      IsRecipeScan: v.boolean(),
      IsSponsored: v.boolean(),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      MaxImageSquare: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      MedalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MenuCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Microcategory: v.string(),
      NotesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      NutritionInfo: BigOvenModelAPINutritionInfoSchema,
      Poster: BigOvenModelAPIUserInfoSchema,
      PrimaryIngredient: v.string(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReviewCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      StarRating: v.number(),
      Subcategory: v.string(),
      Title: v.string(),
      TotalMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      VariantOfRecipeID: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      VerifiedByClass: v.string(),
      VerifiedDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      WebURL: v.string(),
      YieldNumber: v.number(),
      YieldUnit: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Recipe' }),
)

export type BigOvenModelAPIRecipe = v.InferOutput<typeof BigOvenModelAPIRecipeSchema>

export const BigOvenModelAPIRecipeNoteSchema = v.pipe(
  v.partial(
    v.object({
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Date: v.string(),
      DateDT: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      GUID: v.string(),
      ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Notes: v.string(),
      People: v.string(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Variations: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.RecipeNote' }),
)

export type BigOvenModelAPIRecipeNote = v.InferOutput<typeof BigOvenModelAPIRecipeNoteSchema>

export const BigOvenModelAPIRecipeNoteListSchema = v.pipe(
  v.partial(
    v.object({
      ResultCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Results: v.array(BigOvenModelAPIRecipeNoteSchema),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.RecipeNoteList' }),
)

export type BigOvenModelAPIRecipeNoteList = v.InferOutput<
  typeof BigOvenModelAPIRecipeNoteListSchema
>

export const BigOvenModelAPIUserInfoTinySchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.string(),
      LastName: v.string(),
      PhotoUrl: v.string(),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserName: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.UserInfoTiny' }),
)

export type BigOvenModelAPIUserInfoTiny = v.InferOutput<typeof BigOvenModelAPIUserInfoTinySchema>

export const BigOvenModelAPIReplySchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.string(),
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ID: v.string(),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Poster: BigOvenModelAPIUserInfoTinySchema,
      ReviewID: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Reply' }),
)

export type BigOvenModelAPIReply = v.InferOutput<typeof BigOvenModelAPIReplySchema>

type BigOvenModelAPIReviewType = {
  ActiveMinutes?: number | undefined
  Comment?: string | undefined
  CreationDate?: string | undefined
  FeaturedReply?: v.InferOutput<typeof BigOvenModelAPIReplySchema> | undefined
  GUID?: string | undefined
  ID?: string | undefined
  LastModified?: string | undefined
  ParentID?: number | undefined
  Poster?: v.InferOutput<typeof BigOvenModelAPIUserInfoSchema> | undefined
  Replies?: BigOvenModelAPIReviewType[] | undefined
  ReplyCount?: number | undefined
  ReviewID?: number | undefined
  StarRating?: number | undefined
  TotalMinutes?: number | undefined
}

export const BigOvenModelAPIReviewSchema: v.GenericSchema<BigOvenModelAPIReviewType> = v.pipe(
  v.partial(
    v.object({
      ActiveMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Comment: v.string(),
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      FeaturedReply: BigOvenModelAPIReplySchema,
      GUID: v.string(),
      ID: v.string(),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ParentID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Poster: BigOvenModelAPIUserInfoSchema,
      Replies: v.array(v.lazy(() => BigOvenModelAPIReviewSchema)),
      ReplyCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReviewID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      StarRating: v.number(),
      TotalMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API.Review' }),
)

export type BigOvenModelAPIReview = v.InferOutput<typeof BigOvenModelAPIReviewSchema>

export const BigOvenModelAPI2RecipeInfoxSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.string(),
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Cuisine: v.string(),
      HasVideos: v.boolean(),
      IsBookmark: v.boolean(),
      IsPrivate: v.boolean(),
      IsRecipeScan: v.boolean(),
      Microcategory: v.string(),
      PhotoUrl: v.string(),
      Poster: BigOvenModelAPI2UserInfoTinyxSchema,
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReviewCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Servings: v.number(),
      StarRating: v.number(),
      Subcategory: v.string(),
      Title: v.string(),
      TotalTries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      WebURL: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.RecipeInfox' }),
)

export type BigOvenModelAPI2RecipeInfox = v.InferOutput<typeof BigOvenModelAPI2RecipeInfoxSchema>

export const BigOvenModelAPI2CollectionInfoSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.string(),
      ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      IsFiltered: v.boolean(),
      IsSponsored: v.boolean(),
      MobileUrl: v.string(),
      PRO: v.boolean(),
      PhotoUrl: v.string(),
      Results: v.array(BigOvenModelAPI2RecipeInfoxSchema),
      Title: v.string(),
      Token: v.string(),
      WebUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.CollectionInfo' }),
)

export type BigOvenModelAPI2CollectionInfo = v.InferOutput<
  typeof BigOvenModelAPI2CollectionInfoSchema
>

export const BigOvenModelAPI2GroceryListSchema = v.pipe(
  v.partial(
    v.object({
      Items: v.array(BigOvenModelAPIGroceryItemSchema),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Recipes: v.array(BigOvenModelAPI2RecipeInfoxSchema),
      VersionGuid: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.GroceryList' }),
)

export type BigOvenModelAPI2GroceryList = v.InferOutput<typeof BigOvenModelAPI2GroceryListSchema>

export const BigOvenModelAPI2RecipeSchema = v.pipe(
  v.partial(
    v.object({
      ActiveMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AdTags: v.string(),
      AdminBoost: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      AllCategoriesText: v.string(),
      BookmarkImageURL: v.string(),
      BookmarkSiteLogo: v.string(),
      BookmarkURL: v.string(),
      Category: v.string(),
      Collection: v.string(),
      CollectionID: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Cuisine: v.string(),
      Description: v.string(),
      FavoriteCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ImageSquares: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ImageURL: v.string(),
      Ingredients: v.array(BigOvenModelAPIIngredientSchema),
      IngredientsTextBlock: v.string(),
      Instructions: v.string(),
      IsBookmark: v.boolean(),
      IsPrivate: v.boolean(),
      IsRecipeScan: v.boolean(),
      IsSponsored: v.boolean(),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      MaxImageSquare: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      MedalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MenuCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Microcategory: v.string(),
      NotesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      NutritionInfo: BigOvenModelAPINutritionInfoSchema,
      PhotoUrl: v.string(),
      Poster: BigOvenModelAPIUserInfoSchema,
      PrimaryIngredient: v.string(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ReviewCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      StarRating: v.number(),
      Steps: v.array(BigOvenModelInstructionStepSchema),
      Subcategory: v.string(),
      Title: v.string(),
      TotalMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      VariantOfRecipeID: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      VerifiedByClass: v.string(),
      VerifiedDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      WebURL: v.string(),
      YieldNumber: v.number(),
      YieldUnit: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.Recipe' }),
)

export type BigOvenModelAPI2Recipe = v.InferOutput<typeof BigOvenModelAPI2RecipeSchema>

export const BigOvenModelAPI2RecipeNoteSchema = v.pipe(
  v.partial(
    v.object({
      CreationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Date: v.string(),
      DateDT: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      GUID: v.string(),
      ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Notes: v.string(),
      People: v.string(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Variations: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.RecipeNote' }),
)

export type BigOvenModelAPI2RecipeNote = v.InferOutput<typeof BigOvenModelAPI2RecipeNoteSchema>

export const BigOvenModelAPI2RecipeSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      ResultCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Results: v.array(BigOvenModelAPI2RecipeInfoxSchema),
      SpellSuggest: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.API2.RecipeSearchResult' }),
)

export type BigOvenModelAPI2RecipeSearchResult = v.InferOutput<
  typeof BigOvenModelAPI2RecipeSearchResultSchema
>

export const BigOvenModelRecipeCategorySchema = v.pipe(
  v.partial(
    v.object({
      Category: v.string(),
      DefaultActiveMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DefaultTotalMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ParentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      PrimaryImage: v.string(),
      ShortDescription: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.RecipeCategory' }),
)

export type BigOvenModelRecipeCategory = v.InferOutput<typeof BigOvenModelRecipeCategorySchema>

export const BigOvenModelRecipeInfoDateTuple2Schema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      recipeInfo: BigOvenModelAPI2RecipeInfoxSchema,
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.RecipeInfoDateTuple2' }),
)

export type BigOvenModelRecipeInfoDateTuple2 = v.InferOutput<
  typeof BigOvenModelRecipeInfoDateTuple2Schema
>

export const BigOvenModelRecipeInfoReviewTuple2Schema = v.pipe(
  v.partial(
    v.object({
      RecipeInfo: BigOvenModelAPI2RecipeInfoxSchema,
      Review: BigOvenModelAPIReviewSchema,
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.RecipeInfoReviewTuple2' }),
)

export type BigOvenModelRecipeInfoReviewTuple2 = v.InferOutput<
  typeof BigOvenModelRecipeInfoReviewTuple2Schema
>

export const BigOvenModelRecipeInfoTinySchema = v.pipe(
  v.partial(
    v.object({
      ImageURL: v.string(),
      QualityScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      Servings: v.number(),
      Title: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.RecipeInfoTiny' }),
)

export type BigOvenModelRecipeInfoTiny = v.InferOutput<typeof BigOvenModelRecipeInfoTinySchema>

export const BigOvenModelShoppingListLineSchema = v.pipe(
  v.partial(
    v.object({
      DateAdded: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Dept: v.string(),
      GUID: v.string(),
      HTMLItemName: v.string(),
      IsChecked: v.boolean(),
      ItemName: v.string(),
      LastModified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ListID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      MealPlanID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MealPlanObjectType: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Notes: v.string(),
      PendingAddition: v.boolean(),
      RecipeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ShoppingListLineID: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Store: v.string(),
      TextAmt: v.string(),
      ThirdPartyHost: v.string(),
      ThirdPartyTitle: v.string(),
      ThirdPartyURL: v.string(),
    }),
  ),
  v.metadata({ ref: 'BigOven.Model.ShoppingListLine' }),
)

export type BigOvenModelShoppingListLine = v.InferOutput<typeof BigOvenModelShoppingListLineSchema>

export const BigOvenResultSchema = v.pipe(
  v.partial(
    v.object({
      Data: SystemObjectSchema,
      Message: v.string(),
      StatusCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'BigOven.Result' }),
)

export type BigOvenResult = v.InferOutput<typeof BigOvenResultSchema>

export const ApiKeySecurityScheme = {
  description:
    'Pass your api_key in the header (recommended) or as a URL parameter. For the URL parameter, use api_key. For the header, send it as a header value for: X-BigOven-API-Key',
  in: 'header',
  name: 'X-BigOven-API-Key',
  type: 'apiKey',
}
export const BasicSecurityScheme = {
  description:
    'Basic HTTP Authentication is used for those endpoint calls where you want to act as a BigOven user -- e.g., to get the list of favorites of a signed-in user, or add items to their grocery list.',
  scheme: 'basic',
  type: 'http',
}

export const API2ControllersWebAPIReviewControllerPostReplyReqRequestBody = {
  content: {
    'application/json': {
      schema: resolver(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    },
    'application/xml': {
      schema: resolver(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
    },
    'text/json': { schema: resolver(API2ControllersWebAPIReviewControllerPostReplyReqSchema) },
    'text/xml': { schema: resolver(API2ControllersWebAPIReviewControllerPostReplyReqSchema) },
  },
  required: true,
}
export const API2ControllersWebAPIReviewControllerReviewRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(API2ControllersWebAPIReviewControllerReviewRequestSchema),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(API2ControllersWebAPIReviewControllerReviewRequestSchema),
    },
    'application/xml': {
      schema: resolver(API2ControllersWebAPIReviewControllerReviewRequestSchema),
    },
    'text/json': { schema: resolver(API2ControllersWebAPIReviewControllerReviewRequestSchema) },
    'text/xml': { schema: resolver(API2ControllersWebAPIReviewControllerReviewRequestSchema) },
  },
  required: true,
}
export const BigOvenModelAPIRecipeRequestBody = {
  content: {
    'application/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
    'application/x-www-form-urlencoded': { schema: resolver(BigOvenModelAPIRecipeSchema) },
    'application/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
    'text/json': { schema: resolver(BigOvenModelAPIRecipeSchema) },
    'text/xml': { schema: resolver(BigOvenModelAPIRecipeSchema) },
  },
  required: true,
}
