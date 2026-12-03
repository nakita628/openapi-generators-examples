import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = z
  .object({ items: z.string().meta({ description: 'Gets or sets the items.' }).exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.DepartmentModel' })

export type API2ControllersWebAPIGroceryListControllerDepartmentModel = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema = z
  .object({ text: z.string().meta({ description: 'Gets or sets the text.' }).exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListAddLineRequest' })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema = z
  .object({
    markAsPending: z
      .boolean()
      .meta({ description: 'Gets or sets the mark as pending.' })
      .exactOptional(),
    recipeId: z
      .int32()
      .meta({ description: 'Gets or sets the recipe identifier.' })
      .exactOptional(),
    scale: z.number().meta({ description: 'Gets or sets the scale.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListRecipeRequest' })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema
>

export const BigOvenModelAPIGroceryItemSchema = z
  .object({
    BigOvenObject: z.string().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Department: z.string().exactOptional(),
    DisplayQuantity: z.string().exactOptional(),
    GUID: z.string().exactOptional(),
    IsChecked: z.boolean().exactOptional(),
    ItemID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    LocalStatus: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    Notes: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ThirdPartyURL: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Grocery.Item' })

export type BigOvenModelAPIGroceryItem = z.infer<typeof BigOvenModelAPIGroceryItemSchema>

export const BigOvenModelAPIUserInfoSchema = z
  .object({
    FirstName: z.string().exactOptional(),
    ImageUrl48: z.string().exactOptional(),
    IsKitchenHelper: z.boolean().exactOptional(),
    IsPremium: z.boolean().exactOptional(),
    IsUsingRecurly: z.boolean().exactOptional(),
    LastName: z.string().exactOptional(),
    MemberSince: z.iso.datetime({ offset: true }).exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    PhotoUrl48: z.string().meta({ readOnly: true }).exactOptional(),
    PremiumExpiryDate: z.iso.datetime({ offset: true }).exactOptional(),
    UserID: z.int32().exactOptional(),
    UserName: z.string().exactOptional(),
    WebUrl: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.UserInfo' })

export type BigOvenModelAPIUserInfo = z.infer<typeof BigOvenModelAPIUserInfoSchema>

export const BigOvenModelAPIRecipeInfoSchema = z
  .object({
    BookmarkURL: z.string().exactOptional(),
    Category: z.string().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    HasVideos: z.boolean().exactOptional(),
    HeroPhotoUrl: z.string().exactOptional(),
    HideFromPublicSearch: z.boolean().exactOptional(),
    ImageURL: z.string().exactOptional(),
    ImageURL120: z.string().exactOptional(),
    IsBookmark: z.boolean().exactOptional(),
    IsPrivate: z.boolean().exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    Microcategory: z.string().exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
    QualityScore: z.number().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ReviewCount: z.int32().exactOptional(),
    StarRating: z.number().exactOptional(),
    StarRatingIMG: z.string().exactOptional(),
    Subcategory: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    TotalTries: z.int32().exactOptional(),
    WebURL: z.string().exactOptional(),
    YieldNumber: z.number().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.RecipeInfo' })

export type BigOvenModelAPIRecipeInfo = z.infer<typeof BigOvenModelAPIRecipeInfoSchema>

export const BigOvenModelAPIGroceryGroceryListSchema = z
  .object({
    Items: z.array(BigOvenModelAPIGroceryItemSchema).exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    Recipes: z.array(BigOvenModelAPIRecipeInfoSchema).exactOptional(),
    VersionGuid: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Grocery.GroceryList' })

export type BigOvenModelAPIGroceryGroceryList = z.infer<
  typeof BigOvenModelAPIGroceryGroceryListSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = z
  .object({
    list: BigOvenModelAPIGroceryGroceryListSchema.exactOptional(),
    since: z.string().meta({ description: 'Gets or sets the since.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListSyncRequest' })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema = z
  .object({
    department: z.string().meta({ description: 'Gets or sets the department.' }).exactOptional(),
    name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
    quantity: z.string().meta({ description: 'Gets or sets the quantity.' }).exactOptional(),
    unit: z.string().meta({ description: 'Gets or sets the unit.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostToGroceryListRecipeRequest' })

export type API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema = z
  .object({
    department: z.string().meta({ description: 'Gets or sets the department.' }).exactOptional(),
    guid: z.string().meta({ description: 'Gets or sets the unique identifier.' }).exactOptional(),
    ischecked: z.boolean().meta({ description: 'Gets or sets the ischecked.' }).exactOptional(),
    name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
    notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
    quantity: z.string().meta({ description: 'Gets or sets the quantity.' }).exactOptional(),
    unit: z.string().meta({ description: 'Gets or sets the unit.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.GroceryListController.UpdateItemByGuidRequest' })

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema
>

export const BigOvenModelAPI2UserInfoTinyxSchema = z
  .object({
    FirstName: z.string().exactOptional(),
    LastName: z.string().exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    UserID: z.int32().exactOptional(),
    UserName: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.UserInfoTinyx' })

export type BigOvenModelAPI2UserInfoTinyx = z.infer<typeof BigOvenModelAPI2UserInfoTinyxSchema>

export const BigOvenModelAPI2PhotoSchema = z
  .object({
    Caption: z.string().exactOptional(),
    CreationDate: z.string().exactOptional(),
    ImageID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    IsPrimary: z.boolean().exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    Poster: BigOvenModelAPI2UserInfoTinyxSchema.exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.Photo' })

export type BigOvenModelAPI2Photo = z.infer<typeof BigOvenModelAPI2PhotoSchema>

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = z
  .object({
    ResultCount: z.int32().meta({ description: 'Gets or sets the result count.' }).exactOptional(),
    Results: z
      .array(BigOvenModelAPI2PhotoSchema)
      .meta({ description: 'Gets or sets the results.' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.ImagesController.RecipePhotosResponse' })

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse = z.infer<
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema
>

export const API2ControllersWebAPIMeControllerOptionSchema = z
  .object({
    Description: z.string().meta({ description: 'Gets or sets the description.' }).exactOptional(),
    Key: z.string().meta({ description: 'Gets or sets the key.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.MeController.Option' })

export type API2ControllersWebAPIMeControllerOption = z.infer<
  typeof API2ControllersWebAPIMeControllerOptionSchema
>

export const API2ControllersWebAPIMeControllerEatingStyleSchema = z
  .object({
    Options: z
      .array(API2ControllersWebAPIMeControllerOptionSchema)
      .meta({ description: 'Gets or sets the options.' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.MeController.EatingStyle' })

export type API2ControllersWebAPIMeControllerEatingStyle = z.infer<
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema
>

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = z
  .object({ EatingStyle: API2ControllersWebAPIMeControllerEatingStyleSchema.exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.MeController.PreferenceOptions' })

export type API2ControllersWebAPIMeControllerPreferenceOptions = z.infer<
  typeof API2ControllersWebAPIMeControllerPreferenceOptionsSchema
>

export const API2ControllersWebAPINoteControllerNoteRequestSchema = z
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
    GUID: z.string().meta({ description: 'Gets or sets the unique identifier.' }).exactOptional(),
    ID: z.int32().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
    Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
    People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
    RecipeID: z
      .int32()
      .meta({ description: 'Gets or sets the recipe identifier.' })
      .exactOptional(),
    UserID: z.int32().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
    Variations: z.string().meta({ description: 'Gets or sets the variations.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Controllers.WebAPI.NoteController.NoteRequest' })

export type API2ControllersWebAPINoteControllerNoteRequest = z.infer<
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema
>

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = z
  .object({
    Comment: z
      .string()
      .meta({
        description:
          'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reply request parameters' })
  .meta({ ref: 'API2.Controllers.WebAPI.ReviewController.PostReplyReq' })

export type API2ControllersWebAPIReviewControllerPostReplyReq = z.infer<
  typeof API2ControllersWebAPIReviewControllerPostReplyReqSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = z
  .object({
    ActiveMinutes: z
      .int32()
      .meta({
        description:
          'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
      })
      .exactOptional(),
    Comment: z.string().meta({ description: 'The notes' }).exactOptional(),
    MakeAgain: z.string().meta({ description: '"yes" or "no"' }).exactOptional(),
    StarRating: z.int32().meta({ description: '1, 2, 3, 4, or 5' }).exactOptional(),
    TotalMinutes: z
      .int32()
      .meta({
        description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload for reviews' })
  .meta({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequest' })

export type API2ControllersWebAPIReviewControllerReviewRequest = z.infer<
  typeof API2ControllersWebAPIReviewControllerReviewRequestSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = z
  .object({
    ActiveMinutes: z.int32().exactOptional(),
    Comment: z.string().exactOptional(),
    GUID: z.string().exactOptional(),
    MakeAgain: z.string().exactOptional(),
    ParentID: z.int32().exactOptional(),
    StarRating: z.int32().exactOptional(),
    TotalMinutes: z.int32().exactOptional(),
  })
  .meta({
    description:
      'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
  })
  .meta({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequestLegacy' })

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy = z.infer<
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema
>

export const API2GroceryListDepartmentResultSchema = z
  .object({
    dept: z.string().meta({ description: 'Gets or sets the dept.' }).exactOptional(),
    item: z.string().meta({ description: 'Gets or sets the item.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.GroceryListDepartmentResult' })

export type API2GroceryListDepartmentResult = z.infer<typeof API2GroceryListDepartmentResultSchema>

export const API2ModelsAccountingSchema = z
  .object({
    CreditBalance: z.int32().meta({ description: '' }).exactOptional(),
    MemberSince: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    PremiumExpiryDate: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    UserLevel: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Models.Accounting' })

export type API2ModelsAccounting = z.infer<typeof API2ModelsAccountingSchema>

export const API2ModelsLocationSchema = z
  .object({
    City: z.string().meta({ description: '' }).exactOptional(),
    Country: z.string().meta({ description: '' }).exactOptional(),
    DMA: z.int32().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Models.Location' })

export type API2ModelsLocation = z.infer<typeof API2ModelsLocationSchema>

export const API2ModelsPersonalSchema = z
  .object({
    Email: z.string().meta({ description: '' }).exactOptional(),
    Location: API2ModelsLocationSchema.exactOptional(),
  })
  .meta({ description: 'Personal level info -- email, location, etc.' })
  .meta({ ref: 'API2.Models.Personal' })

export type API2ModelsPersonal = z.infer<typeof API2ModelsPersonalSchema>

export const API2ModelsPreferenceSchema = z
  .object({ EatingStyle: z.string().meta({ description: '' }).exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'API2.Models.Preference' })

export type API2ModelsPreference = z.infer<typeof API2ModelsPreferenceSchema>

export const API2ModelsCountsSchema = z
  .object({
    AddedCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    FollowersCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    FollowingCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    PrivateRecipeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    PublicRecipeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    TotalRecipes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Models.Counts' })

export type API2ModelsCounts = z.infer<typeof API2ModelsCountsSchema>

export const API2ModelsProfileSchema = z
  .object({
    AboutMe: z.string().meta({ description: '' }).exactOptional(),
    BackgroundUrl: z.string().meta({ description: '' }).exactOptional(),
    Counts: API2ModelsCountsSchema.exactOptional(),
    FirstName: z.string().meta({ description: '' }).exactOptional(),
    FullName: z.string().meta({ description: '' }).exactOptional(),
    HomeUrl: z.string().meta({ description: '' }).exactOptional(),
    LastName: z.string().meta({ description: '' }).exactOptional(),
    PhotoUrl: z.string().meta({ description: '' }).exactOptional(),
    UserID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' })
      .exactOptional(),
    UserName: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'API2.Models.Profile' })

export type API2ModelsProfile = z.infer<typeof API2ModelsProfileSchema>

export const API2ModelsBigOvenUserSchema = z
  .object({
    Accounting: API2ModelsAccountingSchema.exactOptional(),
    BOAuthToken: z
      .string()
      .meta({ description: 'The user-specific authentication token' })
      .exactOptional(),
    LastChangeLogID: z.string().meta({ description: 'Last change log' }).exactOptional(),
    Personal: API2ModelsPersonalSchema.exactOptional(),
    Preferences: API2ModelsPreferenceSchema.exactOptional(),
    Profile: API2ModelsProfileSchema.exactOptional(),
  })
  .meta({ description: 'An API2 wrapper object for a user' })
  .meta({ ref: 'API2.Models.BigOvenUser' })

export type API2ModelsBigOvenUser = z.infer<typeof API2ModelsBigOvenUserSchema>

export const API2ModelsRecipesFeedbackDTOSchema = z
  .object({ feedback: z.string().exactOptional() })
  .meta({ ref: 'API2.Models.Recipes.FeedbackDTO' })

export type API2ModelsRecipesFeedbackDTO = z.infer<typeof API2ModelsRecipesFeedbackDTOSchema>

export const BigOvenModelAPIIngredientInfoSchema = z
  .object({
    Department: z.string().exactOptional(),
    MasterIngredientID: z.int32().exactOptional(),
    Name: z.string().exactOptional(),
    UsuallyOnHand: z.boolean().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.IngredientInfo' })

export type BigOvenModelAPIIngredientInfo = z.infer<typeof BigOvenModelAPIIngredientInfoSchema>

export const BigOvenModelAPIIngredientSchema = z
  .object({
    DisplayIndex: z.int32().exactOptional(),
    DisplayQuantity: z.string().exactOptional(),
    HTMLName: z.string().exactOptional(),
    IngredientID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    IngredientInfo: BigOvenModelAPIIngredientInfoSchema.exactOptional(),
    IsHeading: z.boolean().exactOptional(),
    IsLinked: z.boolean().exactOptional(),
    MetricDisplayQuantity: z.string().exactOptional(),
    MetricQuantity: z.number().exactOptional(),
    MetricUnit: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    PreparationNotes: z.string().exactOptional(),
    Quantity: z.number().exactOptional(),
    Unit: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Ingredient' })

export type BigOvenModelAPIIngredient = z.infer<typeof BigOvenModelAPIIngredientSchema>

export const BigOvenModelAPINutritionInfoSchema = z
  .object({
    CaloriesFromFat: z.number().exactOptional(),
    Cholesterol: z.number().exactOptional(),
    CholesterolPct: z.number().exactOptional(),
    DietaryFiber: z.number().exactOptional(),
    DietaryFiberPct: z.number().exactOptional(),
    MonoFat: z.number().exactOptional(),
    PolyFat: z.number().exactOptional(),
    Potassium: z.number().exactOptional(),
    PotassiumPct: z.number().exactOptional(),
    Protein: z.number().exactOptional(),
    ProteinPct: z.number().exactOptional(),
    SatFat: z.number().exactOptional(),
    SatFatPct: z.number().exactOptional(),
    SingularYieldUnit: z.string().exactOptional(),
    Sodium: z.number().exactOptional(),
    SodiumPct: z.number().exactOptional(),
    Sugar: z.number().exactOptional(),
    TotalCalories: z.number().exactOptional(),
    TotalCarbs: z.number().exactOptional(),
    TotalCarbsPct: z.number().exactOptional(),
    TotalFat: z.number().exactOptional(),
    TotalFatPct: z.number().exactOptional(),
    TransFat: z.number().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.NutritionInfo' })

export type BigOvenModelAPINutritionInfo = z.infer<typeof BigOvenModelAPINutritionInfoSchema>

export const BigOvenModelInstructionStepSchema = z
  .object({
    EndGantt: z.int32().exactOptional(),
    StartGantt: z.int32().exactOptional(),
    Text: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.InstructionStep' })

export type BigOvenModelInstructionStep = z.infer<typeof BigOvenModelInstructionStepSchema>

export const API2ModelsRecipesRecipeVideoResponseSchema = z
  .object({
    InsertedOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Gets or sets the date the video was added.' })
      .exactOptional(),
    IsPrimaryVideo: z
      .boolean()
      .meta({
        description:
          'Gets or sets a value indicating whether the video is the primary video of the recipe.',
      })
      .exactOptional(),
    MediaId: z
      .string()
      .meta({ description: 'Gets or sets the JWPlayer media id.' })
      .exactOptional(),
    VidId: z.int32().meta({ description: 'Gets or sets the video id.' }).exactOptional(),
  })
  .meta({ description: 'DTO used to return the details of a recipe video' })
  .meta({ ref: 'API2.Models.Recipes.RecipeVideoResponse' })

export type API2ModelsRecipesRecipeVideoResponse = z.infer<
  typeof API2ModelsRecipesRecipeVideoResponseSchema
>

export const API2ModelsRecipesRecipeResponseSchema = z
  .object({
    ActiveMinutes: z.int32().exactOptional(),
    AdTags: z.string().exactOptional(),
    AdminBoost: z.int32().exactOptional(),
    AllCategoriesText: z.string().exactOptional(),
    BookmarkImageURL: z.string().exactOptional(),
    BookmarkSiteLogo: z.string().exactOptional(),
    BookmarkURL: z.string().exactOptional(),
    Category: z.string().exactOptional(),
    Collection: z.string().exactOptional(),
    CollectionID: z.int32().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    Description: z.string().exactOptional(),
    FavoriteCount: z.int32().exactOptional(),
    ImageSquares: z.array(z.int32()).exactOptional(),
    ImageURL: z.string().exactOptional(),
    Ingredients: z.array(BigOvenModelAPIIngredientSchema).exactOptional(),
    IngredientsTextBlock: z.string().exactOptional(),
    Instructions: z.string().exactOptional(),
    IsBookmark: z.boolean().exactOptional(),
    IsPrivate: z.boolean().exactOptional(),
    IsRecipeScan: z.boolean().exactOptional(),
    IsSponsored: z.boolean().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    MedalCount: z.int32().exactOptional(),
    MenuCount: z.int32().exactOptional(),
    Microcategory: z.string().exactOptional(),
    NotesCount: z.int32().exactOptional(),
    NutritionInfo: BigOvenModelAPINutritionInfoSchema.exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
    PrimaryIngredient: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ReviewCount: z.int32().exactOptional(),
    StarRating: z.number().exactOptional(),
    Steps: z.array(BigOvenModelInstructionStepSchema).exactOptional(),
    Subcategory: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    TotalMinutes: z.int32().exactOptional(),
    VariantOfRecipeID: z.int32().exactOptional(),
    VerifiedByClass: z.string().exactOptional(),
    VerifiedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    Videos: z
      .array(API2ModelsRecipesRecipeVideoResponseSchema)
      .meta({
        description:
          'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
      })
      .exactOptional(),
    WebURL: z.string().exactOptional(),
    YieldNumber: z.number().exactOptional(),
    YieldUnit: z.string().exactOptional(),
  })
  .meta({ description: 'DTO used to return a recipe with videos' })
  .meta({ ref: 'API2.Models.Recipes.RecipeResponse' })

export type API2ModelsRecipesRecipeResponse = z.infer<typeof API2ModelsRecipesRecipeResponseSchema>

export const SystemObjectSchema = z.object({}).meta({ ref: 'System.Object' })

export type SystemObject = z.infer<typeof SystemObjectSchema>

export const API2ResultSchema = z
  .object({
    Data: SystemObjectSchema.exactOptional(),
    Message: z.string().exactOptional(),
    StatusCode: z.int32().exactOptional(),
  })
  .meta({ ref: 'API2.Result' })

export type API2Result = z.infer<typeof API2ResultSchema>

export const BigOvenModelAPIImageSchema = z
  .object({
    Caption: z.string().exactOptional(),
    CreationDate: z.string().exactOptional(),
    ImageID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ImageSquares: z.array(z.int32()).exactOptional(),
    ImageURL: z.string().exactOptional(),
    ImageURL120: z.string().exactOptional(),
    ImageURL128: z.string().exactOptional(),
    ImageURL200: z.string().exactOptional(),
    ImageURL256: z.string().exactOptional(),
    ImageURL48: z.string().exactOptional(),
    ImageURL64: z.string().exactOptional(),
    IsPrimary: z.boolean().exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Image' })

export type BigOvenModelAPIImage = z.infer<typeof BigOvenModelAPIImageSchema>

export const BigOvenModelAPIRecipeSchema = z
  .object({
    ActiveMinutes: z.int32().exactOptional(),
    AdTags: z.string().exactOptional(),
    AdminBoost: z.int32().exactOptional(),
    AllCategoriesText: z.string().exactOptional(),
    BookmarkImageURL: z.string().exactOptional(),
    BookmarkSiteLogo: z.string().exactOptional(),
    BookmarkURL: z.string().exactOptional(),
    Category: z.string().exactOptional(),
    Collection: z.string().exactOptional(),
    CollectionID: z.int32().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    Description: z.string().exactOptional(),
    FavoriteCount: z.int32().exactOptional(),
    HeroPhotoUrl: z.string().exactOptional(),
    ImageSquares: z.array(z.int32()).exactOptional(),
    ImageURL: z.string().exactOptional(),
    Ingredients: z.array(BigOvenModelAPIIngredientSchema).exactOptional(),
    IngredientsTextBlock: z.string().exactOptional(),
    Instructions: z.string().exactOptional(),
    IsBookmark: z.boolean().exactOptional(),
    IsPrivate: z.boolean().exactOptional(),
    IsRecipeScan: z.boolean().exactOptional(),
    IsSponsored: z.boolean().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    MedalCount: z.int32().exactOptional(),
    MenuCount: z.int32().exactOptional(),
    Microcategory: z.string().exactOptional(),
    NotesCount: z.int32().exactOptional(),
    NutritionInfo: BigOvenModelAPINutritionInfoSchema.exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
    PrimaryIngredient: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ReviewCount: z.int32().exactOptional(),
    StarRating: z.number().exactOptional(),
    Subcategory: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    TotalMinutes: z.int32().exactOptional(),
    VariantOfRecipeID: z.int32().exactOptional(),
    VerifiedByClass: z.string().exactOptional(),
    VerifiedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    WebURL: z.string().exactOptional(),
    YieldNumber: z.number().exactOptional(),
    YieldUnit: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Recipe' })

export type BigOvenModelAPIRecipe = z.infer<typeof BigOvenModelAPIRecipeSchema>

export const BigOvenModelAPIRecipeNoteSchema = z
  .object({
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Date: z.string().exactOptional(),
    DateDT: z.iso.datetime({ offset: true }).exactOptional(),
    GUID: z.string().exactOptional(),
    ID: z.int32().exactOptional(),
    Notes: z.string().exactOptional(),
    People: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    UserID: z.int32().exactOptional(),
    Variations: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.RecipeNote' })

export type BigOvenModelAPIRecipeNote = z.infer<typeof BigOvenModelAPIRecipeNoteSchema>

export const BigOvenModelAPIRecipeNoteListSchema = z
  .object({
    ResultCount: z.int32().exactOptional(),
    Results: z.array(BigOvenModelAPIRecipeNoteSchema).exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.RecipeNoteList' })

export type BigOvenModelAPIRecipeNoteList = z.infer<typeof BigOvenModelAPIRecipeNoteListSchema>

export const BigOvenModelAPIUserInfoTinySchema = z
  .object({
    FirstName: z.string().exactOptional(),
    LastName: z.string().exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    UserID: z.int32().exactOptional(),
    UserName: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.UserInfoTiny' })

export type BigOvenModelAPIUserInfoTiny = z.infer<typeof BigOvenModelAPIUserInfoTinySchema>

export const BigOvenModelAPIReplySchema = z
  .object({
    Comment: z.string().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    ID: z.string().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    Poster: BigOvenModelAPIUserInfoTinySchema.exactOptional(),
    ReviewID: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Reply' })

export type BigOvenModelAPIReply = z.infer<typeof BigOvenModelAPIReplySchema>

type BigOvenModelAPIReviewType = {
  ActiveMinutes?: number
  Comment?: string
  CreationDate?: string
  FeaturedReply?: z.infer<typeof BigOvenModelAPIReplySchema>
  GUID?: string
  ID?: string
  LastModified?: string
  ParentID?: number
  Poster?: z.infer<typeof BigOvenModelAPIUserInfoSchema>
  Replies?: BigOvenModelAPIReviewType[]
  ReplyCount?: number
  ReviewID?: number
  StarRating?: number
  TotalMinutes?: number
}

export const BigOvenModelAPIReviewSchema: z.ZodType<BigOvenModelAPIReviewType> = z
  .object({
    ActiveMinutes: z.int32().exactOptional(),
    Comment: z.string().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    FeaturedReply: BigOvenModelAPIReplySchema.exactOptional(),
    GUID: z.string().exactOptional(),
    ID: z.string().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    ParentID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
    Replies: z.array(z.lazy(() => BigOvenModelAPIReviewSchema)).exactOptional(),
    ReplyCount: z.int32().exactOptional(),
    ReviewID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    StarRating: z.number().exactOptional(),
    TotalMinutes: z.int32().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API.Review' })

export type BigOvenModelAPIReview = z.infer<typeof BigOvenModelAPIReviewSchema>

export const BigOvenModelAPI2RecipeInfoxSchema = z
  .object({
    Category: z.string().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    HasVideos: z.boolean().exactOptional(),
    IsBookmark: z.boolean().exactOptional(),
    IsPrivate: z.boolean().exactOptional(),
    IsRecipeScan: z.boolean().exactOptional(),
    Microcategory: z.string().exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    Poster: BigOvenModelAPI2UserInfoTinyxSchema.exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ReviewCount: z.int32().exactOptional(),
    Servings: z.number().exactOptional(),
    StarRating: z.number().exactOptional(),
    Subcategory: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    TotalTries: z.int32().exactOptional(),
    WebURL: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.RecipeInfox' })

export type BigOvenModelAPI2RecipeInfox = z.infer<typeof BigOvenModelAPI2RecipeInfoxSchema>

export const BigOvenModelAPI2CollectionInfoSchema = z
  .object({
    Description: z.string().exactOptional(),
    ID: z.int32().exactOptional(),
    IsFiltered: z.boolean().exactOptional(),
    IsSponsored: z.boolean().exactOptional(),
    MobileUrl: z.string().exactOptional(),
    PRO: z.boolean().exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    Results: z.array(BigOvenModelAPI2RecipeInfoxSchema).exactOptional(),
    Title: z.string().exactOptional(),
    Token: z.string().exactOptional(),
    WebUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.CollectionInfo' })

export type BigOvenModelAPI2CollectionInfo = z.infer<typeof BigOvenModelAPI2CollectionInfoSchema>

export const BigOvenModelAPI2GroceryListSchema = z
  .object({
    Items: z.array(BigOvenModelAPIGroceryItemSchema).exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    Recipes: z.array(BigOvenModelAPI2RecipeInfoxSchema).exactOptional(),
    VersionGuid: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.GroceryList' })

export type BigOvenModelAPI2GroceryList = z.infer<typeof BigOvenModelAPI2GroceryListSchema>

export const BigOvenModelAPI2RecipeSchema = z
  .object({
    ActiveMinutes: z.int32().exactOptional(),
    AdTags: z.string().exactOptional(),
    AdminBoost: z.int32().exactOptional(),
    AllCategoriesText: z.string().exactOptional(),
    BookmarkImageURL: z.string().exactOptional(),
    BookmarkSiteLogo: z.string().exactOptional(),
    BookmarkURL: z.string().exactOptional(),
    Category: z.string().exactOptional(),
    Collection: z.string().exactOptional(),
    CollectionID: z.int32().exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    Description: z.string().exactOptional(),
    FavoriteCount: z.int32().exactOptional(),
    ImageSquares: z.array(z.int32()).exactOptional(),
    ImageURL: z.string().exactOptional(),
    Ingredients: z.array(BigOvenModelAPIIngredientSchema).exactOptional(),
    IngredientsTextBlock: z.string().exactOptional(),
    Instructions: z.string().exactOptional(),
    IsBookmark: z.boolean().exactOptional(),
    IsPrivate: z.boolean().exactOptional(),
    IsRecipeScan: z.boolean().exactOptional(),
    IsSponsored: z.boolean().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    MaxImageSquare: z.int32().exactOptional(),
    MedalCount: z.int32().exactOptional(),
    MenuCount: z.int32().exactOptional(),
    Microcategory: z.string().exactOptional(),
    NotesCount: z.int32().exactOptional(),
    NutritionInfo: BigOvenModelAPINutritionInfoSchema.exactOptional(),
    PhotoUrl: z.string().exactOptional(),
    Poster: BigOvenModelAPIUserInfoSchema.exactOptional(),
    PrimaryIngredient: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ReviewCount: z.int32().exactOptional(),
    StarRating: z.number().exactOptional(),
    Steps: z.array(BigOvenModelInstructionStepSchema).exactOptional(),
    Subcategory: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    TotalMinutes: z.int32().exactOptional(),
    VariantOfRecipeID: z.int32().exactOptional(),
    VerifiedByClass: z.string().exactOptional(),
    VerifiedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    WebURL: z.string().exactOptional(),
    YieldNumber: z.number().exactOptional(),
    YieldUnit: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.Recipe' })

export type BigOvenModelAPI2Recipe = z.infer<typeof BigOvenModelAPI2RecipeSchema>

export const BigOvenModelAPI2RecipeNoteSchema = z
  .object({
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Date: z.string().exactOptional(),
    DateDT: z.iso.datetime({ offset: true }).exactOptional(),
    GUID: z.string().exactOptional(),
    ID: z.int32().exactOptional(),
    Notes: z.string().exactOptional(),
    People: z.string().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    UserID: z.int32().exactOptional(),
    Variations: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.RecipeNote' })

export type BigOvenModelAPI2RecipeNote = z.infer<typeof BigOvenModelAPI2RecipeNoteSchema>

export const BigOvenModelAPI2RecipeSearchResultSchema = z
  .object({
    ResultCount: z.int32().exactOptional(),
    Results: z.array(BigOvenModelAPI2RecipeInfoxSchema).exactOptional(),
    SpellSuggest: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.API2.RecipeSearchResult' })

export type BigOvenModelAPI2RecipeSearchResult = z.infer<
  typeof BigOvenModelAPI2RecipeSearchResultSchema
>

export const BigOvenModelRecipeCategorySchema = z
  .object({
    Category: z.string().exactOptional(),
    DefaultActiveMinutes: z.int32().exactOptional(),
    DefaultTotalMinutes: z.int32().exactOptional(),
    ID: z.int32().exactOptional(),
    ParentID: z.int32().exactOptional(),
    PrimaryImage: z.string().exactOptional(),
    ShortDescription: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.RecipeCategory' })

export type BigOvenModelRecipeCategory = z.infer<typeof BigOvenModelRecipeCategorySchema>

export const BigOvenModelRecipeInfoDateTuple2Schema = z
  .object({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    recipeInfo: BigOvenModelAPI2RecipeInfoxSchema.exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.RecipeInfoDateTuple2' })

export type BigOvenModelRecipeInfoDateTuple2 = z.infer<
  typeof BigOvenModelRecipeInfoDateTuple2Schema
>

export const BigOvenModelRecipeInfoReviewTuple2Schema = z
  .object({
    RecipeInfo: BigOvenModelAPI2RecipeInfoxSchema.exactOptional(),
    Review: BigOvenModelAPIReviewSchema.exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.RecipeInfoReviewTuple2' })

export type BigOvenModelRecipeInfoReviewTuple2 = z.infer<
  typeof BigOvenModelRecipeInfoReviewTuple2Schema
>

export const BigOvenModelRecipeInfoTinySchema = z
  .object({
    ImageURL: z.string().exactOptional(),
    QualityScore: z.int32().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    Servings: z.number().exactOptional(),
    Title: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.RecipeInfoTiny' })

export type BigOvenModelRecipeInfoTiny = z.infer<typeof BigOvenModelRecipeInfoTinySchema>

export const BigOvenModelShoppingListLineSchema = z
  .object({
    DateAdded: z.iso.datetime({ offset: true }).exactOptional(),
    Dept: z.string().exactOptional(),
    GUID: z.string().exactOptional(),
    HTMLItemName: z.string().exactOptional(),
    IsChecked: z.boolean().exactOptional(),
    ItemName: z.string().exactOptional(),
    LastModified: z.iso.datetime({ offset: true }).exactOptional(),
    ListID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    MealPlanID: z.int32().exactOptional(),
    MealPlanObjectType: z.int32().exactOptional(),
    Notes: z.string().exactOptional(),
    PendingAddition: z.boolean().exactOptional(),
    RecipeID: z.int32().exactOptional(),
    ShoppingListLineID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    Store: z.string().exactOptional(),
    TextAmt: z.string().exactOptional(),
    ThirdPartyHost: z.string().exactOptional(),
    ThirdPartyTitle: z.string().exactOptional(),
    ThirdPartyURL: z.string().exactOptional(),
  })
  .meta({ ref: 'BigOven.Model.ShoppingListLine' })

export type BigOvenModelShoppingListLine = z.infer<typeof BigOvenModelShoppingListLineSchema>

export const BigOvenResultSchema = z
  .object({
    Data: SystemObjectSchema.exactOptional(),
    Message: z.string().exactOptional(),
    StatusCode: z.int32().exactOptional(),
  })
  .meta({ ref: 'BigOven.Result' })

export type BigOvenResult = z.infer<typeof BigOvenResultSchema>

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
