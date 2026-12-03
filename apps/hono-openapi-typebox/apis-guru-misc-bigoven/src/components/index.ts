import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = Type.Object(
  { items: Type.Optional(Type.String({ description: 'Gets or sets the items.' })) },
  { ref: 'API2.Controllers.WebAPI.GroceryListController.DepartmentModel', description: '' },
)

export type API2ControllersWebAPIGroceryListControllerDepartmentModel = Static<
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema =
  Type.Object(
    { text: Type.Optional(Type.String({ description: 'Gets or sets the text.' })) },
    {
      ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListAddLineRequest',
      description: '',
    },
  )

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest = Static<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema =
  Type.Object(
    {
      markAsPending: Type.Optional(
        Type.Boolean({ description: 'Gets or sets the mark as pending.' }),
      ),
      recipeId: Type.Optional(Type.Integer({ description: 'Gets or sets the recipe identifier.' })),
      scale: Type.Optional(Type.Number({ description: 'Gets or sets the scale.' })),
    },
    {
      ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListRecipeRequest',
      description: '',
    },
  )

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest = Static<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema
>

export const BigOvenModelAPIGroceryItemSchema = Type.Object(
  {
    BigOvenObject: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Department: Type.Optional(Type.String()),
    DisplayQuantity: Type.Optional(Type.String()),
    GUID: Type.Optional(Type.String()),
    IsChecked: Type.Optional(Type.Boolean()),
    ItemID: Type.Optional(Type.Integer()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    LocalStatus: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Notes: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    ThirdPartyURL: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.Grocery.Item' },
)

export type BigOvenModelAPIGroceryItem = Static<typeof BigOvenModelAPIGroceryItemSchema>

export const BigOvenModelAPIUserInfoSchema = Type.Object(
  {
    FirstName: Type.Optional(Type.String()),
    ImageUrl48: Type.Optional(Type.String()),
    IsKitchenHelper: Type.Optional(Type.Boolean()),
    IsPremium: Type.Optional(Type.Boolean()),
    IsUsingRecurly: Type.Optional(Type.Boolean()),
    LastName: Type.Optional(Type.String()),
    MemberSince: Type.Optional(Type.String({ format: 'date-time' })),
    PhotoUrl: Type.Optional(Type.String()),
    PhotoUrl48: Type.Optional(Type.String({ readOnly: true })),
    PremiumExpiryDate: Type.Optional(Type.String({ format: 'date-time' })),
    UserID: Type.Optional(Type.Integer()),
    UserName: Type.Optional(Type.String()),
    WebUrl: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'BigOven.Model.API.UserInfo' },
)

export type BigOvenModelAPIUserInfo = Static<typeof BigOvenModelAPIUserInfoSchema>

export const BigOvenModelAPIRecipeInfoSchema = Type.Object(
  {
    BookmarkURL: Type.Optional(Type.String()),
    Category: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Cuisine: Type.Optional(Type.String()),
    HasVideos: Type.Optional(Type.Boolean()),
    HeroPhotoUrl: Type.Optional(Type.String()),
    HideFromPublicSearch: Type.Optional(Type.Boolean()),
    ImageURL: Type.Optional(Type.String()),
    ImageURL120: Type.Optional(Type.String()),
    IsBookmark: Type.Optional(Type.Boolean()),
    IsPrivate: Type.Optional(Type.Boolean()),
    MaxImageSquare: Type.Optional(Type.Integer()),
    Microcategory: Type.Optional(Type.String()),
    Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
    QualityScore: Type.Optional(Type.Number()),
    RecipeID: Type.Optional(Type.Integer()),
    ReviewCount: Type.Optional(Type.Integer()),
    StarRating: Type.Optional(Type.Number()),
    StarRatingIMG: Type.Optional(Type.String()),
    Subcategory: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    TotalTries: Type.Optional(Type.Integer()),
    WebURL: Type.Optional(Type.String()),
    YieldNumber: Type.Optional(Type.Number()),
  },
  { ref: 'BigOven.Model.API.RecipeInfo' },
)

export type BigOvenModelAPIRecipeInfo = Static<typeof BigOvenModelAPIRecipeInfoSchema>

export const BigOvenModelAPIGroceryGroceryListSchema = Type.Object(
  {
    Items: Type.Optional(Type.Array(BigOvenModelAPIGroceryItemSchema)),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    Recipes: Type.Optional(Type.Array(BigOvenModelAPIRecipeInfoSchema)),
    VersionGuid: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.Grocery.GroceryList' },
)

export type BigOvenModelAPIGroceryGroceryList = Static<
  typeof BigOvenModelAPIGroceryGroceryListSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema =
  Type.Object(
    {
      list: Type.Optional(BigOvenModelAPIGroceryGroceryListSchema),
      since: Type.Optional(Type.String({ description: 'Gets or sets the since.' })),
    },
    {
      ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListSyncRequest',
      description: '',
    },
  )

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest = Static<
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema =
  Type.Object(
    {
      department: Type.Optional(Type.String({ description: 'Gets or sets the department.' })),
      name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
      notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
      quantity: Type.Optional(Type.String({ description: 'Gets or sets the quantity.' })),
      unit: Type.Optional(Type.String({ description: 'Gets or sets the unit.' })),
    },
    {
      ref: 'API2.Controllers.WebAPI.GroceryListController.PostToGroceryListRecipeRequest',
      description: '',
    },
  )

export type API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest = Static<
  typeof API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema
>

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema = Type.Object(
  {
    department: Type.Optional(Type.String({ description: 'Gets or sets the department.' })),
    guid: Type.Optional(Type.String({ description: 'Gets or sets the unique identifier.' })),
    ischecked: Type.Optional(Type.Boolean({ description: 'Gets or sets the ischecked.' })),
    name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
    notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
    quantity: Type.Optional(Type.String({ description: 'Gets or sets the quantity.' })),
    unit: Type.Optional(Type.String({ description: 'Gets or sets the unit.' })),
  },
  { ref: 'API2.Controllers.WebAPI.GroceryListController.UpdateItemByGuidRequest', description: '' },
)

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest = Static<
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema
>

export const BigOvenModelAPI2UserInfoTinyxSchema = Type.Object(
  {
    FirstName: Type.Optional(Type.String()),
    LastName: Type.Optional(Type.String()),
    PhotoUrl: Type.Optional(Type.String()),
    UserID: Type.Optional(Type.Integer()),
    UserName: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.UserInfoTinyx' },
)

export type BigOvenModelAPI2UserInfoTinyx = Static<typeof BigOvenModelAPI2UserInfoTinyxSchema>

export const BigOvenModelAPI2PhotoSchema = Type.Object(
  {
    Caption: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String()),
    ImageID: Type.Optional(Type.Integer()),
    IsPrimary: Type.Optional(Type.Boolean()),
    MaxImageSquare: Type.Optional(Type.Integer()),
    PhotoUrl: Type.Optional(Type.String()),
    Poster: Type.Optional(BigOvenModelAPI2UserInfoTinyxSchema),
  },
  { ref: 'BigOven.Model.API2.Photo' },
)

export type BigOvenModelAPI2Photo = Static<typeof BigOvenModelAPI2PhotoSchema>

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = Type.Object(
  {
    ResultCount: Type.Optional(Type.Integer({ description: 'Gets or sets the result count.' })),
    Results: Type.Optional(
      Type.Array(BigOvenModelAPI2PhotoSchema, { description: 'Gets or sets the results.' }),
    ),
  },
  { ref: 'API2.Controllers.WebAPI.ImagesController.RecipePhotosResponse', description: '' },
)

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse = Static<
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema
>

export const API2ControllersWebAPIMeControllerOptionSchema = Type.Object(
  {
    Description: Type.Optional(Type.String({ description: 'Gets or sets the description.' })),
    Key: Type.Optional(Type.String({ description: 'Gets or sets the key.' })),
  },
  { ref: 'API2.Controllers.WebAPI.MeController.Option', description: '' },
)

export type API2ControllersWebAPIMeControllerOption = Static<
  typeof API2ControllersWebAPIMeControllerOptionSchema
>

export const API2ControllersWebAPIMeControllerEatingStyleSchema = Type.Object(
  {
    Options: Type.Optional(
      Type.Array(API2ControllersWebAPIMeControllerOptionSchema, {
        description: 'Gets or sets the options.',
      }),
    ),
  },
  { ref: 'API2.Controllers.WebAPI.MeController.EatingStyle', description: '' },
)

export type API2ControllersWebAPIMeControllerEatingStyle = Static<
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema
>

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = Type.Object(
  { EatingStyle: Type.Optional(API2ControllersWebAPIMeControllerEatingStyleSchema) },
  { ref: 'API2.Controllers.WebAPI.MeController.PreferenceOptions', description: '' },
)

export type API2ControllersWebAPIMeControllerPreferenceOptions = Static<
  typeof API2ControllersWebAPIMeControllerPreferenceOptionsSchema
>

export const API2ControllersWebAPINoteControllerNoteRequestSchema = Type.Object(
  {
    CreationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the creation date.' }),
    ),
    Date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Gets or sets the date.' }),
    ),
    DateDT: Type.Optional(Type.String({ description: 'Gets or sets the date dt.' })),
    GUID: Type.Optional(Type.String({ description: 'Gets or sets the unique identifier.' })),
    ID: Type.Optional(Type.Integer({ description: 'Gets or sets the identifier.' })),
    Notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
    People: Type.Optional(Type.String({ description: 'Gets or sets the people.' })),
    RecipeID: Type.Optional(Type.Integer({ description: 'Gets or sets the recipe identifier.' })),
    UserID: Type.Optional(Type.Integer({ description: 'Gets or sets the user identifier.' })),
    Variations: Type.Optional(Type.String({ description: 'Gets or sets the variations.' })),
  },
  { ref: 'API2.Controllers.WebAPI.NoteController.NoteRequest', description: '' },
)

export type API2ControllersWebAPINoteControllerNoteRequest = Static<
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema
>

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.String({
        description:
          'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
      }),
    ),
  },
  {
    ref: 'API2.Controllers.WebAPI.ReviewController.PostReplyReq',
    description: 'Reply request parameters',
  },
)

