import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = type({
  'items?': type('string').describe('Gets or sets the items.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.GroceryListController.DepartmentModel' })

export type API2ControllersWebAPIGroceryListControllerDepartmentModel =
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema = type({
  'text?': type('string').describe('Gets or sets the text.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListAddLineRequest' })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema = type({
  'markAsPending?': type('boolean').describe('Gets or sets the mark as pending.'),
  'recipeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the recipe identifier.',
  ),
  'scale?': type('number').describe('Gets or sets the scale.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListRecipeRequest' })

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
}).configure({ ref: 'BigOven.Model.API.Grocery.Item' })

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
}).configure({ ref: 'BigOven.Model.API.UserInfo' })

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
}).configure({ ref: 'BigOven.Model.API.RecipeInfo' })

export type BigOvenModelAPIRecipeInfo = typeof BigOvenModelAPIRecipeInfoSchema.infer

export const BigOvenModelAPIGroceryGroceryListSchema = type({
  'Items?': type(BigOvenModelAPIGroceryItemSchema).array(),
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Recipes?': type(BigOvenModelAPIRecipeInfoSchema).array(),
  'VersionGuid?': 'string',
}).configure({ ref: 'BigOven.Model.API.Grocery.GroceryList' })

export type BigOvenModelAPIGroceryGroceryList = typeof BigOvenModelAPIGroceryGroceryListSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema = type({
  'list?': BigOvenModelAPIGroceryGroceryListSchema,
  'since?': type('string').describe('Gets or sets the since.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListSyncRequest' })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest =
  typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema.infer

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema = type({
  'department?': type('string').describe('Gets or sets the department.'),
  'name?': type('string').describe('Gets or sets the name.'),
  'notes?': type('string').describe('Gets or sets the notes.'),
  'quantity?': type('string').describe('Gets or sets the quantity.'),
  'unit?': type('string').describe('Gets or sets the unit.'),
})
  .describe('')
  .configure({
    ref: 'API2.Controllers.WebAPI.GroceryListController.PostToGroceryListRecipeRequest',
  })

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
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.GroceryListController.UpdateItemByGuidRequest' })

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest =
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema.infer

export const BigOvenModelAPI2UserInfoTinyxSchema = type({
  'FirstName?': 'string',
  'LastName?': 'string',
  'PhotoUrl?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserName?': 'string',
}).configure({ ref: 'BigOven.Model.API2.UserInfoTinyx' })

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
}).configure({ ref: 'BigOven.Model.API2.Photo' })

export type BigOvenModelAPI2Photo = typeof BigOvenModelAPI2PhotoSchema.infer

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = type({
  'ResultCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gets or sets the result count.',
  ),
  'Results?': type(BigOvenModelAPI2PhotoSchema).array().describe('Gets or sets the results.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.ImagesController.RecipePhotosResponse' })

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse =
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema.infer

export const API2ControllersWebAPIMeControllerOptionSchema = type({
  'Description?': type('string').describe('Gets or sets the description.'),
  'Key?': type('string').describe('Gets or sets the key.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.MeController.Option' })

export type API2ControllersWebAPIMeControllerOption =
  typeof API2ControllersWebAPIMeControllerOptionSchema.infer

export const API2ControllersWebAPIMeControllerEatingStyleSchema = type({
  'Options?': type(API2ControllersWebAPIMeControllerOptionSchema)
    .array()
    .describe('Gets or sets the options.'),
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.MeController.EatingStyle' })

export type API2ControllersWebAPIMeControllerEatingStyle =
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema.infer

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = type({
  'EatingStyle?': API2ControllersWebAPIMeControllerEatingStyleSchema,
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.MeController.PreferenceOptions' })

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
})
  .describe('')
  .configure({ ref: 'API2.Controllers.WebAPI.NoteController.NoteRequest' })

export type API2ControllersWebAPINoteControllerNoteRequest =
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema.infer

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = type({
  'Comment?': type('string').describe(
    'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
  ),
})
  .describe('Reply request parameters')
  .configure({ ref: 'API2.Controllers.WebAPI.ReviewController.PostReplyReq' })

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
})
  .describe('Payload for reviews')
  .configure({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequest' })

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
})
  .describe(
    'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
  )
  .configure({ ref: 'API2.Controllers.WebAPI.ReviewController.ReviewRequestLegacy' })

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy =
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema.infer

export const API2GroceryListDepartmentResultSchema = type({
  'dept?': type('string').describe('Gets or sets the dept.'),
  'item?': type('string').describe('Gets or sets the item.'),
})
  .describe('')
  .configure({ ref: 'API2.GroceryListDepartmentResult' })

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
})
  .describe('')
  .configure({ ref: 'API2.Models.Accounting' })

