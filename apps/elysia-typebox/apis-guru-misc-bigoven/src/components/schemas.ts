import { t } from 'elysia'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = t.Object(
  { items: t.Optional(t.String({ description: 'Gets or sets the items.' })) },
  { description: '' },
)

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema =
  t.Object(
    { text: t.Optional(t.String({ description: 'Gets or sets the text.' })) },
    { description: '' },
  )

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema =
  t.Object(
    {
      markAsPending: t.Optional(t.Boolean({ description: 'Gets or sets the mark as pending.' })),
      recipeId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gets or sets the recipe identifier.',
        }),
      ),
      scale: t.Optional(t.Number({ format: 'double', description: 'Gets or sets the scale.' })),
    },
    { description: '' },
  )

export const BigOvenModelAPIGroceryItemSchema = t.Object({
  BigOvenObject: t.Optional(t.String()),
  CreationDate: t.Optional(t.Date()),
  Department: t.Optional(t.String()),
  DisplayQuantity: t.Optional(t.String()),
  GUID: t.Optional(t.String()),
  IsChecked: t.Optional(t.Boolean()),
  ItemID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  LastModified: t.Optional(t.Date()),
  LocalStatus: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Notes: t.Optional(t.String()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThirdPartyURL: t.Optional(t.String()),
})

export const BigOvenModelAPIUserInfoSchema = t.Object({
  FirstName: t.Optional(t.String()),
  ImageUrl48: t.Optional(t.String()),
  IsKitchenHelper: t.Optional(t.Boolean()),
  IsPremium: t.Optional(t.Boolean()),
  IsUsingRecurly: t.Optional(t.Boolean()),
  LastName: t.Optional(t.String()),
  MemberSince: t.Optional(t.Date()),
  PhotoUrl: t.Optional(t.String()),
  PhotoUrl48: t.ReadonlyOptional(t.String({ readOnly: true })),
  PremiumExpiryDate: t.Optional(t.Date()),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserName: t.Optional(t.String()),
  WebUrl: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const BigOvenModelAPIRecipeInfoSchema = t.Object({
  BookmarkURL: t.Optional(t.String()),
  Category: t.Optional(t.String()),
  CreationDate: t.Optional(t.Date()),
  Cuisine: t.Optional(t.String()),
  HasVideos: t.Optional(t.Boolean()),
  HeroPhotoUrl: t.Optional(t.String()),
  HideFromPublicSearch: t.Optional(t.Boolean()),
  ImageURL: t.Optional(t.String()),
  ImageURL120: t.Optional(t.String()),
  IsBookmark: t.Optional(t.Boolean()),
  IsPrivate: t.Optional(t.Boolean()),
  MaxImageSquare: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Microcategory: t.Optional(t.String()),
  Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
  QualityScore: t.Optional(t.Number({ format: 'double' })),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ReviewCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StarRating: t.Optional(t.Number({ format: 'double' })),
  StarRatingIMG: t.Optional(t.String()),
  Subcategory: t.Optional(t.String()),
  Title: t.Optional(t.String()),
  TotalTries: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  WebURL: t.Optional(t.String()),
  YieldNumber: t.Optional(t.Number({ format: 'double' })),
})

export const BigOvenModelAPIGroceryGroceryListSchema = t.Object({
  Items: t.Optional(t.Array(BigOvenModelAPIGroceryItemSchema)),
  LastModified: t.Optional(t.Date()),
  Recipes: t.Optional(t.Array(BigOvenModelAPIRecipeInfoSchema)),
  VersionGuid: t.Optional(t.String()),
})

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = t.Object(
  {
    list: t.Optional(BigOvenModelAPIGroceryGroceryListSchema),
    since: t.Optional(t.String({ description: 'Gets or sets the since.' })),
  },
  { description: '' },
)

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema =
  t.Object(
    {
      department: t.Optional(t.String({ description: 'Gets or sets the department.' })),
      name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
      notes: t.Optional(t.String({ description: 'Gets or sets the notes.' })),
      quantity: t.Optional(t.String({ description: 'Gets or sets the quantity.' })),
      unit: t.Optional(t.String({ description: 'Gets or sets the unit.' })),
    },
    { description: '' },
  )

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema = t.Object(
  {
    department: t.Optional(t.String({ description: 'Gets or sets the department.' })),
    guid: t.Optional(t.String({ description: 'Gets or sets the unique identifier.' })),
    ischecked: t.Optional(t.Boolean({ description: 'Gets or sets the ischecked.' })),
    name: t.Optional(t.String({ description: 'Gets or sets the name.' })),
    notes: t.Optional(t.String({ description: 'Gets or sets the notes.' })),
    quantity: t.Optional(t.String({ description: 'Gets or sets the quantity.' })),
    unit: t.Optional(t.String({ description: 'Gets or sets the unit.' })),
  },
  { description: '' },
)

export const BigOvenModelAPI2UserInfoTinyxSchema = t.Object({
  FirstName: t.Optional(t.String()),
  LastName: t.Optional(t.String()),
  PhotoUrl: t.Optional(t.String()),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserName: t.Optional(t.String()),
})

export const BigOvenModelAPI2PhotoSchema = t.Object({
  Caption: t.Optional(t.String()),
  CreationDate: t.Optional(t.String()),
  ImageID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  IsPrimary: t.Optional(t.Boolean()),
  MaxImageSquare: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  PhotoUrl: t.Optional(t.String()),
  Poster: t.Optional(BigOvenModelAPI2UserInfoTinyxSchema),
})

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = t.Object(
  {
    ResultCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the result count.',
      }),
    ),
    Results: t.Optional(
      t.Array(BigOvenModelAPI2PhotoSchema, { description: 'Gets or sets the results.' }),
    ),
  },
  { description: '' },
)

