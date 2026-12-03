import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = type({
  'items?': type('string').describe('Gets or sets the items.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerDepartmentModel =
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema = type({
  'text?': type('string').describe('Gets or sets the text.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema = type({
  'markAsPending?': type('boolean').describe('Gets or sets the mark as pending.'),
  'recipeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the recipe identifier.',
  ),
  'scale?': type('number').describe('Gets or sets the scale.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema.infer

export const BigOvenModelAPIGroceryItemSchema = type({
  'BigOvenObject?': 'string',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Department?': 'string',
  'DisplayQuantity?': 'string',
  'GUID?': 'string',
  'IsChecked?': 'boolean',
  'ItemID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'LocalStatus?': 'string',
  'Name?': 'string',
  'Notes?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ThirdPartyURL?': 'string',
})

export type BigOvenModelAPIGroceryItem = typeof BigOvenModelAPIGroceryItemSchema.infer

export const BigOvenModelAPIUserInfoSchema = type({
  'FirstName?': 'string',
  'ImageUrl48?': 'string',
  'IsKitchenHelper?': 'boolean',
  'IsPremium?': 'boolean',
  'IsUsingRecurly?': 'boolean',
  'LastName?': 'string',
  'MemberSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'PhotoUrl?': 'string',
  'PhotoUrl48?': 'string',
  'PremiumExpiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserName?': 'string',
  'WebUrl?': 'string',
})

export type BigOvenModelAPIUserInfo = typeof BigOvenModelAPIUserInfoSchema.infer

export const BigOvenModelAPIRecipeInfoSchema = type({
  'BookmarkURL?': 'string',
  'Category?': 'string',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Cuisine?': 'string',
  'HasVideos?': 'boolean',
  'HeroPhotoUrl?': 'string',
  'HideFromPublicSearch?': 'boolean',
  'ImageURL?': 'string',
  'ImageURL120?': 'string',
  'IsBookmark?': 'boolean',
  'IsPrivate?': 'boolean',
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Microcategory?': 'string',
  'Poster?': BigOvenModelAPIUserInfoSchema,
  'QualityScore?': 'number',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StarRating?': 'number',
  'StarRatingIMG?': 'string',
  'Subcategory?': 'string',
  'Title?': 'string',
  'TotalTries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'WebURL?': 'string',
  'YieldNumber?': 'number',
})

export type BigOvenModelAPIRecipeInfo = typeof BigOvenModelAPIRecipeInfoSchema.infer

export const BigOvenModelAPIGroceryGroceryListSchema = type({
  'Items?': type(BigOvenModelAPIGroceryItemSchema).array(),
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Recipes?': type(BigOvenModelAPIRecipeInfoSchema).array(),
  'VersionGuid?': 'string',
})

export type BigOvenModelAPIGroceryGroceryList = typeof BigOvenModelAPIGroceryGroceryListSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = type({
  'list?': BigOvenModelAPIGroceryGroceryListSchema,
  'since?': type('string').describe('Gets or sets the since.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema = type({
  'department?': type('string').describe('Gets or sets the department.'),
  'name?': type('string').describe('Gets or sets the name.'),
  'notes?': type('string').describe('Gets or sets the notes.'),
  'quantity?': type('string').describe('Gets or sets the quantity.'),
  'unit?': type('string').describe('Gets or sets the unit.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema.infer

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema = type({
  'department?': type('string').describe('Gets or sets the department.'),
  'guid?': type('string').describe('Gets or sets the unique identifier.'),
  'ischecked?': type('boolean').describe('Gets or sets the ischecked.'),
  'name?': type('string').describe('Gets or sets the name.'),
  'notes?': type('string').describe('Gets or sets the notes.'),
  'quantity?': type('string').describe('Gets or sets the quantity.'),
  'unit?': type('string').describe('Gets or sets the unit.'),
}).describe('')

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest =
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema.infer

export const BigOvenModelAPI2UserInfoTinyxSchema = type({
  'FirstName?': 'string',
  'LastName?': 'string',
  'PhotoUrl?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserName?': 'string',
})

export type BigOvenModelAPI2UserInfoTinyx = typeof BigOvenModelAPI2UserInfoTinyxSchema.infer

export const BigOvenModelAPI2PhotoSchema = type({
  'Caption?': 'string',
  'CreationDate?': 'string',
  'ImageID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IsPrimary?': 'boolean',
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PhotoUrl?': 'string',
  'Poster?': BigOvenModelAPI2UserInfoTinyxSchema,
})

export type BigOvenModelAPI2Photo = typeof BigOvenModelAPI2PhotoSchema.infer

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = type({
  'ResultCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the result count.',
  ),
  'Results?': type(BigOvenModelAPI2PhotoSchema).array().describe('Gets or sets the results.'),
}).describe('')

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse =
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema.infer

export const API2ControllersWebAPIMeControllerOptionSchema = type({
  'Description?': type('string').describe('Gets or sets the description.'),
  'Key?': type('string').describe('Gets or sets the key.'),
}).describe('')

export type API2ControllersWebAPIMeControllerOption =
  typeof API2ControllersWebAPIMeControllerOptionSchema.infer

export const API2ControllersWebAPIMeControllerEatingStyleSchema = type({
  'Options?': type(API2ControllersWebAPIMeControllerOptionSchema)
    .array()
    .describe('Gets or sets the options.'),
}).describe('')

export type API2ControllersWebAPIMeControllerEatingStyle =
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema.infer

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = type({
  'EatingStyle?': API2ControllersWebAPIMeControllerEatingStyleSchema,
}).describe('')

export type API2ControllersWebAPIMeControllerPreferenceOptions =
  typeof API2ControllersWebAPIMeControllerPreferenceOptionsSchema.infer

export const API2ControllersWebAPINoteControllerNoteRequestSchema = type({
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the creation date.'),
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date.'),
  'DateDT?': type('string').describe('Gets or sets the date dt.'),
  'GUID?': type('string').describe('Gets or sets the unique identifier.'),
  'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the identifier.',
  ),
  'Notes?': type('string').describe('Gets or sets the notes.'),
  'People?': type('string').describe('Gets or sets the people.'),
  'RecipeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the recipe identifier.',
  ),
  'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the user identifier.',
  ),
  'Variations?': type('string').describe('Gets or sets the variations.'),
}).describe('')

export type API2ControllersWebAPINoteControllerNoteRequest =
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema.infer

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = type({
  'Comment?': type('string').describe(
    'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
  ),
}).describe('Reply request parameters')

export type API2ControllersWebAPIReviewControllerPostReplyReq =
  typeof API2ControllersWebAPIReviewControllerPostReplyReqSchema.infer

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = type({
  'ActiveMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
  ),
  'Comment?': type('string').describe('The notes'),
  'MakeAgain?': type('string').describe('"yes" or "no"'),
  'StarRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1, 2, 3, 4, or 5',
  ),
  'TotalMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How long, start to finish, in minutes (integer) did it take? Optional.',
  ),
}).describe('Payload for reviews')

export type API2ControllersWebAPIReviewControllerReviewRequest =
  typeof API2ControllersWebAPIReviewControllerReviewRequestSchema.infer

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = type({
  'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Comment?': 'string',
  'GUID?': 'string',
  'MakeAgain?': 'string',
  'ParentID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StarRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe(
  'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
)

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy =
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema.infer

export const API2GroceryListDepartmentResultSchema = type({
  'dept?': type('string').describe('Gets or sets the dept.'),
  'item?': type('string').describe('Gets or sets the item.'),
}).describe('')

export type API2GroceryListDepartmentResult = typeof API2GroceryListDepartmentResultSchema.infer

export const API2ModelsAccountingSchema = type({
  'CreditBalance?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'MemberSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'PremiumExpiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'UserLevel?': type('string').describe(''),
}).describe('')

export type API2ModelsAccounting = typeof API2ModelsAccountingSchema.infer

export const API2ModelsLocationSchema = type({
  'City?': type('string').describe(''),
  'Country?': type('string').describe(''),
  'DMA?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
}).describe('')

export type API2ModelsLocation = typeof API2ModelsLocationSchema.infer

export const API2ModelsPersonalSchema = type({
  'Email?': type('string').describe(''),
  'Location?': API2ModelsLocationSchema,
}).describe('Personal level info -- email, location, etc.')

export type API2ModelsPersonal = typeof API2ModelsPersonalSchema.infer

export const API2ModelsPreferenceSchema = type({
  'EatingStyle?': type('string').describe(''),
}).describe('')

export type API2ModelsPreference = typeof API2ModelsPreferenceSchema.infer

export const API2ModelsCountsSchema = type({
  'AddedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'FollowersCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'FollowingCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'PrivateRecipeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'PublicRecipeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'TotalRecipes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('')

export type API2ModelsCounts = typeof API2ModelsCountsSchema.infer

export const API2ModelsProfileSchema = type({
  'AboutMe?': type('string').describe(''),
  'BackgroundUrl?': type('string').describe(''),
  'Counts?': API2ModelsCountsSchema,
  'FirstName?': type('string').describe(''),
  'FullName?': type('string').describe(''),
  'HomeUrl?': type('string').describe(''),
  'LastName?': type('string').describe(''),
  'PhotoUrl?': type('string').describe(''),
  'UserID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'UserName?': type('string').describe(''),
}).describe('')

export type API2ModelsProfile = typeof API2ModelsProfileSchema.infer

export const API2ModelsBigOvenUserSchema = type({
  'Accounting?': API2ModelsAccountingSchema,
  'BOAuthToken?': type('string').describe('The user-specific authentication token'),
  'LastChangeLogID?': type('string').describe('Last change log'),
  'Personal?': API2ModelsPersonalSchema,
  'Preferences?': API2ModelsPreferenceSchema,
  'Profile?': API2ModelsProfileSchema,
}).describe('An API2 wrapper object for a user')

export type API2ModelsBigOvenUser = typeof API2ModelsBigOvenUserSchema.infer

export const API2ModelsRecipesFeedbackDTOSchema = type({ 'feedback?': 'string' })

export type API2ModelsRecipesFeedbackDTO = typeof API2ModelsRecipesFeedbackDTOSchema.infer

export const BigOvenModelAPIIngredientInfoSchema = type({
  'Department?': 'string',
  'MasterIngredientID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'UsuallyOnHand?': 'boolean',
})

export type BigOvenModelAPIIngredientInfo = typeof BigOvenModelAPIIngredientInfoSchema.infer

export const BigOvenModelAPIIngredientSchema = type({
  'DisplayIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DisplayQuantity?': 'string',
  'HTMLName?': 'string',
  'IngredientID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'IngredientInfo?': BigOvenModelAPIIngredientInfoSchema,
  'IsHeading?': 'boolean',
  'IsLinked?': 'boolean',
  'MetricDisplayQuantity?': 'string',
  'MetricQuantity?': 'number',
  'MetricUnit?': 'string',
  'Name?': 'string',
  'PreparationNotes?': 'string',
  'Quantity?': 'number',
  'Unit?': 'string',
})

export type BigOvenModelAPIIngredient = typeof BigOvenModelAPIIngredientSchema.infer

export const BigOvenModelAPINutritionInfoSchema = type({
  'CaloriesFromFat?': 'number',
  'Cholesterol?': 'number',
  'CholesterolPct?': 'number',
  'DietaryFiber?': 'number',
  'DietaryFiberPct?': 'number',
  'MonoFat?': 'number',
  'PolyFat?': 'number',
  'Potassium?': 'number',
  'PotassiumPct?': 'number',
  'Protein?': 'number',
  'ProteinPct?': 'number',
  'SatFat?': 'number',
  'SatFatPct?': 'number',
  'SingularYieldUnit?': 'string',
  'Sodium?': 'number',
  'SodiumPct?': 'number',
  'Sugar?': 'number',
  'TotalCalories?': 'number',
  'TotalCarbs?': 'number',
  'TotalCarbsPct?': 'number',
  'TotalFat?': 'number',
  'TotalFatPct?': 'number',
  'TransFat?': 'number',
})

export type BigOvenModelAPINutritionInfo = typeof BigOvenModelAPINutritionInfoSchema.infer

export const BigOvenModelInstructionStepSchema = type({
  'EndGantt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StartGantt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Text?': 'string',
})

export type BigOvenModelInstructionStep = typeof BigOvenModelInstructionStepSchema.infer

export const API2ModelsRecipesRecipeVideoResponseSchema = type({
  'InsertedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Gets or sets the date the video was added.'),
  'IsPrimaryVideo?': type('boolean').describe(
    'Gets or sets a value indicating whether the video is the primary video of the recipe.',
  ),
  'MediaId?': type('string').describe('Gets or sets the JWPlayer media id.'),
  'VidId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the video id.',
  ),
}).describe('DTO used to return the details of a recipe video')

export type API2ModelsRecipesRecipeVideoResponse =
  typeof API2ModelsRecipesRecipeVideoResponseSchema.infer

export const API2ModelsRecipesRecipeResponseSchema = type({
  'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AdTags?': 'string',
  'AdminBoost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AllCategoriesText?': 'string',
  'BookmarkImageURL?': 'string',
  'BookmarkSiteLogo?': 'string',
  'BookmarkURL?': 'string',
  'Category?': 'string',
  'Collection?': 'string',
  'CollectionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Cuisine?': 'string',
  'Description?': 'string',
  'FavoriteCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ImageSquares?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'ImageURL?': 'string',
  'Ingredients?': type(BigOvenModelAPIIngredientSchema).array(),
  'IngredientsTextBlock?': 'string',
  'Instructions?': 'string',
  'IsBookmark?': 'boolean',
  'IsPrivate?': 'boolean',
  'IsRecipeScan?': 'boolean',
  'IsSponsored?': 'boolean',
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MedalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MenuCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Microcategory?': 'string',
  'NotesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'NutritionInfo?': BigOvenModelAPINutritionInfoSchema,
  'PhotoUrl?': 'string',
  'Poster?': BigOvenModelAPIUserInfoSchema,
  'PrimaryIngredient?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StarRating?': 'number',
  'Steps?': type(BigOvenModelInstructionStepSchema).array(),
  'Subcategory?': 'string',
  'Title?': 'string',
  'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VariantOfRecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VerifiedByClass?': 'string',
  'VerifiedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Videos?': type(API2ModelsRecipesRecipeVideoResponseSchema)
    .array()
    .describe(
      'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
    ),
  'WebURL?': 'string',
  'YieldNumber?': 'number',
  'YieldUnit?': 'string',
}).describe('DTO used to return a recipe with videos')

export type API2ModelsRecipesRecipeResponse = typeof API2ModelsRecipesRecipeResponseSchema.infer

export const SystemObjectSchema = type({})

export type SystemObject = typeof SystemObjectSchema.infer

export const API2ResultSchema = type({
  'Data?': SystemObjectSchema,
  'Message?': 'string',
  'StatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type API2Result = typeof API2ResultSchema.infer

export const BigOvenModelAPIImageSchema = type({
  'Caption?': 'string',
  'CreationDate?': 'string',
  'ImageID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ImageSquares?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'ImageURL?': 'string',
  'ImageURL120?': 'string',
  'ImageURL128?': 'string',
  'ImageURL200?': 'string',
  'ImageURL256?': 'string',
  'ImageURL48?': 'string',
  'ImageURL64?': 'string',
  'IsPrimary?': 'boolean',
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Poster?': BigOvenModelAPIUserInfoSchema,
})

export type BigOvenModelAPIImage = typeof BigOvenModelAPIImageSchema.infer

export const BigOvenModelAPIRecipeSchema = type({
  'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AdTags?': 'string',
  'AdminBoost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AllCategoriesText?': 'string',
  'BookmarkImageURL?': 'string',
  'BookmarkSiteLogo?': 'string',
  'BookmarkURL?': 'string',
  'Category?': 'string',
  'Collection?': 'string',
  'CollectionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Cuisine?': 'string',
  'Description?': 'string',
  'FavoriteCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'HeroPhotoUrl?': 'string',
  'ImageSquares?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'ImageURL?': 'string',
  'Ingredients?': type(BigOvenModelAPIIngredientSchema).array(),
  'IngredientsTextBlock?': 'string',
  'Instructions?': 'string',
  'IsBookmark?': 'boolean',
  'IsPrivate?': 'boolean',
  'IsRecipeScan?': 'boolean',
  'IsSponsored?': 'boolean',
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MedalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MenuCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Microcategory?': 'string',
  'NotesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'NutritionInfo?': BigOvenModelAPINutritionInfoSchema,
  'Poster?': BigOvenModelAPIUserInfoSchema,
  'PrimaryIngredient?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StarRating?': 'number',
  'Subcategory?': 'string',
  'Title?': 'string',
  'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VariantOfRecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VerifiedByClass?': 'string',
  'VerifiedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'WebURL?': 'string',
  'YieldNumber?': 'number',
  'YieldUnit?': 'string',
})

export type BigOvenModelAPIRecipe = typeof BigOvenModelAPIRecipeSchema.infer

export const BigOvenModelAPIRecipeNoteSchema = type({
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Date?': 'string',
  'DateDT?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'GUID?': 'string',
  'ID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Notes?': 'string',
  'People?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Variations?': 'string',
})

export type BigOvenModelAPIRecipeNote = typeof BigOvenModelAPIRecipeNoteSchema.infer

export const BigOvenModelAPIRecipeNoteListSchema = type({
  'ResultCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Results?': type(BigOvenModelAPIRecipeNoteSchema).array(),
})

export type BigOvenModelAPIRecipeNoteList = typeof BigOvenModelAPIRecipeNoteListSchema.infer

export const BigOvenModelAPIUserInfoTinySchema = type({
  'FirstName?': 'string',
  'LastName?': 'string',
  'PhotoUrl?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserName?': 'string',
})

export type BigOvenModelAPIUserInfoTiny = typeof BigOvenModelAPIUserInfoTinySchema.infer

export const BigOvenModelAPIReplySchema = type({
  'Comment?': 'string',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ID?': 'string',
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Poster?': BigOvenModelAPIUserInfoTinySchema,
  'ReviewID?': 'string',
})

export type BigOvenModelAPIReply = typeof BigOvenModelAPIReplySchema.infer

export const BigOvenModelAPIReviewSchema = scope({
  BigOvenModelAPIReplySchema: BigOvenModelAPIReplySchema,
  BigOvenModelAPIUserInfoSchema: BigOvenModelAPIUserInfoSchema,
  BigOvenModelAPIReviewSchema: {
    'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Comment?': 'string',
    'CreationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'FeaturedReply?': 'BigOvenModelAPIReplySchema',
    'GUID?': 'string',
    'ID?': 'string',
    'LastModified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'ParentID?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'Poster?': 'BigOvenModelAPIUserInfoSchema',
    'Replies?': 'BigOvenModelAPIReviewSchema[]',
    'ReplyCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ReviewID?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'StarRating?': 'number',
    'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  },
}).export().BigOvenModelAPIReviewSchema

export type BigOvenModelAPIReview = typeof BigOvenModelAPIReviewSchema.infer

export const BigOvenModelAPI2RecipeInfoxSchema = type({
  'Category?': 'string',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Cuisine?': 'string',
  'HasVideos?': 'boolean',
  'IsBookmark?': 'boolean',
  'IsPrivate?': 'boolean',
  'IsRecipeScan?': 'boolean',
  'Microcategory?': 'string',
  'PhotoUrl?': 'string',
  'Poster?': BigOvenModelAPI2UserInfoTinyxSchema,
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Servings?': 'number',
  'StarRating?': 'number',
  'Subcategory?': 'string',
  'Title?': 'string',
  'TotalTries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'WebURL?': 'string',
})

export type BigOvenModelAPI2RecipeInfox = typeof BigOvenModelAPI2RecipeInfoxSchema.infer

export const BigOvenModelAPI2CollectionInfoSchema = type({
  'Description?': 'string',
  'ID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'IsFiltered?': 'boolean',
  'IsSponsored?': 'boolean',
  'MobileUrl?': 'string',
  'PRO?': 'boolean',
  'PhotoUrl?': 'string',
  'Results?': type(BigOvenModelAPI2RecipeInfoxSchema).array(),
  'Title?': 'string',
  'Token?': 'string',
  'WebUrl?': 'string',
})

export type BigOvenModelAPI2CollectionInfo = typeof BigOvenModelAPI2CollectionInfoSchema.infer

export const BigOvenModelAPI2GroceryListSchema = type({
  'Items?': type(BigOvenModelAPIGroceryItemSchema).array(),
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Recipes?': type(BigOvenModelAPI2RecipeInfoxSchema).array(),
  'VersionGuid?': 'string',
})

export type BigOvenModelAPI2GroceryList = typeof BigOvenModelAPI2GroceryListSchema.infer

export const BigOvenModelAPI2RecipeSchema = type({
  'ActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AdTags?': 'string',
  'AdminBoost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AllCategoriesText?': 'string',
  'BookmarkImageURL?': 'string',
  'BookmarkSiteLogo?': 'string',
  'BookmarkURL?': 'string',
  'Category?': 'string',
  'Collection?': 'string',
  'CollectionID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Cuisine?': 'string',
  'Description?': 'string',
  'FavoriteCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ImageSquares?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'ImageURL?': 'string',
  'Ingredients?': type(BigOvenModelAPIIngredientSchema).array(),
  'IngredientsTextBlock?': 'string',
  'Instructions?': 'string',
  'IsBookmark?': 'boolean',
  'IsPrivate?': 'boolean',
  'IsRecipeScan?': 'boolean',
  'IsSponsored?': 'boolean',
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'MaxImageSquare?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MedalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MenuCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Microcategory?': 'string',
  'NotesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'NutritionInfo?': BigOvenModelAPINutritionInfoSchema,
  'PhotoUrl?': 'string',
  'Poster?': BigOvenModelAPIUserInfoSchema,
  'PrimaryIngredient?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StarRating?': 'number',
  'Steps?': type(BigOvenModelInstructionStepSchema).array(),
  'Subcategory?': 'string',
  'Title?': 'string',
  'TotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VariantOfRecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VerifiedByClass?': 'string',
  'VerifiedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'WebURL?': 'string',
  'YieldNumber?': 'number',
  'YieldUnit?': 'string',
})

export type BigOvenModelAPI2Recipe = typeof BigOvenModelAPI2RecipeSchema.infer

export const BigOvenModelAPI2RecipeNoteSchema = type({
  'CreationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Date?': 'string',
  'DateDT?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'GUID?': 'string',
  'ID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Notes?': 'string',
  'People?': 'string',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Variations?': 'string',
})

export type BigOvenModelAPI2RecipeNote = typeof BigOvenModelAPI2RecipeNoteSchema.infer

export const BigOvenModelAPI2RecipeSearchResultSchema = type({
  'ResultCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Results?': type(BigOvenModelAPI2RecipeInfoxSchema).array(),
  'SpellSuggest?': 'string',
})

export type BigOvenModelAPI2RecipeSearchResult =
  typeof BigOvenModelAPI2RecipeSearchResultSchema.infer

export const BigOvenModelRecipeCategorySchema = type({
  'Category?': 'string',
  'DefaultActiveMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DefaultTotalMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ParentID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PrimaryImage?': 'string',
  'ShortDescription?': 'string',
})

export type BigOvenModelRecipeCategory = typeof BigOvenModelRecipeCategorySchema.infer

export const BigOvenModelRecipeInfoDateTuple2Schema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'recipeInfo?': BigOvenModelAPI2RecipeInfoxSchema,
})

export type BigOvenModelRecipeInfoDateTuple2 = typeof BigOvenModelRecipeInfoDateTuple2Schema.infer

export const BigOvenModelRecipeInfoReviewTuple2Schema = type({
  'RecipeInfo?': BigOvenModelAPI2RecipeInfoxSchema,
  'Review?': BigOvenModelAPIReviewSchema,
})

export type BigOvenModelRecipeInfoReviewTuple2 =
  typeof BigOvenModelRecipeInfoReviewTuple2Schema.infer

export const BigOvenModelRecipeInfoTinySchema = type({
  'ImageURL?': 'string',
  'QualityScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Servings?': 'number',
  'Title?': 'string',
})

export type BigOvenModelRecipeInfoTiny = typeof BigOvenModelRecipeInfoTinySchema.infer

export const BigOvenModelShoppingListLineSchema = type({
  'DateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Dept?': 'string',
  'GUID?': 'string',
  'HTMLItemName?': 'string',
  'IsChecked?': 'boolean',
  'ItemName?': 'string',
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ListID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'MealPlanID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MealPlanObjectType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Notes?': 'string',
  'PendingAddition?': 'boolean',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ShoppingListLineID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Store?': 'string',
  'TextAmt?': 'string',
  'ThirdPartyHost?': 'string',
  'ThirdPartyTitle?': 'string',
  'ThirdPartyURL?': 'string',
})

export type BigOvenModelShoppingListLine = typeof BigOvenModelShoppingListLineSchema.infer

export const BigOvenResultSchema = type({
  'Data?': SystemObjectSchema,
  'Message?': 'string',
  'StatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type BigOvenResult = typeof BigOvenResultSchema.infer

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
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sessionForLogging?': 'string',
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSearchResultSchema['~standard'] },
})

export const getCollectionIdMetaHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2CollectionInfoSchema['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  query: { '~standard': type({ 'test?': 'string' })['~standard'] },
  response: { '~standard': type(BigOvenModelAPI2CollectionInfoSchema).array()['~standard'] },
})

export const getGrocerylistHandler = defineHandler({
  response: { '~standard': BigOvenModelAPI2GroceryListSchema['~standard'] },
})

export const deleteGrocerylistHandler = defineHandler({
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postGrocerylistClearcheckedlinesHandler = defineHandler({
  response: { '~standard': BigOvenModelAPI2GroceryListSchema['~standard'] },
})

export const postGrocerylistDepartmentHandler = defineHandler({
  form: {
    '~standard': API2ControllersWebAPIGroceryListControllerDepartmentModelSchema['~standard'],
  },
  json: {
    '~standard': API2ControllersWebAPIGroceryListControllerDepartmentModelSchema['~standard'],
  },
  response: { '~standard': type(API2GroceryListDepartmentResultSchema).array()['~standard'] },
})

export const postGrocerylistItemHandler = defineHandler({
  form: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema['~standard'],
  },
  json: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema['~standard'],
  },
  response: { '~standard': BigOvenModelShoppingListLineSchema['~standard'] },
})

export const putGrocerylistItemGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'department?': type('string').describe('Gets or sets the department.'),
      'guid?': type('string').describe('Gets or sets the unique identifier.'),
      'ischecked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Gets or sets the ischecked.'),
      'name?': type('string').describe('Gets or sets the name.'),
      'notes?': type('string').describe('Gets or sets the notes.'),
      'quantity?': type('string').describe('Gets or sets the quantity.'),
      'unit?': type('string').describe('Gets or sets the unit.'),
    }).describe('')['~standard'],
  },
  json: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const deleteGrocerylistItemGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postGrocerylistLineHandler = defineHandler({
  form: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema['~standard'],
  },
  json: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema['~standard'],
  },
  response: { '~standard': BigOvenModelShoppingListLineSchema['~standard'] },
})

