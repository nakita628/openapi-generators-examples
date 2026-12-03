import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = z
  .object({ items: z.string().meta({ description: 'Gets or sets the items.' }).exactOptional() })
  .meta({ description: '' })

export type API2ControllersWebAPIGroceryListControllerDepartmentModel = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema = z
  .object({ text: z.string().meta({ description: 'Gets or sets the text.' }).exactOptional() })
  .meta({ description: '' })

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

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema
>

export const BigOvenModelAPIGroceryItemSchema = z.object({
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

export type BigOvenModelAPIGroceryItem = z.infer<typeof BigOvenModelAPIGroceryItemSchema>

export const BigOvenModelAPIUserInfoSchema = z.object({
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

export type BigOvenModelAPIUserInfo = z.infer<typeof BigOvenModelAPIUserInfoSchema>

export const BigOvenModelAPIRecipeInfoSchema = z.object({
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

export type BigOvenModelAPIRecipeInfo = z.infer<typeof BigOvenModelAPIRecipeInfoSchema>

export const BigOvenModelAPIGroceryGroceryListSchema = z.object({
  Items: z.array(BigOvenModelAPIGroceryItemSchema).exactOptional(),
  LastModified: z.iso.datetime({ offset: true }).exactOptional(),
  Recipes: z.array(BigOvenModelAPIRecipeInfoSchema).exactOptional(),
  VersionGuid: z.string().exactOptional(),
})

export type BigOvenModelAPIGroceryGroceryList = z.infer<
  typeof BigOvenModelAPIGroceryGroceryListSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = z
  .object({
    list: BigOvenModelAPIGroceryGroceryListSchema.exactOptional(),
    since: z.string().meta({ description: 'Gets or sets the since.' }).exactOptional(),
  })
  .meta({ description: '' })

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

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest = z.infer<
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema
>

export const BigOvenModelAPI2UserInfoTinyxSchema = z.object({
  FirstName: z.string().exactOptional(),
  LastName: z.string().exactOptional(),
  PhotoUrl: z.string().exactOptional(),
  UserID: z.int32().exactOptional(),
  UserName: z.string().exactOptional(),
})

export type BigOvenModelAPI2UserInfoTinyx = z.infer<typeof BigOvenModelAPI2UserInfoTinyxSchema>

export const BigOvenModelAPI2PhotoSchema = z.object({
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

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse = z.infer<
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema
>

export const API2ControllersWebAPIMeControllerOptionSchema = z
  .object({
    Description: z.string().meta({ description: 'Gets or sets the description.' }).exactOptional(),
    Key: z.string().meta({ description: 'Gets or sets the key.' }).exactOptional(),
  })
  .meta({ description: '' })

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

export type API2ControllersWebAPIMeControllerEatingStyle = z.infer<
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema
>

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = z
  .object({ EatingStyle: API2ControllersWebAPIMeControllerEatingStyleSchema.exactOptional() })
  .meta({ description: '' })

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

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy = z.infer<
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema
>

export const API2GroceryListDepartmentResultSchema = z
  .object({
    dept: z.string().meta({ description: 'Gets or sets the dept.' }).exactOptional(),
    item: z.string().meta({ description: 'Gets or sets the item.' }).exactOptional(),
  })
  .meta({ description: '' })

export type API2GroceryListDepartmentResult = z.infer<typeof API2GroceryListDepartmentResultSchema>

export const API2ModelsAccountingSchema = z
  .object({
    CreditBalance: z.int32().meta({ description: '' }).exactOptional(),
    MemberSince: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    PremiumExpiryDate: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    UserLevel: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })

export type API2ModelsAccounting = z.infer<typeof API2ModelsAccountingSchema>

export const API2ModelsLocationSchema = z
  .object({
    City: z.string().meta({ description: '' }).exactOptional(),
    Country: z.string().meta({ description: '' }).exactOptional(),
    DMA: z.int32().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })

export type API2ModelsLocation = z.infer<typeof API2ModelsLocationSchema>

export const API2ModelsPersonalSchema = z
  .object({
    Email: z.string().meta({ description: '' }).exactOptional(),
    Location: API2ModelsLocationSchema.exactOptional(),
  })
  .meta({ description: 'Personal level info -- email, location, etc.' })

export type API2ModelsPersonal = z.infer<typeof API2ModelsPersonalSchema>

export const API2ModelsPreferenceSchema = z
  .object({ EatingStyle: z.string().meta({ description: '' }).exactOptional() })
  .meta({ description: '' })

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

export type API2ModelsBigOvenUser = z.infer<typeof API2ModelsBigOvenUserSchema>

export const API2ModelsRecipesFeedbackDTOSchema = z.object({ feedback: z.string().exactOptional() })

export type API2ModelsRecipesFeedbackDTO = z.infer<typeof API2ModelsRecipesFeedbackDTOSchema>

export const BigOvenModelAPIIngredientInfoSchema = z.object({
  Department: z.string().exactOptional(),
  MasterIngredientID: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  UsuallyOnHand: z.boolean().exactOptional(),
})

export type BigOvenModelAPIIngredientInfo = z.infer<typeof BigOvenModelAPIIngredientInfoSchema>

export const BigOvenModelAPIIngredientSchema = z.object({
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

export type BigOvenModelAPIIngredient = z.infer<typeof BigOvenModelAPIIngredientSchema>

export const BigOvenModelAPINutritionInfoSchema = z.object({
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

export type BigOvenModelAPINutritionInfo = z.infer<typeof BigOvenModelAPINutritionInfoSchema>

export const BigOvenModelInstructionStepSchema = z.object({
  EndGantt: z.int32().exactOptional(),
  StartGantt: z.int32().exactOptional(),
  Text: z.string().exactOptional(),
})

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

export type API2ModelsRecipesRecipeResponse = z.infer<typeof API2ModelsRecipesRecipeResponseSchema>

export const SystemObjectSchema = z.object({})

export type SystemObject = z.infer<typeof SystemObjectSchema>

export const API2ResultSchema = z.object({
  Data: SystemObjectSchema.exactOptional(),
  Message: z.string().exactOptional(),
  StatusCode: z.int32().exactOptional(),
})

export type API2Result = z.infer<typeof API2ResultSchema>

export const BigOvenModelAPIImageSchema = z.object({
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

export type BigOvenModelAPIImage = z.infer<typeof BigOvenModelAPIImageSchema>

export const BigOvenModelAPIRecipeSchema = z.object({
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

export type BigOvenModelAPIRecipe = z.infer<typeof BigOvenModelAPIRecipeSchema>

export const BigOvenModelAPIRecipeNoteSchema = z.object({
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

export type BigOvenModelAPIRecipeNote = z.infer<typeof BigOvenModelAPIRecipeNoteSchema>

export const BigOvenModelAPIRecipeNoteListSchema = z.object({
  ResultCount: z.int32().exactOptional(),
  Results: z.array(BigOvenModelAPIRecipeNoteSchema).exactOptional(),
})

export type BigOvenModelAPIRecipeNoteList = z.infer<typeof BigOvenModelAPIRecipeNoteListSchema>

export const BigOvenModelAPIUserInfoTinySchema = z.object({
  FirstName: z.string().exactOptional(),
  LastName: z.string().exactOptional(),
  PhotoUrl: z.string().exactOptional(),
  UserID: z.int32().exactOptional(),
  UserName: z.string().exactOptional(),
})

export type BigOvenModelAPIUserInfoTiny = z.infer<typeof BigOvenModelAPIUserInfoTinySchema>

export const BigOvenModelAPIReplySchema = z.object({
  Comment: z.string().exactOptional(),
  CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
  ID: z.string().exactOptional(),
  LastModified: z.iso.datetime({ offset: true }).exactOptional(),
  Poster: BigOvenModelAPIUserInfoTinySchema.exactOptional(),
  ReviewID: z.string().exactOptional(),
})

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

export const BigOvenModelAPIReviewSchema: z.ZodType<BigOvenModelAPIReviewType> = z.object({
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

export type BigOvenModelAPIReview = z.infer<typeof BigOvenModelAPIReviewSchema>

export const BigOvenModelAPI2RecipeInfoxSchema = z.object({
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

export type BigOvenModelAPI2RecipeInfox = z.infer<typeof BigOvenModelAPI2RecipeInfoxSchema>

export const BigOvenModelAPI2CollectionInfoSchema = z.object({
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

export type BigOvenModelAPI2CollectionInfo = z.infer<typeof BigOvenModelAPI2CollectionInfoSchema>

export const BigOvenModelAPI2GroceryListSchema = z.object({
  Items: z.array(BigOvenModelAPIGroceryItemSchema).exactOptional(),
  LastModified: z.iso.datetime({ offset: true }).exactOptional(),
  Recipes: z.array(BigOvenModelAPI2RecipeInfoxSchema).exactOptional(),
  VersionGuid: z.string().exactOptional(),
})

export type BigOvenModelAPI2GroceryList = z.infer<typeof BigOvenModelAPI2GroceryListSchema>

export const BigOvenModelAPI2RecipeSchema = z.object({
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

export type BigOvenModelAPI2Recipe = z.infer<typeof BigOvenModelAPI2RecipeSchema>

export const BigOvenModelAPI2RecipeNoteSchema = z.object({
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

export type BigOvenModelAPI2RecipeNote = z.infer<typeof BigOvenModelAPI2RecipeNoteSchema>

export const BigOvenModelAPI2RecipeSearchResultSchema = z.object({
  ResultCount: z.int32().exactOptional(),
  Results: z.array(BigOvenModelAPI2RecipeInfoxSchema).exactOptional(),
  SpellSuggest: z.string().exactOptional(),
})

export type BigOvenModelAPI2RecipeSearchResult = z.infer<
  typeof BigOvenModelAPI2RecipeSearchResultSchema
>

export const BigOvenModelRecipeCategorySchema = z.object({
  Category: z.string().exactOptional(),
  DefaultActiveMinutes: z.int32().exactOptional(),
  DefaultTotalMinutes: z.int32().exactOptional(),
  ID: z.int32().exactOptional(),
  ParentID: z.int32().exactOptional(),
  PrimaryImage: z.string().exactOptional(),
  ShortDescription: z.string().exactOptional(),
})

export type BigOvenModelRecipeCategory = z.infer<typeof BigOvenModelRecipeCategorySchema>

export const BigOvenModelRecipeInfoDateTuple2Schema = z.object({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  recipeInfo: BigOvenModelAPI2RecipeInfoxSchema.exactOptional(),
})

export type BigOvenModelRecipeInfoDateTuple2 = z.infer<
  typeof BigOvenModelRecipeInfoDateTuple2Schema
>

export const BigOvenModelRecipeInfoReviewTuple2Schema = z.object({
  RecipeInfo: BigOvenModelAPI2RecipeInfoxSchema.exactOptional(),
  Review: BigOvenModelAPIReviewSchema.exactOptional(),
})

export type BigOvenModelRecipeInfoReviewTuple2 = z.infer<
  typeof BigOvenModelRecipeInfoReviewTuple2Schema
>

export const BigOvenModelRecipeInfoTinySchema = z.object({
  ImageURL: z.string().exactOptional(),
  QualityScore: z.int32().exactOptional(),
  RecipeID: z.int32().exactOptional(),
  Servings: z.number().exactOptional(),
  Title: z.string().exactOptional(),
})

export type BigOvenModelRecipeInfoTiny = z.infer<typeof BigOvenModelRecipeInfoTinySchema>

export const BigOvenModelShoppingListLineSchema = z.object({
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

export type BigOvenModelShoppingListLine = z.infer<typeof BigOvenModelShoppingListLineSchema>

export const BigOvenResultSchema = z.object({
  Data: SystemObjectSchema.exactOptional(),
  Message: z.string().exactOptional(),
  StatusCode: z.int32().exactOptional(),
})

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
    'application/json': { schema: API2ControllersWebAPIReviewControllerPostReplyReqSchema },
    'application/x-www-form-urlencoded': {
      schema: API2ControllersWebAPIReviewControllerPostReplyReqSchema,
    },
    'application/xml': { schema: API2ControllersWebAPIReviewControllerPostReplyReqSchema },
    'text/json': { schema: API2ControllersWebAPIReviewControllerPostReplyReqSchema },
    'text/xml': { schema: API2ControllersWebAPIReviewControllerPostReplyReqSchema },
  },
  required: true,
}
export const API2ControllersWebAPIReviewControllerReviewRequestRequestBody = {
  content: {
    'application/json': { schema: API2ControllersWebAPIReviewControllerReviewRequestSchema },
    'application/x-www-form-urlencoded': {
      schema: API2ControllersWebAPIReviewControllerReviewRequestSchema,
    },
    'application/xml': { schema: API2ControllersWebAPIReviewControllerReviewRequestSchema },
    'text/json': { schema: API2ControllersWebAPIReviewControllerReviewRequestSchema },
    'text/xml': { schema: API2ControllersWebAPIReviewControllerReviewRequestSchema },
  },
  required: true,
}
export const BigOvenModelAPIRecipeRequestBody = {
  content: {
    'application/json': { schema: BigOvenModelAPIRecipeSchema },
    'application/x-www-form-urlencoded': { schema: BigOvenModelAPIRecipeSchema },
    'application/xml': { schema: BigOvenModelAPIRecipeSchema },
    'text/json': { schema: BigOvenModelAPIRecipeSchema },
    'text/xml': { schema: BigOvenModelAPIRecipeSchema },
  },
  required: true,
}

export const getCollectionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    test: z.stringbool().exactOptional(),
    sessionForLogging: z.string().exactOptional(),
  }),
  response: BigOvenModelAPI2RecipeSearchResultSchema,
})

export const getCollectionIdMetaHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BigOvenModelAPI2CollectionInfoSchema,
})

export const getCollectionsHandler = defineHandler({
  query: z.object({ test: z.string().exactOptional() }),
  response: z.array(BigOvenModelAPI2CollectionInfoSchema),
})

export const getGrocerylistHandler = defineHandler({ response: BigOvenModelAPI2GroceryListSchema })

export const deleteGrocerylistHandler = defineHandler({ response: SystemObjectSchema })

export const postGrocerylistClearcheckedlinesHandler = defineHandler({
  response: BigOvenModelAPI2GroceryListSchema,
})

export const postGrocerylistDepartmentHandler = defineHandler({
  form: API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  json: API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  response: z.array(API2GroceryListDepartmentResultSchema),
})

export const postGrocerylistItemHandler = defineHandler({
  form: API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  json: API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  response: BigOvenModelShoppingListLineSchema,
})

export const putGrocerylistItemGuidHandler = defineHandler({
  param: z.object({ guid: z.string() }),
  form: z
    .object({
      department: z.string().meta({ description: 'Gets or sets the department.' }).exactOptional(),
      guid: z.string().meta({ description: 'Gets or sets the unique identifier.' }).exactOptional(),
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
  json: API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
  response: SystemObjectSchema,
})

export const deleteGrocerylistItemGuidHandler = defineHandler({
  param: z.object({ guid: z.string() }),
  response: SystemObjectSchema,
})

export const postGrocerylistLineHandler = defineHandler({
  form: API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  json: API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  response: BigOvenModelShoppingListLineSchema,
})

export const postGrocerylistRecipeHandler = defineHandler({
  form: z
    .object({
      markAsPending: z
        .stringbool()
        .meta({ description: 'Gets or sets the mark as pending.' })
        .exactOptional(),
      recipeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  response: SystemObjectSchema,
})

export const postGrocerylistSyncHandler = defineHandler({
  form: z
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
  json: API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  response: SystemObjectSchema,
})

export const postImageAvatarHandler = defineHandler({ response: SystemObjectSchema })

export const getMeHandler = defineHandler({ response: API2ModelsBigOvenUserSchema })

export const putMeHandler = defineHandler({
  form: z
    .object({
      Accounting: z
        .object({
          CreditBalance: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: '' })
            .exactOptional(),
          MemberSince: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
          PremiumExpiryDate: z.iso
            .datetime({ offset: true })
            .meta({ description: '' })
            .exactOptional(),
          UserLevel: z.string().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: '' })
        .exactOptional(),
      BOAuthToken: z
        .string()
        .meta({ description: 'The user-specific authentication token' })
        .exactOptional(),
      LastChangeLogID: z.string().meta({ description: 'Last change log' }).exactOptional(),
      Personal: z
        .object({
          Email: z.string().meta({ description: '' }).exactOptional(),
          Location: z
            .object({
              City: z.string().meta({ description: '' }).exactOptional(),
              Country: z.string().meta({ description: '' }).exactOptional(),
              DMA: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: '' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: 'Personal level info -- email, location, etc.' })
        .exactOptional(),
      Preferences: API2ModelsPreferenceSchema.exactOptional(),
      Profile: z
        .object({
          AboutMe: z.string().meta({ description: '' }).exactOptional(),
          BackgroundUrl: z.string().meta({ description: '' }).exactOptional(),
          Counts: z
            .object({
              AddedCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              FollowersCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              FollowingCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              PrivateRecipeCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              PublicRecipeCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              TotalRecipes: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          FirstName: z.string().meta({ description: '' }).exactOptional(),
          FullName: z.string().meta({ description: '' }).exactOptional(),
          HomeUrl: z.string().meta({ description: '' }).exactOptional(),
          LastName: z.string().meta({ description: '' }).exactOptional(),
          PhotoUrl: z.string().meta({ description: '' }).exactOptional(),
          UserID: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
          UserName: z.string().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: '' })
        .exactOptional(),
    })
    .meta({ description: 'An API2 wrapper object for a user' }),
  json: API2ModelsBigOvenUserSchema,
  response: API2ModelsBigOvenUserSchema,
})

export const putMePersonalHandler = defineHandler({
  form: z
    .object({
      Email: z.string().meta({ description: '' }).exactOptional(),
      Location: z
        .object({
          City: z.string().meta({ description: '' }).exactOptional(),
          Country: z.string().meta({ description: '' }).exactOptional(),
          DMA: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: '' })
        .exactOptional(),
    })
    .meta({ description: 'Personal level info -- email, location, etc.' }),
  json: API2ModelsPersonalSchema,
  response: API2ModelsBigOvenUserSchema,
})

export const putMePreferencesHandler = defineHandler({
  form: API2ModelsPreferenceSchema,
  json: API2ModelsPreferenceSchema,
  response: API2ModelsBigOvenUserSchema,
})

export const getMePreferencesOptionsHandler = defineHandler({
  response: API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
})

export const putMeProfileHandler = defineHandler({
  form: z
    .object({
      AboutMe: z.string().meta({ description: '' }).exactOptional(),
      BackgroundUrl: z.string().meta({ description: '' }).exactOptional(),
      Counts: z
        .object({
          AddedCount: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
          FollowersCount: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: '' })
            .exactOptional(),
          FollowingCount: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: '' })
            .exactOptional(),
          PrivateRecipeCount: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: '' })
            .exactOptional(),
          PublicRecipeCount: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: '' })
            .exactOptional(),
          TotalRecipes: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
        })
        .meta({ description: '' })
        .exactOptional(),
      FirstName: z.string().meta({ description: '' }).exactOptional(),
      FullName: z.string().meta({ description: '' }).exactOptional(),
      HomeUrl: z.string().meta({ description: '' }).exactOptional(),
      LastName: z.string().meta({ description: '' }).exactOptional(),
      PhotoUrl: z.string().meta({ description: '' }).exactOptional(),
      UserID: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
      UserName: z.string().meta({ description: '' }).exactOptional(),
    })
    .meta({ description: '' }),
  json: API2ModelsProfileSchema,
  response: API2ModelsBigOvenUserSchema,
})

export const getMeSkinnyHandler = defineHandler({ response: API2ModelsBigOvenUserSchema })

export const putRecipeHandler = defineHandler({
  form: z.object({
    ActiveMinutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    AdTags: z.string().exactOptional(),
    AdminBoost: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    Description: z.string().exactOptional(),
    FavoriteCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    MedalCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    MenuCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Microcategory: z.string().exactOptional(),
    NotesCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    NutritionInfo: z
      .object({
        CaloriesFromFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Cholesterol: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        CholesterolPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        DietaryFiber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        DietaryFiberPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        MonoFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        PolyFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Potassium: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        PotassiumPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Protein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ProteinPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SatFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SatFatPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SingularYieldUnit: z.string().exactOptional(),
        Sodium: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SodiumPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Sugar: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCarbsPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalFatPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TransFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ReviewCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    VariantOfRecipeID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: BigOvenModelAPIRecipeSchema,
  response: BigOvenModelAPIRecipeSchema,
})

export const postRecipeHandler = defineHandler({
  form: z.object({
    ActiveMinutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    AdTags: z.string().exactOptional(),
    AdminBoost: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    CreationDate: z.iso.datetime({ offset: true }).exactOptional(),
    Cuisine: z.string().exactOptional(),
    Description: z.string().exactOptional(),
    FavoriteCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    MedalCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    MenuCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Microcategory: z.string().exactOptional(),
    NotesCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    NutritionInfo: z
      .object({
        CaloriesFromFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Cholesterol: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        CholesterolPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        DietaryFiber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        DietaryFiberPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        MonoFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        PolyFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Potassium: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        PotassiumPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Protein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ProteinPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SatFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SatFatPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SingularYieldUnit: z.string().exactOptional(),
        Sodium: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        SodiumPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Sugar: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalCarbsPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalFatPct: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TransFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ReviewCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    VariantOfRecipeID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: BigOvenModelAPIRecipeSchema,
  response: BigOvenModelAPIRecipeSchema,
})

export const getRecipeAutocompleteHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getRecipeAutocompleteAllHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(BigOvenModelRecipeInfoTinySchema),
})

export const getRecipeAutocompleteMineHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(BigOvenModelRecipeInfoTinySchema),
})

export const getRecipeCategoriesHandler = defineHandler({
  response: z.array(BigOvenModelRecipeCategorySchema),
})

export const getRecipeGetActiveRecipeHandler = defineHandler({
  query: z.object({ userName: z.string() }),
  response: BigOvenResultSchema,
})

export const postRecipeGetSavedStepHandler = defineHandler({
  query: z.object({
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
  response: z.string(),
})

export const postRecipeGetStepNumberHandler = defineHandler({
  query: z.object({
    userName: z.string(),
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: API2ResultSchema,
})

export const getRecipePhotosPendingHandler = defineHandler({
  response: API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
})

export const postRecipePostStepHandler = defineHandler({
  query: z.object({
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
  response: BigOvenResultSchema,
})

export const putRecipeReviewRepliesReplyIdHandler = defineHandler({
  param: z.object({ replyId: z.string() }),
  form: API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  json: API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  response: BigOvenModelAPIReplySchema,
})

export const deleteRecipeReviewRepliesReplyIdHandler = defineHandler({
  param: z.object({ replyId: z.string() }),
  response: SystemObjectSchema,
})

export const getRecipeReviewReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  response: BigOvenModelAPIReviewSchema,
})

export const putRecipeReviewReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  form: z
    .object({
      ActiveMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: '1, 2, 3, 4, or 5' })
        .exactOptional(),
      TotalMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Payload for reviews' }),
  json: API2ControllersWebAPIReviewControllerReviewRequestSchema,
  response: BigOvenModelAPIReviewSchema,
})

export const getRecipeReviewReviewIdRepliesHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BigOvenModelAPIReplySchema),
})

export const postRecipeReviewReviewIdRepliesHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  form: API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  json: API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  response: BigOvenModelAPIReplySchema,
})

export const postRecipeScanHandler = defineHandler({
  query: z.object({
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
})

export const getRecipeStepsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ prefetch: z.stringbool().exactOptional() }),
  response: BigOvenModelAPI2RecipeSchema,
})

export const getRecipeIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ prefetch: z.stringbool().exactOptional() }),
  response: BigOvenModelAPI2RecipeSchema,
})

export const deleteRecipeIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getRecipeIdZapHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SystemObjectSchema,
})

export const postRecipeRecipeIdFeedbackHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: API2ModelsRecipesFeedbackDTOSchema,
  json: API2ModelsRecipesFeedbackDTOSchema,
  response: SystemObjectSchema,
})

export const postRecipeRecipeIdImageHandler = defineHandler({
  param: z.object({ recipeId: z.string() }),
  query: z.object({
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
  response: SystemObjectSchema,
})

export const getRecipeRecipeIdImagesHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(BigOvenModelAPIImageSchema),
})

export const postRecipeRecipeIdNoteHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z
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
      ID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the identifier.' })
        .exactOptional(),
      Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
      People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
      RecipeID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the recipe identifier.' })
        .exactOptional(),
      UserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the user identifier.' })
        .exactOptional(),
      Variations: z.string().meta({ description: 'Gets or sets the variations.' }).exactOptional(),
    })
    .meta({ description: '' }),
  json: API2ControllersWebAPINoteControllerNoteRequestSchema,
  response: BigOvenModelAPI2RecipeNoteSchema,
})

export const getRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    noteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BigOvenModelAPIRecipeNoteSchema,
})

export const putRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    noteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z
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
      ID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the identifier.' })
        .exactOptional(),
      Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
      People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
      RecipeID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the recipe identifier.' })
        .exactOptional(),
      UserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Gets or sets the user identifier.' })
        .exactOptional(),
      Variations: z.string().meta({ description: 'Gets or sets the variations.' }).exactOptional(),
    })
    .meta({ description: '' }),
  json: API2ControllersWebAPINoteControllerNoteRequestSchema,
  response: BigOvenModelAPIRecipeNoteSchema,
})

export const deleteRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    noteId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SystemObjectSchema,
})

export const getRecipeRecipeIdNotesHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: BigOvenModelAPIRecipeNoteListSchema,
})

export const getRecipeRecipeIdPhotosHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
})

export const getRecipeRecipeIdRelatedHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: BigOvenModelAPI2RecipeSearchResultSchema,
})

export const getRecipeRecipeIdReviewHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BigOvenModelAPIReviewSchema,
})

export const postRecipeRecipeIdReviewHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z
    .object({
      ActiveMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: '1, 2, 3, 4, or 5' })
        .exactOptional(),
      TotalMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Payload for reviews' }),
  json: API2ControllersWebAPIReviewControllerReviewRequestSchema,
  response: SystemObjectSchema,
})

export const getRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: z.object({
    reviewId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BigOvenModelAPIReviewSchema,
})

export const putRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: z.object({
    reviewId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z
    .object({
      ActiveMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Comment: z.string().exactOptional(),
      GUID: z.string().exactOptional(),
      MakeAgain: z.string().exactOptional(),
      ParentID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      StarRating: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      TotalMinutes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
    }),
  json: API2ControllersWebAPIReviewControllerReviewRequestLegacySchema,
  response: BigOvenModelAPIReviewSchema,
})

export const deleteRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    reviewId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: SystemObjectSchema,
})

export const getRecipeRecipeIdReviewsHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BigOvenModelAPIReviewSchema),
})