export const API2ControllersWebAPIMeControllerOptionSchema = t.Object(
  {
    Description: t.Optional(t.String({ description: 'Gets or sets the description.' })),
    Key: t.Optional(t.String({ description: 'Gets or sets the key.' })),
  },
  { description: '' },
)

export const API2ControllersWebAPIMeControllerEatingStyleSchema = t.Object(
  {
    Options: t.Optional(
      t.Array(API2ControllersWebAPIMeControllerOptionSchema, {
        description: 'Gets or sets the options.',
      }),
    ),
  },
  { description: '' },
)

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = t.Object(
  { EatingStyle: t.Optional(API2ControllersWebAPIMeControllerEatingStyleSchema) },
  { description: '' },
)

export const API2ControllersWebAPINoteControllerNoteRequestSchema = t.Object(
  {
    CreationDate: t.Optional(t.Date({ description: 'Gets or sets the creation date.' })),
    Date: t.Optional(t.Date({ description: 'Gets or sets the date.' })),
    DateDT: t.Optional(t.String({ description: 'Gets or sets the date dt.' })),
    GUID: t.Optional(t.String({ description: 'Gets or sets the unique identifier.' })),
    ID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the identifier.',
      }),
    ),
    Notes: t.Optional(t.String({ description: 'Gets or sets the notes.' })),
    People: t.Optional(t.String({ description: 'Gets or sets the people.' })),
    RecipeID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the recipe identifier.',
      }),
    ),
    UserID: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the user identifier.',
      }),
    ),
    Variations: t.Optional(t.String({ description: 'Gets or sets the variations.' })),
  },
  { description: '' },
)

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = t.Object(
  {
    Comment: t.Optional(
      t.String({
        description:
          'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
      }),
    ),
  },
  { description: 'Reply request parameters' },
)

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = t.Object(
  {
    ActiveMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
      }),
    ),
    Comment: t.Optional(t.String({ description: 'The notes' })),
    MakeAgain: t.Optional(t.String({ description: '"yes" or "no"' })),
    StarRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '1, 2, 3, 4, or 5',
      }),
    ),
    TotalMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
      }),
    ),
  },
  { description: 'Payload for reviews' },
)

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = t.Object(
  {
    ActiveMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Comment: t.Optional(t.String()),
    GUID: t.Optional(t.String()),
    MakeAgain: t.Optional(t.String()),
    ParentID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    StarRating: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TotalMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
  },
)