export const postGrocerylistRecipeHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  json: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postGrocerylistSyncHandler = defineHandler({
  form: {
    '~standard': type({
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
              'IsBookmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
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
                'IsPremium?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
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
    }).describe('')['~standard'],
  },
  json: {
    '~standard':
      API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postImageAvatarHandler = defineHandler({
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getMeHandler = defineHandler({
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const putMeHandler = defineHandler({
  form: {
    '~standard': type({
      'Accounting?': type({
        'CreditBalance?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(''),
        'MemberSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(''),
        'PremiumExpiryDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(''),
        'UserLevel?': type('string').describe(''),
      }).describe(''),
      'BOAuthToken?': type('string').describe('The user-specific authentication token'),
      'LastChangeLogID?': type('string').describe('Last change log'),
      'Personal?': type({
        'Email?': type('string').describe(''),
        'Location?': type({
          'City?': type('string').describe(''),
          'Country?': type('string').describe(''),
          'DMA?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(''),
        }).describe(''),
      }).describe('Personal level info -- email, location, etc.'),
      'Preferences?': API2ModelsPreferenceSchema,
      'Profile?': type({
        'AboutMe?': type('string').describe(''),
        'BackgroundUrl?': type('string').describe(''),
        'Counts?': type({
          'AddedCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'FollowersCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'FollowingCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'PrivateRecipeCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'PublicRecipeCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'TotalRecipes?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
        }).describe(''),
        'FirstName?': type('string').describe(''),
        'FullName?': type('string').describe(''),
        'HomeUrl?': type('string').describe(''),
        'LastName?': type('string').describe(''),
        'PhotoUrl?': type('string').describe(''),
        'UserID?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'UserName?': type('string').describe(''),
      }).describe(''),
    }).describe('An API2 wrapper object for a user')['~standard'],
  },
  json: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const putMePersonalHandler = defineHandler({
  form: {
    '~standard': type({
      'Email?': type('string').describe(''),
      'Location?': type({
        'City?': type('string').describe(''),
        'Country?': type('string').describe(''),
        'DMA?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(''),
      }).describe(''),
    }).describe('Personal level info -- email, location, etc.')['~standard'],
  },
  json: { '~standard': API2ModelsPersonalSchema['~standard'] },
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const putMePreferencesHandler = defineHandler({
  form: { '~standard': API2ModelsPreferenceSchema['~standard'] },
  json: { '~standard': API2ModelsPreferenceSchema['~standard'] },
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const getMePreferencesOptionsHandler = defineHandler({
  response: { '~standard': API2ControllersWebAPIMeControllerPreferenceOptionsSchema['~standard'] },
})

export const putMeProfileHandler = defineHandler({
  form: {
    '~standard': type({
      'AboutMe?': type('string').describe(''),
      'BackgroundUrl?': type('string').describe(''),
      'Counts?': type({
        'AddedCount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'FollowersCount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'FollowingCount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'PrivateRecipeCount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'PublicRecipeCount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'TotalRecipes?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }).describe(''),
      'FirstName?': type('string').describe(''),
      'FullName?': type('string').describe(''),
      'HomeUrl?': type('string').describe(''),
      'LastName?': type('string').describe(''),
      'PhotoUrl?': type('string').describe(''),
      'UserID?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'UserName?': type('string').describe(''),
    }).describe('')['~standard'],
  },
  json: { '~standard': API2ModelsProfileSchema['~standard'] },
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const getMeSkinnyHandler = defineHandler({
  response: { '~standard': API2ModelsBigOvenUserSchema['~standard'] },
})

export const putRecipeHandler = defineHandler({
  form: {
    '~standard': type({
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
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
      'IsBookmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IsPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    })['~standard'],
  },
  json: { '~standard': BigOvenModelAPIRecipeSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIRecipeSchema['~standard'] },
})

export const postRecipeHandler = defineHandler({
  form: {
    '~standard': type({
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
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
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
      'IsBookmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IsPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    })['~standard'],
  },
  json: { '~standard': BigOvenModelAPIRecipeSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIRecipeSchema['~standard'] },
})

export const getRecipeAutocompleteHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRecipeAutocompleteAllHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelRecipeInfoTinySchema).array()['~standard'] },
})

export const getRecipeAutocompleteMineHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelRecipeInfoTinySchema).array()['~standard'] },
})

export const getRecipeCategoriesHandler = defineHandler({
  response: { '~standard': type(BigOvenModelRecipeCategorySchema).array()['~standard'] },
})

export const getRecipeGetActiveRecipeHandler = defineHandler({
  query: { '~standard': type({ userName: 'string' })['~standard'] },
  response: { '~standard': BigOvenResultSchema['~standard'] },
})

export const postRecipeGetSavedStepHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postRecipeGetStepNumberHandler = defineHandler({
  query: {
    '~standard': type({
      userName: 'string',
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': API2ResultSchema['~standard'] },
})

export const getRecipePhotosPendingHandler = defineHandler({
  response: {
    '~standard': API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema['~standard'],
  },
})

export const postRecipePostStepHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BigOvenResultSchema['~standard'] },
})

export const putRecipeReviewRepliesReplyIdHandler = defineHandler({
  param: { '~standard': type({ replyId: 'string' })['~standard'] },
  form: { '~standard': API2ControllersWebAPIReviewControllerPostReplyReqSchema['~standard'] },
  json: { '~standard': API2ControllersWebAPIReviewControllerPostReplyReqSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIReplySchema['~standard'] },
})

export const deleteRecipeReviewRepliesReplyIdHandler = defineHandler({
  param: { '~standard': type({ replyId: 'string' })['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  response: { '~standard': BigOvenModelAPIReviewSchema['~standard'] },
})

export const putRecipeReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    }).describe('Payload for reviews')['~standard'],
  },
  json: { '~standard': API2ControllersWebAPIReviewControllerReviewRequestSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIReviewSchema['~standard'] },
})

export const getRecipeReviewReviewIdRepliesHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelAPIReplySchema).array()['~standard'] },
})

export const postRecipeReviewReviewIdRepliesHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  form: { '~standard': API2ControllersWebAPIReviewControllerPostReplyReqSchema['~standard'] },
  json: { '~standard': API2ControllersWebAPIReviewControllerPostReplyReqSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIReplySchema['~standard'] },
})

export const postRecipeScanHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getRecipeStepsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSchema['~standard'] },
})