export type API2ControllersWebAPIReviewControllerPostReplyReq = Static<
  typeof API2ControllersWebAPIReviewControllerPostReplyReqSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = Type.Object(
  {
    ActiveMinutes: Type.Optional(
      Type.Integer({
        description:
          'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
      }),
    ),
    Comment: Type.Optional(Type.String({ description: 'The notes' })),
    MakeAgain: Type.Optional(Type.String({ description: '"yes" or "no"' })),
    StarRating: Type.Optional(Type.Integer({ description: '1, 2, 3, 4, or 5' })),
    TotalMinutes: Type.Optional(
      Type.Integer({
        description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
      }),
    ),
  },
  {
    ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequest',
    description: 'Payload for reviews',
  },
)

export type API2ControllersWebAPIReviewControllerReviewRequest = Static<
  typeof API2ControllersWebAPIReviewControllerReviewRequestSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = Type.Object(
  {
    ActiveMinutes: Type.Optional(Type.Integer()),
    Comment: Type.Optional(Type.String()),
    GUID: Type.Optional(Type.String()),
    MakeAgain: Type.Optional(Type.String()),
    ParentID: Type.Optional(Type.Integer()),
    StarRating: Type.Optional(Type.Integer()),
    TotalMinutes: Type.Optional(Type.Integer()),
  },
  {
    ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequestLegacy',
    description:
      'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
  },
)

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy = Static<
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema
>