export const API2GroceryListDepartmentResultSchema = t.Object(
  {
    dept: t.Optional(t.String({ description: 'Gets or sets the dept.' })),
    item: t.Optional(t.String({ description: 'Gets or sets the item.' })),
  },
  { description: '' },
)

export const API2ModelsAccountingSchema = t.Object(
  {
    CreditBalance: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, description: '' }),
    ),
    MemberSince: t.Optional(t.Date({ description: '' })),
    PremiumExpiryDate: t.Optional(t.Date({ description: '' })),
    UserLevel: t.Optional(t.String({ description: '' })),
  },
  { description: '' },
)

export const API2ModelsLocationSchema = t.Object(
  {
    City: t.Optional(t.String({ description: '' })),
    Country: t.Optional(t.String({ description: '' })),
    DMA: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, description: '' }),
    ),
  },
  { description: '' },
)

export const API2ModelsPersonalSchema = t.Object(
  {
    Email: t.Optional(t.String({ description: '' })),
    Location: t.Optional(API2ModelsLocationSchema),
  },
  { description: 'Personal level info -- email, location, etc.' },
)

export const API2ModelsPreferenceSchema = t.Object(
  { EatingStyle: t.Optional(t.String({ description: '' })) },
  { description: '' },
)

export const API2ModelsCountsSchema = t.Object(
  {
    AddedCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
    FollowersCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
    FollowingCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
    PrivateRecipeCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
    PublicRecipeCount: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
    TotalRecipes: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' }),
    ),
  },
  { description: '' },
)

export const API2ModelsProfileSchema = t.Object(
  {
    AboutMe: t.Optional(t.String({ description: '' })),
    BackgroundUrl: t.Optional(t.String({ description: '' })),
    Counts: t.Optional(API2ModelsCountsSchema),
    FirstName: t.Optional(t.String({ description: '' })),
    FullName: t.Optional(t.String({ description: '' })),
    HomeUrl: t.Optional(t.String({ description: '' })),
    LastName: t.Optional(t.String({ description: '' })),
    PhotoUrl: t.Optional(t.String({ description: '' })),
    UserID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, description: '' })),
    UserName: t.Optional(t.String({ description: '' })),
  },
  { description: '' },
)

export const API2ModelsBigOvenUserSchema = t.Object(
  {
    Accounting: t.Optional(API2ModelsAccountingSchema),
    BOAuthToken: t.Optional(t.String({ description: 'The user-specific authentication token' })),
    LastChangeLogID: t.Optional(t.String({ description: 'Last change log' })),
    Personal: t.Optional(API2ModelsPersonalSchema),
    Preferences: t.Optional(API2ModelsPreferenceSchema),
    Profile: t.Optional(API2ModelsProfileSchema),
  },
  { description: 'An API2 wrapper object for a user' },
)

export const API2ModelsRecipesFeedbackDTOSchema = t.Object({ feedback: t.Optional(t.String()) })

export const BigOvenModelAPIIngredientInfoSchema = t.Object({
  Department: t.Optional(t.String()),
  MasterIngredientID: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Name: t.Optional(t.String()),
  UsuallyOnHand: t.Optional(t.Boolean()),
})

export const BigOvenModelAPIIngredientSchema = t.Object({
  DisplayIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DisplayQuantity: t.Optional(t.String()),
  HTMLName: t.Optional(t.String()),
  IngredientID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  IngredientInfo: t.Optional(BigOvenModelAPIIngredientInfoSchema),
  IsHeading: t.Optional(t.Boolean()),
  IsLinked: t.Optional(t.Boolean()),
  MetricDisplayQuantity: t.Optional(t.String()),
  MetricQuantity: t.Optional(t.Number({ format: 'double' })),
  MetricUnit: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  PreparationNotes: t.Optional(t.String()),
  Quantity: t.Optional(t.Number({ format: 'double' })),
  Unit: t.Optional(t.String()),
})