export type API2ModelsAccounting = typeof API2ModelsAccountingSchema.infer

export const API2ModelsLocationSchema = type({
  'City?': type('string').describe(''),
  'Country?': type('string').describe(''),
  'DMA?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
})
  .describe('')
  .configure({ ref: 'API2.Models.Location' })

export type API2ModelsLocation = typeof API2ModelsLocationSchema.infer

export const API2ModelsPersonalSchema = type({
  'Email?': type('string').describe(''),
  'Location?': API2ModelsLocationSchema,
})
  .describe('Personal level info -- email, location, etc.')
  .configure({ ref: 'API2.Models.Personal' })

export type API2ModelsPersonal = typeof API2ModelsPersonalSchema.infer

export const API2ModelsPreferenceSchema = type({ 'EatingStyle?': type('string').describe('') })
  .describe('')
  .configure({ ref: 'API2.Models.Preference' })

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
})
  .describe('')
  .configure({ ref: 'API2.Models.Counts' })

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
})
  .describe('')
  .configure({ ref: 'API2.Models.Profile' })

export type API2ModelsProfile = typeof API2ModelsProfileSchema.infer

export const API2ModelsBigOvenUserSchema = type({
  'Accounting?': API2ModelsAccountingSchema,
  'BOAuthToken?': type('string').describe('The user-specific authentication token'),
  'LastChangeLogID?': type('string').describe('Last change log'),
  'Personal?': API2ModelsPersonalSchema,
  'Preferences?': API2ModelsPreferenceSchema,
  'Profile?': API2ModelsProfileSchema,
})
  .describe('An API2 wrapper object for a user')
  .configure({ ref: 'API2.Models.BigOvenUser' })

export type API2ModelsBigOvenUser = typeof API2ModelsBigOvenUserSchema.infer

export const API2ModelsRecipesFeedbackDTOSchema = type({ 'feedback?': 'string' }).configure({
  ref: 'API2.Models.Recipes.FeedbackDTO',
})

export type API2ModelsRecipesFeedbackDTO = typeof API2ModelsRecipesFeedbackDTOSchema.infer

export const BigOvenModelAPIIngredientInfoSchema = type({
  'Department?': 'string',
  'MasterIngredientID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'UsuallyOnHand?': 'boolean',
}).configure({ ref: 'BigOven.Model.API.IngredientInfo' })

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
}).configure({ ref: 'BigOven.Model.API.Ingredient' })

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
}).configure({ ref: 'BigOven.Model.API.NutritionInfo' })

export type BigOvenModelAPINutritionInfo = typeof BigOvenModelAPINutritionInfoSchema.infer

export const BigOvenModelInstructionStepSchema = type({
  'EndGantt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StartGantt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Text?': 'string',
}).configure({ ref: 'BigOven.Model.InstructionStep' })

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
})
  .describe('DTO used to return the details of a recipe video')
  .configure({ ref: 'API2.Models.Recipes.RecipeVideoResponse' })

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
})
  .describe('DTO used to return a recipe with videos')
  .configure({ ref: 'API2.Models.Recipes.RecipeResponse' })

export type API2ModelsRecipesRecipeResponse = typeof API2ModelsRecipesRecipeResponseSchema.infer

export const SystemObjectSchema = type({}).configure({ ref: 'System.Object' })

export type SystemObject = typeof SystemObjectSchema.infer