export const API2GroceryListDepartmentResultSchema = Type.Object(
  {
    dept: Type.Optional(Type.String({ description: 'Gets or sets the dept.' })),
    item: Type.Optional(Type.String({ description: 'Gets or sets the item.' })),
  },
  { ref: 'API2.GroceryListDepartmentResult', description: '' },
)

export type API2GroceryListDepartmentResult = Static<typeof API2GroceryListDepartmentResultSchema>

export const API2ModelsAccountingSchema = Type.Object(
  {
    CreditBalance: Type.Optional(Type.Integer({ description: '' })),
    MemberSince: Type.Optional(Type.String({ format: 'date-time', description: '' })),
    PremiumExpiryDate: Type.Optional(Type.String({ format: 'date-time', description: '' })),
    UserLevel: Type.Optional(Type.String({ description: '' })),
  },
  { ref: 'API2.Models.Accounting', description: '' },
)

export type API2ModelsAccounting = Static<typeof API2ModelsAccountingSchema>

export const API2ModelsLocationSchema = Type.Object(
  {
    City: Type.Optional(Type.String({ description: '' })),
    Country: Type.Optional(Type.String({ description: '' })),
    DMA: Type.Optional(Type.Integer({ description: '' })),
  },
  { ref: 'API2.Models.Location', description: '' },
)

export type API2ModelsLocation = Static<typeof API2ModelsLocationSchema>

export const API2ModelsPersonalSchema = Type.Object(
  {
    Email: Type.Optional(Type.String({ description: '' })),
    Location: Type.Optional(API2ModelsLocationSchema),
  },
  { ref: 'API2.Models.Personal', description: 'Personal level info -- email, location, etc.' },
)

export type API2ModelsPersonal = Static<typeof API2ModelsPersonalSchema>

export const API2ModelsPreferenceSchema = Type.Object(
  { EatingStyle: Type.Optional(Type.String({ description: '' })) },
  { ref: 'API2.Models.Preference', description: '' },
)

export type API2ModelsPreference = Static<typeof API2ModelsPreferenceSchema>

export const API2ModelsCountsSchema = Type.Object(
  {
    AddedCount: Type.Optional(Type.Integer({ description: '' })),
    FollowersCount: Type.Optional(Type.Integer({ description: '' })),
    FollowingCount: Type.Optional(Type.Integer({ description: '' })),
    PrivateRecipeCount: Type.Optional(Type.Integer({ description: '' })),
    PublicRecipeCount: Type.Optional(Type.Integer({ description: '' })),
    TotalRecipes: Type.Optional(Type.Integer({ description: '' })),
  },
  { ref: 'API2.Models.Counts', description: '' },
)

export type API2ModelsCounts = Static<typeof API2ModelsCountsSchema>

export const API2ModelsProfileSchema = Type.Object(
  {
    AboutMe: Type.Optional(Type.String({ description: '' })),
    BackgroundUrl: Type.Optional(Type.String({ description: '' })),
    Counts: Type.Optional(API2ModelsCountsSchema),
    FirstName: Type.Optional(Type.String({ description: '' })),
    FullName: Type.Optional(Type.String({ description: '' })),
    HomeUrl: Type.Optional(Type.String({ description: '' })),
    LastName: Type.Optional(Type.String({ description: '' })),
    PhotoUrl: Type.Optional(Type.String({ description: '' })),
    UserID: Type.Optional(Type.Integer({ description: '' })),
    UserName: Type.Optional(Type.String({ description: '' })),
  },
  { ref: 'API2.Models.Profile', description: '' },
)