export const BigOvenModelAPINutritionInfoSchema = t.Object({
  CaloriesFromFat: t.Optional(t.Number({ format: 'double' })),
  Cholesterol: t.Optional(t.Number({ format: 'double' })),
  CholesterolPct: t.Optional(t.Number({ format: 'double' })),
  DietaryFiber: t.Optional(t.Number({ format: 'double' })),
  DietaryFiberPct: t.Optional(t.Number({ format: 'double' })),
  MonoFat: t.Optional(t.Number({ format: 'double' })),
  PolyFat: t.Optional(t.Number({ format: 'double' })),
  Potassium: t.Optional(t.Number({ format: 'double' })),
  PotassiumPct: t.Optional(t.Number({ format: 'double' })),
  Protein: t.Optional(t.Number({ format: 'double' })),
  ProteinPct: t.Optional(t.Number({ format: 'double' })),
  SatFat: t.Optional(t.Number({ format: 'double' })),
  SatFatPct: t.Optional(t.Number({ format: 'double' })),
  SingularYieldUnit: t.Optional(t.String()),
  Sodium: t.Optional(t.Number({ format: 'double' })),
  SodiumPct: t.Optional(t.Number({ format: 'double' })),
  Sugar: t.Optional(t.Number({ format: 'double' })),
  TotalCalories: t.Optional(t.Number({ format: 'double' })),
  TotalCarbs: t.Optional(t.Number({ format: 'double' })),
  TotalCarbsPct: t.Optional(t.Number({ format: 'double' })),
  TotalFat: t.Optional(t.Number({ format: 'double' })),
  TotalFatPct: t.Optional(t.Number({ format: 'double' })),
  TransFat: t.Optional(t.Number({ format: 'double' })),
})

export const BigOvenModelInstructionStepSchema = t.Object({
  EndGantt: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  StartGantt: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Text: t.Optional(t.String()),
})

export const API2ModelsRecipesRecipeVideoResponseSchema = t.Object(
  {
    InsertedOn: t.Optional(t.Date({ description: 'Gets or sets the date the video was added.' })),
    IsPrimaryVideo: t.Optional(
      t.Boolean({
        description:
          'Gets or sets a value indicating whether the video is the primary video of the recipe.',
      }),
    ),
    MediaId: t.Optional(t.String({ description: 'Gets or sets the JWPlayer media id.' })),
    VidId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Gets or sets the video id.',
      }),
    ),
  },
  { description: 'DTO used to return the details of a recipe video' },
)

export const API2ModelsRecipesRecipeResponseSchema = t.Object(
  {
    ActiveMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    AdTags: t.Optional(t.String()),
    AdminBoost: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    AllCategoriesText: t.Optional(t.String()),
    BookmarkImageURL: t.Optional(t.String()),
    BookmarkSiteLogo: t.Optional(t.String()),
    BookmarkURL: t.Optional(t.String()),
    Category: t.Optional(t.String()),
    Collection: t.Optional(t.String()),
    CollectionID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    CreationDate: t.Optional(t.Date()),
    Cuisine: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    FavoriteCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ImageSquares: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    ImageURL: t.Optional(t.String()),
    Ingredients: t.Optional(t.Array(BigOvenModelAPIIngredientSchema)),
    IngredientsTextBlock: t.Optional(t.String()),
    Instructions: t.Optional(t.String()),
    IsBookmark: t.Optional(t.Boolean()),
    IsPrivate: t.Optional(t.Boolean()),
    IsRecipeScan: t.Optional(t.Boolean()),
    IsSponsored: t.Optional(t.Boolean()),
    LastModified: t.Optional(t.Date()),
    MaxImageSquare: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MedalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MenuCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Microcategory: t.Optional(t.String()),
    NotesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    NutritionInfo: t.Optional(BigOvenModelAPINutritionInfoSchema),
    PhotoUrl: t.Optional(t.String()),
    Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
    PrimaryIngredient: t.Optional(t.String()),
    RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ReviewCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    StarRating: t.Optional(t.Number({ format: 'double' })),
    Steps: t.Optional(t.Array(BigOvenModelInstructionStepSchema)),
    Subcategory: t.Optional(t.String()),
    Title: t.Optional(t.String()),
    TotalMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    VariantOfRecipeID: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    VerifiedByClass: t.Optional(t.String()),
    VerifiedDateTime: t.Optional(t.Date()),
    Videos: t.Optional(
      t.Array(API2ModelsRecipesRecipeVideoResponseSchema, {
        description:
          'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
      }),
    ),
    WebURL: t.Optional(t.String()),
    YieldNumber: t.Optional(t.Number({ format: 'double' })),
    YieldUnit: t.Optional(t.String()),
  },
  { description: 'DTO used to return a recipe with videos' },
)