export const getRecipeRecipeIdScansHandler = defineHandler({
  param: z.object({
    recipeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(BigOvenModelAPIImageSchema),
})

export const getRecipesHandler = defineHandler({
  query: z.object({
    any_kw: z.string().exactOptional(),
    folder: z.string().exactOptional(),
    coll: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    title_kw: z.string().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    username: z.string().exactOptional(),
    token: z.string().exactOptional(),
    photos: z.stringbool().exactOptional(),
    boostmine: z.stringbool().exactOptional(),
    include_cat: z.string().exactOptional(),
    exclude_cat: z.string().exactOptional(),
    include_primarycat: z.string().exactOptional(),
    exclude_primarycat: z.string().exactOptional(),
    include_ing: z.string().exactOptional(),
    exclude_ing: z.string().exactOptional(),
    cuisine: z.string().exactOptional(),
    db: z.string().exactOptional(),
    userset: z.string().exactOptional(),
    servingsMin: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    totalMins: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    maxIngredients: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    minIngredients: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    vtn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    vgn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    chs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    glf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ntf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    dyf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sff: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    slf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    tnf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    wmf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rmf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cps: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    champion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    synonyms: z.stringbool().exactOptional(),
  }),
  response: BigOvenModelAPI2RecipeSearchResultSchema,
})

export const getRecipesRandomHandler = defineHandler({ response: BigOvenModelAPIRecipeSchema })

export const getRecipesRavesHandler = defineHandler({
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BigOvenModelRecipeInfoReviewTuple2Schema),
})

export const getRecipesRecentviewsHandler = defineHandler({
  query: z.object({
    pg: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rpp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BigOvenModelRecipeInfoDateTuple2Schema),
})

export const getRecipesTop25randomHandler = defineHandler({
  query: z.object({
    any_kw: z.string().exactOptional(),
    folder: z.string().exactOptional(),
    coll: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    title_kw: z.string().exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    username: z.string().exactOptional(),
    token: z.string().exactOptional(),
    photos: z.stringbool().exactOptional(),
    boostmine: z.stringbool().exactOptional(),
    include_cat: z.string().exactOptional(),
    exclude_cat: z.string().exactOptional(),
    include_primarycat: z.string().exactOptional(),
    exclude_primarycat: z.string().exactOptional(),
    include_ing: z.string().exactOptional(),
    exclude_ing: z.string().exactOptional(),
    cuisine: z.string().exactOptional(),
    db: z.string().exactOptional(),
    userset: z.string().exactOptional(),
    servingsMin: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    totalMins: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    maxIngredients: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    minIngredients: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    vtn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    vgn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    chs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    glf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ntf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    dyf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sff: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    slf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    tnf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    wmf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    rmf: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cps: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    champion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    synonyms: z.stringbool().exactOptional(),
  }),
  response: BigOvenModelAPI2RecipeSearchResultSchema,
})

export const getRecipesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ prefetch: z.stringbool().exactOptional() }),
  response: API2ModelsRecipesRecipeResponseSchema,
})