export type API2ModelsProfile = Static<typeof API2ModelsProfileSchema>

export const API2ModelsBigOvenUserSchema = Type.Object(
  {
    Accounting: Type.Optional(API2ModelsAccountingSchema),
    BOAuthToken: Type.Optional(
      Type.String({ description: 'The user-specific authentication token' }),
    ),
    LastChangeLogID: Type.Optional(Type.String({ description: 'Last change log' })),
    Personal: Type.Optional(API2ModelsPersonalSchema),
    Preferences: Type.Optional(API2ModelsPreferenceSchema),
    Profile: Type.Optional(API2ModelsProfileSchema),
  },
  { ref: 'API2.Models.BigOvenUser', description: 'An API2 wrapper object for a user' },
)

export type API2ModelsBigOvenUser = Static<typeof API2ModelsBigOvenUserSchema>

export const API2ModelsRecipesFeedbackDTOSchema = Type.Object(
  { feedback: Type.Optional(Type.String()) },
  { ref: 'API2.Models.Recipes.FeedbackDTO' },
)

export type API2ModelsRecipesFeedbackDTO = Static<typeof API2ModelsRecipesFeedbackDTOSchema>

export const BigOvenModelAPIIngredientInfoSchema = Type.Object(
  {
    Department: Type.Optional(Type.String()),
    MasterIngredientID: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    UsuallyOnHand: Type.Optional(Type.Boolean()),
  },
  { ref: 'BigOven.Model.API.IngredientInfo' },
)

export type BigOvenModelAPIIngredientInfo = Static<typeof BigOvenModelAPIIngredientInfoSchema>

export const BigOvenModelAPIIngredientSchema = Type.Object(
  {
    DisplayIndex: Type.Optional(Type.Integer()),
    DisplayQuantity: Type.Optional(Type.String()),
    HTMLName: Type.Optional(Type.String()),
    IngredientID: Type.Optional(Type.Integer()),
    IngredientInfo: Type.Optional(BigOvenModelAPIIngredientInfoSchema),
    IsHeading: Type.Optional(Type.Boolean()),
    IsLinked: Type.Optional(Type.Boolean()),
    MetricDisplayQuantity: Type.Optional(Type.String()),
    MetricQuantity: Type.Optional(Type.Number()),
    MetricUnit: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    PreparationNotes: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    Unit: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.Ingredient' },
)

export type BigOvenModelAPIIngredient = Static<typeof BigOvenModelAPIIngredientSchema>

export const BigOvenModelAPINutritionInfoSchema = Type.Object(
  {
    CaloriesFromFat: Type.Optional(Type.Number()),
    Cholesterol: Type.Optional(Type.Number()),
    CholesterolPct: Type.Optional(Type.Number()),
    DietaryFiber: Type.Optional(Type.Number()),
    DietaryFiberPct: Type.Optional(Type.Number()),
    MonoFat: Type.Optional(Type.Number()),
    PolyFat: Type.Optional(Type.Number()),
    Potassium: Type.Optional(Type.Number()),
    PotassiumPct: Type.Optional(Type.Number()),
    Protein: Type.Optional(Type.Number()),
    ProteinPct: Type.Optional(Type.Number()),
    SatFat: Type.Optional(Type.Number()),
    SatFatPct: Type.Optional(Type.Number()),
    SingularYieldUnit: Type.Optional(Type.String()),
    Sodium: Type.Optional(Type.Number()),
    SodiumPct: Type.Optional(Type.Number()),
    Sugar: Type.Optional(Type.Number()),
    TotalCalories: Type.Optional(Type.Number()),
    TotalCarbs: Type.Optional(Type.Number()),
    TotalCarbsPct: Type.Optional(Type.Number()),
    TotalFat: Type.Optional(Type.Number()),
    TotalFatPct: Type.Optional(Type.Number()),
    TransFat: Type.Optional(Type.Number()),
  },
  { ref: 'BigOven.Model.API.NutritionInfo' },
)

export type BigOvenModelAPINutritionInfo = Static<typeof BigOvenModelAPINutritionInfoSchema>

export const BigOvenModelInstructionStepSchema = Type.Object(
  {
    EndGantt: Type.Optional(Type.Integer()),
    StartGantt: Type.Optional(Type.Integer()),
    Text: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.InstructionStep' },
)

export type BigOvenModelInstructionStep = Static<typeof BigOvenModelInstructionStepSchema>

export const API2ModelsRecipesRecipeVideoResponseSchema = Type.Object(
  {
    InsertedOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Gets or sets the date the video was added.',
      }),
    ),
    IsPrimaryVideo: Type.Optional(
      Type.Boolean({
        description:
          'Gets or sets a value indicating whether the video is the primary video of the recipe.',
      }),
    ),
    MediaId: Type.Optional(Type.String({ description: 'Gets or sets the JWPlayer media id.' })),
    VidId: Type.Optional(Type.Integer({ description: 'Gets or sets the video id.' })),
  },
  {
    ref: 'API2.Models.Recipes.RecipeVideoResponse',
    description: 'DTO used to return the details of a recipe video',
  },
)