export const API2ResultSchema = type({
  'Data?': SystemObjectSchema,
  'Message?': 'string',
  'StatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'API2.Result' })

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
}).configure({ ref: 'BigOven.Model.API.Image' })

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
}).configure({ ref: 'BigOven.Model.API.Recipe' })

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
}).configure({ ref: 'BigOven.Model.API.RecipeNote' })

export type BigOvenModelAPIRecipeNote = typeof BigOvenModelAPIRecipeNoteSchema.infer

export const BigOvenModelAPIRecipeNoteListSchema = type({
  'ResultCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Results?': type(BigOvenModelAPIRecipeNoteSchema).array(),
}).configure({ ref: 'BigOven.Model.API.RecipeNoteList' })

export type BigOvenModelAPIRecipeNoteList = typeof BigOvenModelAPIRecipeNoteListSchema.infer

export const BigOvenModelAPIUserInfoTinySchema = type({
  'FirstName?': 'string',
  'LastName?': 'string',
  'PhotoUrl?': 'string',
  'UserID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserName?': 'string',
}).configure({ ref: 'BigOven.Model.API.UserInfoTiny' })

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
}).configure({ ref: 'BigOven.Model.API.Reply' })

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
})
  .export()
  .BigOvenModelAPIReviewSchema.configure({ ref: 'BigOven.Model.API.Review' })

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
}).configure({ ref: 'BigOven.Model.API2.RecipeInfox' })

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
}).configure({ ref: 'BigOven.Model.API2.CollectionInfo' })

export type BigOvenModelAPI2CollectionInfo = typeof BigOvenModelAPI2CollectionInfoSchema.infer

export const BigOvenModelAPI2GroceryListSchema = type({
  'Items?': type(BigOvenModelAPIGroceryItemSchema).array(),
  'LastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Recipes?': type(BigOvenModelAPI2RecipeInfoxSchema).array(),
  'VersionGuid?': 'string',
}).configure({ ref: 'BigOven.Model.API2.GroceryList' })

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
}).configure({ ref: 'BigOven.Model.API2.Recipe' })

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
}).configure({ ref: 'BigOven.Model.API2.RecipeNote' })

export type BigOvenModelAPI2RecipeNote = typeof BigOvenModelAPI2RecipeNoteSchema.infer

export const BigOvenModelAPI2RecipeSearchResultSchema = type({
  'ResultCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Results?': type(BigOvenModelAPI2RecipeInfoxSchema).array(),
  'SpellSuggest?': 'string',
}).configure({ ref: 'BigOven.Model.API2.RecipeSearchResult' })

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
}).configure({ ref: 'BigOven.Model.RecipeCategory' })

export type BigOvenModelRecipeCategory = typeof BigOvenModelRecipeCategorySchema.infer

export const BigOvenModelRecipeInfoDateTuple2Schema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'recipeInfo?': BigOvenModelAPI2RecipeInfoxSchema,
}).configure({ ref: 'BigOven.Model.RecipeInfoDateTuple2' })

export type BigOvenModelRecipeInfoDateTuple2 = typeof BigOvenModelRecipeInfoDateTuple2Schema.infer

export const BigOvenModelRecipeInfoReviewTuple2Schema = type({
  'RecipeInfo?': BigOvenModelAPI2RecipeInfoxSchema,
  'Review?': BigOvenModelAPIReviewSchema,
}).configure({ ref: 'BigOven.Model.RecipeInfoReviewTuple2' })

export type BigOvenModelRecipeInfoReviewTuple2 =
  typeof BigOvenModelRecipeInfoReviewTuple2Schema.infer

export const BigOvenModelRecipeInfoTinySchema = type({
  'ImageURL?': 'string',
  'QualityScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RecipeID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Servings?': 'number',
  'Title?': 'string',
}).configure({ ref: 'BigOven.Model.RecipeInfoTiny' })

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
}).configure({ ref: 'BigOven.Model.ShoppingListLine' })

export type BigOvenModelShoppingListLine = typeof BigOvenModelShoppingListLineSchema.infer

export const BigOvenResultSchema = type({
  'Data?': SystemObjectSchema,
  'Message?': 'string',
  'StatusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'BigOven.Result' })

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