export const getRecipeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSchema['~standard'] },
})

export const deleteRecipeIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeIdZapHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postRecipeRecipeIdFeedbackHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: { '~standard': API2ModelsRecipesFeedbackDTOSchema['~standard'] },
  json: { '~standard': API2ModelsRecipesFeedbackDTOSchema['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const postRecipeRecipeIdImageHandler = defineHandler({
  param: { '~standard': type({ recipeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeRecipeIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelAPIImageSchema).array()['~standard'] },
})

export const postRecipeRecipeIdNoteHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  json: { '~standard': API2ControllersWebAPINoteControllerNoteRequestSchema['~standard'] },
  response: { '~standard': BigOvenModelAPI2RecipeNoteSchema['~standard'] },
})

export const getRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPIRecipeNoteSchema['~standard'] },
})

export const putRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  json: { '~standard': API2ControllersWebAPINoteControllerNoteRequestSchema['~standard'] },
  response: { '~standard': BigOvenModelAPIRecipeNoteSchema['~standard'] },
})

export const deleteRecipeRecipeIdNoteNoteIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeRecipeIdNotesHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPIRecipeNoteListSchema['~standard'] },
})

export const getRecipeRecipeIdPhotosHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema['~standard'],
  },
})

export const getRecipeRecipeIdRelatedHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSearchResultSchema['~standard'] },
})

export const getRecipeRecipeIdReviewHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPIReviewSchema['~standard'] },
})

export const postRecipeRecipeIdReviewHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    }).describe('Payload for reviews')['~standard'],
  },
  json: { '~standard': API2ControllersWebAPIReviewControllerReviewRequestSchema['~standard'] },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPIReviewSchema['~standard'] },
})

export const putRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    )['~standard'],
  },
  json: {
    '~standard': API2ControllersWebAPIReviewControllerReviewRequestLegacySchema['~standard'],
  },
  response: { '~standard': BigOvenModelAPIReviewSchema['~standard'] },
})

export const deleteRecipeRecipeIdReviewReviewIdHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SystemObjectSchema['~standard'] },
})

export const getRecipeRecipeIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelAPIReviewSchema).array()['~standard'] },
})

export const getRecipeRecipeIdScansHandler = defineHandler({
  param: {
    '~standard': type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelAPIImageSchema).array()['~standard'] },
})

export const getRecipesHandler = defineHandler({
  query: {
    '~standard': type({
      'any_kw?': 'string',
      'folder?': 'string',
      'coll?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
      'title_kw?': 'string',
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': 'string',
      'token?': 'string',
      'photos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'boostmine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_cat?': 'string',
      'exclude_cat?': 'string',
      'include_primarycat?': 'string',
      'exclude_primarycat?': 'string',
      'include_ing?': 'string',
      'exclude_ing?': 'string',
      'cuisine?': 'string',
      'db?': 'string',
      'userset?': 'string',
      'servingsMin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'totalMins?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxIngredients?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minIngredients?': type('string')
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
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'vtn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'vgn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chs?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'glf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ntf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'dyf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sff?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'slf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tnf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wmf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rmf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cps?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'champion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSearchResultSchema['~standard'] },
})

export const getRecipesRandomHandler = defineHandler({
  response: { '~standard': BigOvenModelAPIRecipeSchema['~standard'] },
})

export const getRecipesRavesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelRecipeInfoReviewTuple2Schema).array()['~standard'] },
})

export const getRecipesRecentviewsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(BigOvenModelRecipeInfoDateTuple2Schema).array()['~standard'] },
})

export const getRecipesTop25randomHandler = defineHandler({
  query: {
    '~standard': type({
      'any_kw?': 'string',
      'folder?': 'string',
      'coll?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
      'title_kw?': 'string',
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'username?': 'string',
      'token?': 'string',
      'photos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'boostmine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_cat?': 'string',
      'exclude_cat?': 'string',
      'include_primarycat?': 'string',
      'exclude_primarycat?': 'string',
      'include_ing?': 'string',
      'exclude_ing?': 'string',
      'cuisine?': 'string',
      'db?': 'string',
      'userset?': 'string',
      'servingsMin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'totalMins?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxIngredients?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minIngredients?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'vtn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'vgn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chs?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'glf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ntf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'dyf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sff?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'slf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tnf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wmf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rmf?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cps?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'champion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BigOvenModelAPI2RecipeSearchResultSchema['~standard'] },
})

export const getRecipesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': API2ModelsRecipesRecipeResponseSchema['~standard'] },
})