export const SystemObjectSchema = t.Object({})

export const API2ResultSchema = t.Object({
  Data: t.Optional(SystemObjectSchema),
  Message: t.Optional(t.String()),
  StatusCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const BigOvenModelAPIImageSchema = t.Object({
  Caption: t.Optional(t.String()),
  CreationDate: t.Optional(t.String()),
  ImageID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ImageSquares: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  ImageURL: t.Optional(t.String()),
  ImageURL120: t.Optional(t.String()),
  ImageURL128: t.Optional(t.String()),
  ImageURL200: t.Optional(t.String()),
  ImageURL256: t.Optional(t.String()),
  ImageURL48: t.Optional(t.String()),
  ImageURL64: t.Optional(t.String()),
  IsPrimary: t.Optional(t.Boolean()),
  MaxImageSquare: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
})

export const BigOvenModelAPIRecipeSchema = t.Object({
  ActiveMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AdTags: t.Optional(t.String()),
  AdminBoost: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  AllCategoriesText: t.Optional(t.String()),
  BookmarkImageURL: t.Optional(t.String()),
  BookmarkSiteLogo: t.Optional(t.String()),
  BookmarkURL: t.Optional(t.String()),
  Category: t.Optional(t.String()),
  Collection: t.Optional(t.String()),
  CollectionID: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  CreationDate: t.Optional(t.Date()),
  Cuisine: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  FavoriteCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  HeroPhotoUrl: t.Optional(t.String()),
  ImageSquares: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  ImageURL: t.Optional(t.String()),
  Ingredients: t.Optional(t.Array(BigOvenModelAPIIngredientSchema)),
  IngredientsTextBlock: t.Optional(t.String()),
  Instructions: t.Optional(t.String()),
  IsBookmark: t.Optional(t.Boolean()),
  IsPrivate: t.Optional(t.Boolean()),
  IsRecipeScan: t.Optional(t.Boolean()),
  IsSponsored: t.Optional(t.Boolean()),
  LastModified: t.Optional(t.Date()),
  MaxImageSquare: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  MedalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MenuCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Microcategory: t.Optional(t.String()),
  NotesCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  NutritionInfo: t.Optional(BigOvenModelAPINutritionInfoSchema),
  Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
  PrimaryIngredient: t.Optional(t.String()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ReviewCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StarRating: t.Optional(t.Number({ format: 'double' })),
  Subcategory: t.Optional(t.String()),
  Title: t.Optional(t.String()),
  TotalMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  VariantOfRecipeID: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  VerifiedByClass: t.Optional(t.String()),
  VerifiedDateTime: t.Optional(t.Date()),
  WebURL: t.Optional(t.String()),
  YieldNumber: t.Optional(t.Number({ format: 'double' })),
  YieldUnit: t.Optional(t.String()),
})

export const BigOvenModelAPIRecipeNoteSchema = t.Object({
  CreationDate: t.Optional(t.Date()),
  Date: t.Optional(t.String()),
  DateDT: t.Optional(t.Date()),
  GUID: t.Optional(t.String()),
  ID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Notes: t.Optional(t.String()),
  People: t.Optional(t.String()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Variations: t.Optional(t.String()),
})

export const BigOvenModelAPIRecipeNoteListSchema = t.Object({
  ResultCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Results: t.Optional(t.Array(BigOvenModelAPIRecipeNoteSchema)),
})

export const BigOvenModelAPIUserInfoTinySchema = t.Object({
  FirstName: t.Optional(t.String()),
  LastName: t.Optional(t.String()),
  PhotoUrl: t.Optional(t.String()),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserName: t.Optional(t.String()),
})

export const BigOvenModelAPIReplySchema = t.Object({
  Comment: t.Optional(t.String()),
  CreationDate: t.Optional(t.Date()),
  ID: t.Optional(t.String()),
  LastModified: t.Optional(t.Date()),
  Poster: t.Optional(BigOvenModelAPIUserInfoTinySchema),
  ReviewID: t.Optional(t.String()),
})

export const BigOvenModelAPIReviewSchema = t.Recursive((Self) =>
  t.Object({
    ActiveMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Comment: t.Optional(t.String()),
    CreationDate: t.Optional(t.Date()),
    FeaturedReply: t.Optional(BigOvenModelAPIReplySchema),
    GUID: t.Optional(t.String()),
    ID: t.Optional(t.String()),
    LastModified: t.Optional(t.Date()),
    ParentID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
    Replies: t.Optional(t.Array(Self)),
    ReplyCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ReviewID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    StarRating: t.Optional(t.Number({ format: 'double' })),
    TotalMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
)

export const BigOvenModelAPI2RecipeInfoxSchema = t.Object({
  Category: t.Optional(t.String()),
  CreationDate: t.Optional(t.Date()),
  Cuisine: t.Optional(t.String()),
  HasVideos: t.Optional(t.Boolean()),
  IsBookmark: t.Optional(t.Boolean()),
  IsPrivate: t.Optional(t.Boolean()),
  IsRecipeScan: t.Optional(t.Boolean()),
  Microcategory: t.Optional(t.String()),
  PhotoUrl: t.Optional(t.String()),
  Poster: t.Optional(BigOvenModelAPI2UserInfoTinyxSchema),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ReviewCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Servings: t.Optional(t.Number({ format: 'double' })),
  StarRating: t.Optional(t.Number({ format: 'double' })),
  Subcategory: t.Optional(t.String()),
  Title: t.Optional(t.String()),
  TotalTries: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  WebURL: t.Optional(t.String()),
})

export const BigOvenModelAPI2CollectionInfoSchema = t.Object({
  Description: t.Optional(t.String()),
  ID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  IsFiltered: t.Optional(t.Boolean()),
  IsSponsored: t.Optional(t.Boolean()),
  MobileUrl: t.Optional(t.String()),
  PRO: t.Optional(t.Boolean()),
  PhotoUrl: t.Optional(t.String()),
  Results: t.Optional(t.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  Title: t.Optional(t.String()),
  Token: t.Optional(t.String()),
  WebUrl: t.Optional(t.String()),
})

export const BigOvenModelAPI2GroceryListSchema = t.Object({
  Items: t.Optional(t.Array(BigOvenModelAPIGroceryItemSchema)),
  LastModified: t.Optional(t.Date()),
  Recipes: t.Optional(t.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  VersionGuid: t.Optional(t.String()),
})

export const BigOvenModelAPI2RecipeSchema = t.Object({
  ActiveMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AdTags: t.Optional(t.String()),
  AdminBoost: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  AllCategoriesText: t.Optional(t.String()),
  BookmarkImageURL: t.Optional(t.String()),
  BookmarkSiteLogo: t.Optional(t.String()),
  BookmarkURL: t.Optional(t.String()),
  Category: t.Optional(t.String()),
  Collection: t.Optional(t.String()),
  CollectionID: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  CreationDate: t.Optional(t.Date()),
  Cuisine: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  FavoriteCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ImageSquares: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  ImageURL: t.Optional(t.String()),
  Ingredients: t.Optional(t.Array(BigOvenModelAPIIngredientSchema)),
  IngredientsTextBlock: t.Optional(t.String()),
  Instructions: t.Optional(t.String()),
  IsBookmark: t.Optional(t.Boolean()),
  IsPrivate: t.Optional(t.Boolean()),
  IsRecipeScan: t.Optional(t.Boolean()),
  IsSponsored: t.Optional(t.Boolean()),
  LastModified: t.Optional(t.Date()),
  MaxImageSquare: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  MedalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MenuCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Microcategory: t.Optional(t.String()),
  NotesCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  NutritionInfo: t.Optional(BigOvenModelAPINutritionInfoSchema),
  PhotoUrl: t.Optional(t.String()),
  Poster: t.Optional(BigOvenModelAPIUserInfoSchema),
  PrimaryIngredient: t.Optional(t.String()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ReviewCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StarRating: t.Optional(t.Number({ format: 'double' })),
  Steps: t.Optional(t.Array(BigOvenModelInstructionStepSchema)),
  Subcategory: t.Optional(t.String()),
  Title: t.Optional(t.String()),
  TotalMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  VariantOfRecipeID: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  VerifiedByClass: t.Optional(t.String()),
  VerifiedDateTime: t.Optional(t.Date()),
  WebURL: t.Optional(t.String()),
  YieldNumber: t.Optional(t.Number({ format: 'double' })),
  YieldUnit: t.Optional(t.String()),
})

export const BigOvenModelAPI2RecipeNoteSchema = t.Object({
  CreationDate: t.Optional(t.Date()),
  Date: t.Optional(t.String()),
  DateDT: t.Optional(t.Date()),
  GUID: t.Optional(t.String()),
  ID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Notes: t.Optional(t.String()),
  People: t.Optional(t.String()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Variations: t.Optional(t.String()),
})

export const BigOvenModelAPI2RecipeSearchResultSchema = t.Object({
  ResultCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Results: t.Optional(t.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  SpellSuggest: t.Optional(t.String()),
})

export const BigOvenModelRecipeCategorySchema = t.Object({
  Category: t.Optional(t.String()),
  DefaultActiveMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DefaultTotalMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ParentID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  PrimaryImage: t.Optional(t.String()),
  ShortDescription: t.Optional(t.String()),
})

export const BigOvenModelRecipeInfoDateTuple2Schema = t.Object({
  date: t.Optional(t.Date()),
  recipeInfo: t.Optional(BigOvenModelAPI2RecipeInfoxSchema),
})

export const BigOvenModelRecipeInfoReviewTuple2Schema = t.Object({
  RecipeInfo: t.Optional(BigOvenModelAPI2RecipeInfoxSchema),
  Review: t.Optional(BigOvenModelAPIReviewSchema),
})

export const BigOvenModelRecipeInfoTinySchema = t.Object({
  ImageURL: t.Optional(t.String()),
  QualityScore: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Servings: t.Optional(t.Number({ format: 'double' })),
  Title: t.Optional(t.String()),
})

export const BigOvenModelShoppingListLineSchema = t.Object({
  DateAdded: t.Optional(t.Date()),
  Dept: t.Optional(t.String()),
  GUID: t.Optional(t.String()),
  HTMLItemName: t.Optional(t.String()),
  IsChecked: t.Optional(t.Boolean()),
  ItemName: t.Optional(t.String()),
  LastModified: t.Optional(t.Date()),
  ListID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  MealPlanID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MealPlanObjectType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Notes: t.Optional(t.String()),
  PendingAddition: t.Optional(t.Boolean()),
  RecipeID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ShoppingListLineID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Store: t.Optional(t.String()),
  TextAmt: t.Optional(t.String()),
  ThirdPartyHost: t.Optional(t.String()),
  ThirdPartyTitle: t.Optional(t.String()),
  ThirdPartyURL: t.Optional(t.String()),
})

export const BigOvenResultSchema = t.Object({
  Data: t.Optional(SystemObjectSchema),
  Message: t.Optional(t.String()),
  StatusCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})