export type API2ModelsRecipesRecipeVideoResponse = Static<
  typeof API2ModelsRecipesRecipeVideoResponseSchema
>

export const API2ModelsRecipesRecipeResponseSchema = Type.Object(
  {
    ActiveMinutes: Type.Optional(Type.Integer()),
    AdTags: Type.Optional(Type.String()),
    AdminBoost: Type.Optional(Type.Integer()),
    AllCategoriesText: Type.Optional(Type.String()),
    BookmarkImageURL: Type.Optional(Type.String()),
    BookmarkSiteLogo: Type.Optional(Type.String()),
    BookmarkURL: Type.Optional(Type.String()),
    Category: Type.Optional(Type.String()),
    Collection: Type.Optional(Type.String()),
    CollectionID: Type.Optional(Type.Integer()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Cuisine: Type.Optional(Type.String()),
    Description: Type.Optional(Type.String()),
    FavoriteCount: Type.Optional(Type.Integer()),
    ImageSquares: Type.Optional(Type.Array(Type.Integer())),
    ImageURL: Type.Optional(Type.String()),
    Ingredients: Type.Optional(Type.Array(BigOvenModelAPIIngredientSchema)),
    IngredientsTextBlock: Type.Optional(Type.String()),
    Instructions: Type.Optional(Type.String()),
    IsBookmark: Type.Optional(Type.Boolean()),
    IsPrivate: Type.Optional(Type.Boolean()),
    IsRecipeScan: Type.Optional(Type.Boolean()),
    IsSponsored: Type.Optional(Type.Boolean()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    MaxImageSquare: Type.Optional(Type.Integer()),
    MedalCount: Type.Optional(Type.Integer()),
    MenuCount: Type.Optional(Type.Integer()),
    Microcategory: Type.Optional(Type.String()),
    NotesCount: Type.Optional(Type.Integer()),
    NutritionInfo: Type.Optional(BigOvenModelAPINutritionInfoSchema),
    PhotoUrl: Type.Optional(Type.String()),
    Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
    PrimaryIngredient: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    ReviewCount: Type.Optional(Type.Integer()),
    StarRating: Type.Optional(Type.Number()),
    Steps: Type.Optional(Type.Array(BigOvenModelInstructionStepSchema)),
    Subcategory: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    TotalMinutes: Type.Optional(Type.Integer()),
    VariantOfRecipeID: Type.Optional(Type.Integer()),
    VerifiedByClass: Type.Optional(Type.String()),
    VerifiedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    Videos: Type.Optional(
      Type.Array(API2ModelsRecipesRecipeVideoResponseSchema, {
        description:
          'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
      }),
    ),
    WebURL: Type.Optional(Type.String()),
    YieldNumber: Type.Optional(Type.Number()),
    YieldUnit: Type.Optional(Type.String()),
  },
  {
    ref: 'API2.Models.Recipes.RecipeResponse',
    description: 'DTO used to return a recipe with videos',
  },
)

export type API2ModelsRecipesRecipeResponse = Static<typeof API2ModelsRecipesRecipeResponseSchema>

export const SystemObjectSchema = Type.Object({}, { ref: 'System.Object' })

export type SystemObject = Static<typeof SystemObjectSchema>

export const API2ResultSchema = Type.Object(
  {
    Data: Type.Optional(SystemObjectSchema),
    Message: Type.Optional(Type.String()),
    StatusCode: Type.Optional(Type.Integer()),
  },
  { ref: 'API2.Result' },
)

export type API2Result = Static<typeof API2ResultSchema>

export const BigOvenModelAPIImageSchema = Type.Object(
  {
    Caption: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String()),
    ImageID: Type.Optional(Type.Integer()),
    ImageSquares: Type.Optional(Type.Array(Type.Integer())),
    ImageURL: Type.Optional(Type.String()),
    ImageURL120: Type.Optional(Type.String()),
    ImageURL128: Type.Optional(Type.String()),
    ImageURL200: Type.Optional(Type.String()),
    ImageURL256: Type.Optional(Type.String()),
    ImageURL48: Type.Optional(Type.String()),
    ImageURL64: Type.Optional(Type.String()),
    IsPrimary: Type.Optional(Type.Boolean()),
    MaxImageSquare: Type.Optional(Type.Integer()),
    Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
  },
  { ref: 'BigOven.Model.API.Image' },
)

export type BigOvenModelAPIImage = Static<typeof BigOvenModelAPIImageSchema>

export const BigOvenModelAPIRecipeSchema = Type.Object(
  {
    ActiveMinutes: Type.Optional(Type.Integer()),
    AdTags: Type.Optional(Type.String()),
    AdminBoost: Type.Optional(Type.Integer()),
    AllCategoriesText: Type.Optional(Type.String()),
    BookmarkImageURL: Type.Optional(Type.String()),
    BookmarkSiteLogo: Type.Optional(Type.String()),
    BookmarkURL: Type.Optional(Type.String()),
    Category: Type.Optional(Type.String()),
    Collection: Type.Optional(Type.String()),
    CollectionID: Type.Optional(Type.Integer()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Cuisine: Type.Optional(Type.String()),
    Description: Type.Optional(Type.String()),
    FavoriteCount: Type.Optional(Type.Integer()),
    HeroPhotoUrl: Type.Optional(Type.String()),
    ImageSquares: Type.Optional(Type.Array(Type.Integer())),
    ImageURL: Type.Optional(Type.String()),
    Ingredients: Type.Optional(Type.Array(BigOvenModelAPIIngredientSchema)),
    IngredientsTextBlock: Type.Optional(Type.String()),
    Instructions: Type.Optional(Type.String()),
    IsBookmark: Type.Optional(Type.Boolean()),
    IsPrivate: Type.Optional(Type.Boolean()),
    IsRecipeScan: Type.Optional(Type.Boolean()),
    IsSponsored: Type.Optional(Type.Boolean()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    MaxImageSquare: Type.Optional(Type.Integer()),
    MedalCount: Type.Optional(Type.Integer()),
    MenuCount: Type.Optional(Type.Integer()),
    Microcategory: Type.Optional(Type.String()),
    NotesCount: Type.Optional(Type.Integer()),
    NutritionInfo: Type.Optional(BigOvenModelAPINutritionInfoSchema),
    Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
    PrimaryIngredient: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    ReviewCount: Type.Optional(Type.Integer()),
    StarRating: Type.Optional(Type.Number()),
    Subcategory: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    TotalMinutes: Type.Optional(Type.Integer()),
    VariantOfRecipeID: Type.Optional(Type.Integer()),
    VerifiedByClass: Type.Optional(Type.String()),
    VerifiedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    WebURL: Type.Optional(Type.String()),
    YieldNumber: Type.Optional(Type.Number()),
    YieldUnit: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.Recipe' },
)

export type BigOvenModelAPIRecipe = Static<typeof BigOvenModelAPIRecipeSchema>

export const BigOvenModelAPIRecipeNoteSchema = Type.Object(
  {
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Date: Type.Optional(Type.String()),
    DateDT: Type.Optional(Type.String({ format: 'date-time' })),
    GUID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.Integer()),
    Notes: Type.Optional(Type.String()),
    People: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    UserID: Type.Optional(Type.Integer()),
    Variations: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.RecipeNote' },
)

export type BigOvenModelAPIRecipeNote = Static<typeof BigOvenModelAPIRecipeNoteSchema>

export const BigOvenModelAPIRecipeNoteListSchema = Type.Object(
  {
    ResultCount: Type.Optional(Type.Integer()),
    Results: Type.Optional(Type.Array(BigOvenModelAPIRecipeNoteSchema)),
  },
  { ref: 'BigOven.Model.API.RecipeNoteList' },
)

export type BigOvenModelAPIRecipeNoteList = Static<typeof BigOvenModelAPIRecipeNoteListSchema>

export const BigOvenModelAPIUserInfoTinySchema = Type.Object(
  {
    FirstName: Type.Optional(Type.String()),
    LastName: Type.Optional(Type.String()),
    PhotoUrl: Type.Optional(Type.String()),
    UserID: Type.Optional(Type.Integer()),
    UserName: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.UserInfoTiny' },
)

export type BigOvenModelAPIUserInfoTiny = Static<typeof BigOvenModelAPIUserInfoTinySchema>

export const BigOvenModelAPIReplySchema = Type.Object(
  {
    Comment: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    ID: Type.Optional(Type.String()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    Poster: Type.Optional(BigOvenModelAPIUserInfoTinySchema),
    ReviewID: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API.Reply' },
)

export type BigOvenModelAPIReply = Static<typeof BigOvenModelAPIReplySchema>

export const BigOvenModelAPIReviewSchema = Type.Cyclic(
  {
    BigOvenModelAPIReviewSchema: Type.Object({
      ActiveMinutes: Type.Optional(Type.Integer()),
      Comment: Type.Optional(Type.String()),
      CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
      FeaturedReply: Type.Optional(BigOvenModelAPIReplySchema),
      GUID: Type.Optional(Type.String()),
      ID: Type.Optional(Type.String()),
      LastModified: Type.Optional(Type.String({ format: 'date-time' })),
      ParentID: Type.Optional(Type.Integer()),
      Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
      Replies: Type.Optional(Type.Array(Type.Ref('BigOvenModelAPIReviewSchema'))),
      ReplyCount: Type.Optional(Type.Integer()),
      ReviewID: Type.Optional(Type.Integer()),
      StarRating: Type.Optional(Type.Number()),
      TotalMinutes: Type.Optional(Type.Integer()),
    }),
  },
  'BigOvenModelAPIReviewSchema',
  { ref: 'BigOven.Model.API.Review' },
)

export type BigOvenModelAPIReview = Static<typeof BigOvenModelAPIReviewSchema>

export const BigOvenModelAPI2RecipeInfoxSchema = Type.Object(
  {
    Category: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Cuisine: Type.Optional(Type.String()),
    HasVideos: Type.Optional(Type.Boolean()),
    IsBookmark: Type.Optional(Type.Boolean()),
    IsPrivate: Type.Optional(Type.Boolean()),
    IsRecipeScan: Type.Optional(Type.Boolean()),
    Microcategory: Type.Optional(Type.String()),
    PhotoUrl: Type.Optional(Type.String()),
    Poster: Type.Optional(BigOvenModelAPI2UserInfoTinyxSchema),
    RecipeID: Type.Optional(Type.Integer()),
    ReviewCount: Type.Optional(Type.Integer()),
    Servings: Type.Optional(Type.Number()),
    StarRating: Type.Optional(Type.Number()),
    Subcategory: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    TotalTries: Type.Optional(Type.Integer()),
    WebURL: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.RecipeInfox' },
)

export type BigOvenModelAPI2RecipeInfox = Static<typeof BigOvenModelAPI2RecipeInfoxSchema>

export const BigOvenModelAPI2CollectionInfoSchema = Type.Object(
  {
    Description: Type.Optional(Type.String()),
    ID: Type.Optional(Type.Integer()),
    IsFiltered: Type.Optional(Type.Boolean()),
    IsSponsored: Type.Optional(Type.Boolean()),
    MobileUrl: Type.Optional(Type.String()),
    PRO: Type.Optional(Type.Boolean()),
    PhotoUrl: Type.Optional(Type.String()),
    Results: Type.Optional(Type.Array(BigOvenModelAPI2RecipeInfoxSchema)),
    Title: Type.Optional(Type.String()),
    Token: Type.Optional(Type.String()),
    WebUrl: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.CollectionInfo' },
)

export type BigOvenModelAPI2CollectionInfo = Static<typeof BigOvenModelAPI2CollectionInfoSchema>

export const BigOvenModelAPI2GroceryListSchema = Type.Object(
  {
    Items: Type.Optional(Type.Array(BigOvenModelAPIGroceryItemSchema)),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    Recipes: Type.Optional(Type.Array(BigOvenModelAPI2RecipeInfoxSchema)),
    VersionGuid: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.GroceryList' },
)

export type BigOvenModelAPI2GroceryList = Static<typeof BigOvenModelAPI2GroceryListSchema>

export const BigOvenModelAPI2RecipeSchema = Type.Object(
  {
    ActiveMinutes: Type.Optional(Type.Integer()),
    AdTags: Type.Optional(Type.String()),
    AdminBoost: Type.Optional(Type.Integer()),
    AllCategoriesText: Type.Optional(Type.String()),
    BookmarkImageURL: Type.Optional(Type.String()),
    BookmarkSiteLogo: Type.Optional(Type.String()),
    BookmarkURL: Type.Optional(Type.String()),
    Category: Type.Optional(Type.String()),
    Collection: Type.Optional(Type.String()),
    CollectionID: Type.Optional(Type.Integer()),
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Cuisine: Type.Optional(Type.String()),
    Description: Type.Optional(Type.String()),
    FavoriteCount: Type.Optional(Type.Integer()),
    ImageSquares: Type.Optional(Type.Array(Type.Integer())),
    ImageURL: Type.Optional(Type.String()),
    Ingredients: Type.Optional(Type.Array(BigOvenModelAPIIngredientSchema)),
    IngredientsTextBlock: Type.Optional(Type.String()),
    Instructions: Type.Optional(Type.String()),
    IsBookmark: Type.Optional(Type.Boolean()),
    IsPrivate: Type.Optional(Type.Boolean()),
    IsRecipeScan: Type.Optional(Type.Boolean()),
    IsSponsored: Type.Optional(Type.Boolean()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    MaxImageSquare: Type.Optional(Type.Integer()),
    MedalCount: Type.Optional(Type.Integer()),
    MenuCount: Type.Optional(Type.Integer()),
    Microcategory: Type.Optional(Type.String()),
    NotesCount: Type.Optional(Type.Integer()),
    NutritionInfo: Type.Optional(BigOvenModelAPINutritionInfoSchema),
    PhotoUrl: Type.Optional(Type.String()),
    Poster: Type.Optional(BigOvenModelAPIUserInfoSchema),
    PrimaryIngredient: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    ReviewCount: Type.Optional(Type.Integer()),
    StarRating: Type.Optional(Type.Number()),
    Steps: Type.Optional(Type.Array(BigOvenModelInstructionStepSchema)),
    Subcategory: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    TotalMinutes: Type.Optional(Type.Integer()),
    VariantOfRecipeID: Type.Optional(Type.Integer()),
    VerifiedByClass: Type.Optional(Type.String()),
    VerifiedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    WebURL: Type.Optional(Type.String()),
    YieldNumber: Type.Optional(Type.Number()),
    YieldUnit: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.Recipe' },
)

export type BigOvenModelAPI2Recipe = Static<typeof BigOvenModelAPI2RecipeSchema>

export const BigOvenModelAPI2RecipeNoteSchema = Type.Object(
  {
    CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
    Date: Type.Optional(Type.String()),
    DateDT: Type.Optional(Type.String({ format: 'date-time' })),
    GUID: Type.Optional(Type.String()),
    ID: Type.Optional(Type.Integer()),
    Notes: Type.Optional(Type.String()),
    People: Type.Optional(Type.String()),
    RecipeID: Type.Optional(Type.Integer()),
    UserID: Type.Optional(Type.Integer()),
    Variations: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.RecipeNote' },
)

export type BigOvenModelAPI2RecipeNote = Static<typeof BigOvenModelAPI2RecipeNoteSchema>

export const BigOvenModelAPI2RecipeSearchResultSchema = Type.Object(
  {
    ResultCount: Type.Optional(Type.Integer()),
    Results: Type.Optional(Type.Array(BigOvenModelAPI2RecipeInfoxSchema)),
    SpellSuggest: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.API2.RecipeSearchResult' },
)

export type BigOvenModelAPI2RecipeSearchResult = Static<
  typeof BigOvenModelAPI2RecipeSearchResultSchema
>

export const BigOvenModelRecipeCategorySchema = Type.Object(
  {
    Category: Type.Optional(Type.String()),
    DefaultActiveMinutes: Type.Optional(Type.Integer()),
    DefaultTotalMinutes: Type.Optional(Type.Integer()),
    ID: Type.Optional(Type.Integer()),
    ParentID: Type.Optional(Type.Integer()),
    PrimaryImage: Type.Optional(Type.String()),
    ShortDescription: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.RecipeCategory' },
)

export type BigOvenModelRecipeCategory = Static<typeof BigOvenModelRecipeCategorySchema>

export const BigOvenModelRecipeInfoDateTuple2Schema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    recipeInfo: Type.Optional(BigOvenModelAPI2RecipeInfoxSchema),
  },
  { ref: 'BigOven.Model.RecipeInfoDateTuple2' },
)

export type BigOvenModelRecipeInfoDateTuple2 = Static<typeof BigOvenModelRecipeInfoDateTuple2Schema>

export const BigOvenModelRecipeInfoReviewTuple2Schema = Type.Object(
  {
    RecipeInfo: Type.Optional(BigOvenModelAPI2RecipeInfoxSchema),
    Review: Type.Optional(BigOvenModelAPIReviewSchema),
  },
  { ref: 'BigOven.Model.RecipeInfoReviewTuple2' },
)

export type BigOvenModelRecipeInfoReviewTuple2 = Static<
  typeof BigOvenModelRecipeInfoReviewTuple2Schema
>

export const BigOvenModelRecipeInfoTinySchema = Type.Object(
  {
    ImageURL: Type.Optional(Type.String()),
    QualityScore: Type.Optional(Type.Integer()),
    RecipeID: Type.Optional(Type.Integer()),
    Servings: Type.Optional(Type.Number()),
    Title: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.RecipeInfoTiny' },
)

export type BigOvenModelRecipeInfoTiny = Static<typeof BigOvenModelRecipeInfoTinySchema>

export const BigOvenModelShoppingListLineSchema = Type.Object(
  {
    DateAdded: Type.Optional(Type.String({ format: 'date-time' })),
    Dept: Type.Optional(Type.String()),
    GUID: Type.Optional(Type.String()),
    HTMLItemName: Type.Optional(Type.String()),
    IsChecked: Type.Optional(Type.Boolean()),
    ItemName: Type.Optional(Type.String()),
    LastModified: Type.Optional(Type.String({ format: 'date-time' })),
    ListID: Type.Optional(Type.Integer()),
    MealPlanID: Type.Optional(Type.Integer()),
    MealPlanObjectType: Type.Optional(Type.Integer()),
    Notes: Type.Optional(Type.String()),
    PendingAddition: Type.Optional(Type.Boolean()),
    RecipeID: Type.Optional(Type.Integer()),
    ShoppingListLineID: Type.Optional(Type.Integer()),
    Store: Type.Optional(Type.String()),
    TextAmt: Type.Optional(Type.String()),
    ThirdPartyHost: Type.Optional(Type.String()),
    ThirdPartyTitle: Type.Optional(Type.String()),
    ThirdPartyURL: Type.Optional(Type.String()),
  },
  { ref: 'BigOven.Model.ShoppingListLine' },
)

export type BigOvenModelShoppingListLine = Static<typeof BigOvenModelShoppingListLineSchema>

export const BigOvenResultSchema = Type.Object(
  {
    Data: Type.Optional(SystemObjectSchema),
    Message: Type.Optional(Type.String()),
    StatusCode: Type.Optional(Type.Integer()),
  },
  { ref: 'BigOven.Result' },
)

export type BigOvenResult = Static<typeof BigOvenResultSchema>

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
      schema: resolver(toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    },
    'application/xml': {
      schema: resolver(toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    },
    'text/json': {
      schema: resolver(toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    },
    'text/xml': {
      schema: resolver(toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    },
  },
  required: true,
}
export const API2ControllersWebAPIReviewControllerReviewRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
  },
  required: true,
}
export const BigOvenModelAPIRecipeRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
    },
    'application/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
  },
  required: true,
}
