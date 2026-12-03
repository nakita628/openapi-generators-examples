import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const API2ControllersWebAPIGroceryListControllerDepartmentModelSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the items.' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.GroceryListController.DepartmentModel' })

export type API2ControllersWebAPIGroceryListControllerDepartmentModel = Schema.Schema.Type<
  typeof API2ControllersWebAPIGroceryListControllerDepartmentModelSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema =
  Schema.Struct({
    text: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the text.' })),
  })
    .annotate({ description: '' })
    .annotate({
      identifier: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListAddLineRequest',
    })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequest =
  Schema.Schema.Type<
    typeof API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema
  >

export const API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema =
  Schema.Struct({
    markAsPending: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Gets or sets the mark as pending.' }),
    ),
    recipeId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Gets or sets the recipe identifier.',
      }),
    ),
    scale: Schema.optionalKey(Schema.Number.annotate({ description: 'Gets or sets the scale.' })),
  })
    .annotate({ description: '' })
    .annotate({
      identifier: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListRecipeRequest',
    })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequest =
  Schema.Schema.Type<
    typeof API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema
  >

export const BigOvenModelAPIGroceryItemSchema = Schema.Struct({
  BigOvenObject: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Department: Schema.optionalKey(Schema.String),
  DisplayQuantity: Schema.optionalKey(Schema.String),
  GUID: Schema.optionalKey(Schema.String),
  IsChecked: Schema.optionalKey(Schema.Boolean),
  ItemID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  LocalStatus: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Notes: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ThirdPartyURL: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.Grocery.Item' })

export type BigOvenModelAPIGroceryItem = Schema.Schema.Type<typeof BigOvenModelAPIGroceryItemSchema>

export const BigOvenModelAPIUserInfoSchema = Schema.Struct({
  FirstName: Schema.optionalKey(Schema.String),
  ImageUrl48: Schema.optionalKey(Schema.String),
  IsKitchenHelper: Schema.optionalKey(Schema.Boolean),
  IsPremium: Schema.optionalKey(Schema.Boolean),
  IsUsingRecurly: Schema.optionalKey(Schema.Boolean),
  LastName: Schema.optionalKey(Schema.String),
  MemberSince: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  PhotoUrl: Schema.optionalKey(Schema.String),
  PhotoUrl48: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  PremiumExpiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserName: Schema.optionalKey(Schema.String),
  WebUrl: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'BigOven.Model.API.UserInfo' })

export type BigOvenModelAPIUserInfo = Schema.Schema.Type<typeof BigOvenModelAPIUserInfoSchema>

export const BigOvenModelAPIRecipeInfoSchema = Schema.Struct({
  BookmarkURL: Schema.optionalKey(Schema.String),
  Category: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Cuisine: Schema.optionalKey(Schema.String),
  HasVideos: Schema.optionalKey(Schema.Boolean),
  HeroPhotoUrl: Schema.optionalKey(Schema.String),
  HideFromPublicSearch: Schema.optionalKey(Schema.Boolean),
  ImageURL: Schema.optionalKey(Schema.String),
  ImageURL120: Schema.optionalKey(Schema.String),
  IsBookmark: Schema.optionalKey(Schema.Boolean),
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Microcategory: Schema.optionalKey(Schema.String),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
  QualityScore: Schema.optionalKey(Schema.Number),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StarRating: Schema.optionalKey(Schema.Number),
  StarRatingIMG: Schema.optionalKey(Schema.String),
  Subcategory: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  TotalTries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  WebURL: Schema.optionalKey(Schema.String),
  YieldNumber: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'BigOven.Model.API.RecipeInfo' })

export type BigOvenModelAPIRecipeInfo = Schema.Schema.Type<typeof BigOvenModelAPIRecipeInfoSchema>

export const BigOvenModelAPIGroceryGroceryListSchema = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(BigOvenModelAPIGroceryItemSchema)),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Recipes: Schema.optionalKey(Schema.Array(BigOvenModelAPIRecipeInfoSchema)),
  VersionGuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.Grocery.GroceryList' })

export type BigOvenModelAPIGroceryGroceryList = Schema.Schema.Type<
  typeof BigOvenModelAPIGroceryGroceryListSchema
>

export const API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema =
  Schema.Struct({
    list: Schema.optionalKey(BigOvenModelAPIGroceryGroceryListSchema),
    since: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the since.' })),
  })
    .annotate({ description: '' })
    .annotate({
      identifier: 'API2.Controllers.WebAPI.GroceryListController.PostGroceryListSyncRequest',
    })

export type API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequest =
  Schema.Schema.Type<
    typeof API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema
  >

export const API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema =
  Schema.Struct({
    department: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the department.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    notes: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the notes.' })),
    quantity: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the quantity.' }),
    ),
    unit: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the unit.' })),
  })
    .annotate({ description: '' })
    .annotate({
      identifier: 'API2.Controllers.WebAPI.GroceryListController.PostToGroceryListRecipeRequest',
    })

export type API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequest =
  Schema.Schema.Type<
    typeof API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema
  >

export const API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema =
  Schema.Struct({
    department: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the department.' }),
    ),
    guid: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the unique identifier.' }),
    ),
    ischecked: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Gets or sets the ischecked.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the name.' })),
    notes: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the notes.' })),
    quantity: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gets or sets the quantity.' }),
    ),
    unit: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the unit.' })),
  })
    .annotate({ description: '' })
    .annotate({
      identifier: 'API2.Controllers.WebAPI.GroceryListController.UpdateItemByGuidRequest',
    })

export type API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequest = Schema.Schema.Type<
  typeof API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema
>

export const BigOvenModelAPI2UserInfoTinyxSchema = Schema.Struct({
  FirstName: Schema.optionalKey(Schema.String),
  LastName: Schema.optionalKey(Schema.String),
  PhotoUrl: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.UserInfoTinyx' })

export type BigOvenModelAPI2UserInfoTinyx = Schema.Schema.Type<
  typeof BigOvenModelAPI2UserInfoTinyxSchema
>

export const BigOvenModelAPI2PhotoSchema = Schema.Struct({
  Caption: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(Schema.String),
  ImageID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  IsPrimary: Schema.optionalKey(Schema.Boolean),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PhotoUrl: Schema.optionalKey(Schema.String),
  Poster: Schema.optionalKey(BigOvenModelAPI2UserInfoTinyxSchema),
}).annotate({ identifier: 'BigOven.Model.API2.Photo' })

export type BigOvenModelAPI2Photo = Schema.Schema.Type<typeof BigOvenModelAPI2PhotoSchema>

export const API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema = Schema.Struct({
  ResultCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets the result count.',
    }),
  ),
  Results: Schema.optionalKey(
    Schema.Array(BigOvenModelAPI2PhotoSchema).annotate({
      description: 'Gets or sets the results.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.ImagesController.RecipePhotosResponse' })

export type API2ControllersWebAPIImagesControllerRecipePhotosResponse = Schema.Schema.Type<
  typeof API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema
>

export const API2ControllersWebAPIMeControllerOptionSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the description.' }),
  ),
  Key: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the key.' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.MeController.Option' })

export type API2ControllersWebAPIMeControllerOption = Schema.Schema.Type<
  typeof API2ControllersWebAPIMeControllerOptionSchema
>

export const API2ControllersWebAPIMeControllerEatingStyleSchema = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Array(API2ControllersWebAPIMeControllerOptionSchema).annotate({
      description: 'Gets or sets the options.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.MeController.EatingStyle' })

export type API2ControllersWebAPIMeControllerEatingStyle = Schema.Schema.Type<
  typeof API2ControllersWebAPIMeControllerEatingStyleSchema
>

export const API2ControllersWebAPIMeControllerPreferenceOptionsSchema = Schema.Struct({
  EatingStyle: Schema.optionalKey(API2ControllersWebAPIMeControllerEatingStyleSchema),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.MeController.PreferenceOptions' })

export type API2ControllersWebAPIMeControllerPreferenceOptions = Schema.Schema.Type<
  typeof API2ControllersWebAPIMeControllerPreferenceOptionsSchema
>

export const API2ControllersWebAPINoteControllerNoteRequestSchema = Schema.Struct({
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the creation date.' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the date.' }),
  ),
  DateDT: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the date dt.' })),
  GUID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the unique identifier.' }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the identifier.' }),
  ),
  Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the notes.' })),
  People: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the people.' })),
  RecipeID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets the recipe identifier.',
    }),
  ),
  UserID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets or sets the user identifier.',
    }),
  ),
  Variations: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the variations.' }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.NoteController.NoteRequest' })

export type API2ControllersWebAPINoteControllerNoteRequest = Schema.Schema.Type<
  typeof API2ControllersWebAPINoteControllerNoteRequestSchema
>

export const API2ControllersWebAPIReviewControllerPostReplyReqSchema = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
    }),
  ),
})
  .annotate({ description: 'Reply request parameters' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.ReviewController.PostReplyReq' })

export type API2ControllersWebAPIReviewControllerPostReplyReq = Schema.Schema.Type<
  typeof API2ControllersWebAPIReviewControllerPostReplyReqSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestSchema = Schema.Struct({
  ActiveMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
    }),
  ),
  Comment: Schema.optionalKey(Schema.String.annotate({ description: 'The notes' })),
  MakeAgain: Schema.optionalKey(Schema.String.annotate({ description: '"yes" or "no"' })),
  StarRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '1, 2, 3, 4, or 5' }),
  ),
  TotalMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
    }),
  ),
})
  .annotate({ description: 'Payload for reviews' })
  .annotate({ identifier: 'API2.Controllers.WebAPI.ReviewController.ReviewRequest' })

export type API2ControllersWebAPIReviewControllerReviewRequest = Schema.Schema.Type<
  typeof API2ControllersWebAPIReviewControllerReviewRequestSchema
>

export const API2ControllersWebAPIReviewControllerReviewRequestLegacySchema = Schema.Struct({
  ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Comment: Schema.optionalKey(Schema.String),
  GUID: Schema.optionalKey(Schema.String),
  MakeAgain: Schema.optionalKey(Schema.String),
  ParentID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StarRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})
  .annotate({
    description:
      'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
  })
  .annotate({ identifier: 'API2.Controllers.WebAPI.ReviewController.ReviewRequestLegacy' })

export type API2ControllersWebAPIReviewControllerReviewRequestLegacy = Schema.Schema.Type<
  typeof API2ControllersWebAPIReviewControllerReviewRequestLegacySchema
>

export const API2GroceryListDepartmentResultSchema = Schema.Struct({
  dept: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the dept.' })),
  item: Schema.optionalKey(Schema.String.annotate({ description: 'Gets or sets the item.' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.GroceryListDepartmentResult' })

export type API2GroceryListDepartmentResult = Schema.Schema.Type<
  typeof API2GroceryListDepartmentResultSchema
>

export const API2ModelsAccountingSchema = Schema.Struct({
  CreditBalance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '' }),
  ),
  MemberSince: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '' }),
  ),
  PremiumExpiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '' }),
  ),
  UserLevel: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Models.Accounting' })

export type API2ModelsAccounting = Schema.Schema.Type<typeof API2ModelsAccountingSchema>

export const API2ModelsLocationSchema = Schema.Struct({
  City: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  Country: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  DMA: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ description: '' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Models.Location' })

export type API2ModelsLocation = Schema.Schema.Type<typeof API2ModelsLocationSchema>

export const API2ModelsPersonalSchema = Schema.Struct({
  Email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  Location: Schema.optionalKey(API2ModelsLocationSchema),
})
  .annotate({ description: 'Personal level info -- email, location, etc.' })
  .annotate({ identifier: 'API2.Models.Personal' })

export type API2ModelsPersonal = Schema.Schema.Type<typeof API2ModelsPersonalSchema>

export const API2ModelsPreferenceSchema = Schema.Struct({
  EatingStyle: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Models.Preference' })

export type API2ModelsPreference = Schema.Schema.Type<typeof API2ModelsPreferenceSchema>

export const API2ModelsCountsSchema = Schema.Struct({
  AddedCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  FollowersCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  FollowingCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  PrivateRecipeCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  PublicRecipeCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  TotalRecipes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Models.Counts' })

export type API2ModelsCounts = Schema.Schema.Type<typeof API2ModelsCountsSchema>

export const API2ModelsProfileSchema = Schema.Struct({
  AboutMe: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  BackgroundUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  Counts: Schema.optionalKey(API2ModelsCountsSchema),
  FirstName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  FullName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  HomeUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  LastName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  PhotoUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  UserID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '' }),
  ),
  UserName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'API2.Models.Profile' })

export type API2ModelsProfile = Schema.Schema.Type<typeof API2ModelsProfileSchema>

export const API2ModelsBigOvenUserSchema = Schema.Struct({
  Accounting: Schema.optionalKey(API2ModelsAccountingSchema),
  BOAuthToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-specific authentication token' }),
  ),
  LastChangeLogID: Schema.optionalKey(Schema.String.annotate({ description: 'Last change log' })),
  Personal: Schema.optionalKey(API2ModelsPersonalSchema),
  Preferences: Schema.optionalKey(API2ModelsPreferenceSchema),
  Profile: Schema.optionalKey(API2ModelsProfileSchema),
})
  .annotate({ description: 'An API2 wrapper object for a user' })
  .annotate({ identifier: 'API2.Models.BigOvenUser' })

export type API2ModelsBigOvenUser = Schema.Schema.Type<typeof API2ModelsBigOvenUserSchema>

export const API2ModelsRecipesFeedbackDTOSchema = Schema.Struct({
  feedback: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'API2.Models.Recipes.FeedbackDTO' })

export type API2ModelsRecipesFeedbackDTO = Schema.Schema.Type<
  typeof API2ModelsRecipesFeedbackDTOSchema
>

export const BigOvenModelAPIIngredientInfoSchema = Schema.Struct({
  Department: Schema.optionalKey(Schema.String),
  MasterIngredientID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  UsuallyOnHand: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'BigOven.Model.API.IngredientInfo' })

export type BigOvenModelAPIIngredientInfo = Schema.Schema.Type<
  typeof BigOvenModelAPIIngredientInfoSchema
>

export const BigOvenModelAPIIngredientSchema = Schema.Struct({
  DisplayIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DisplayQuantity: Schema.optionalKey(Schema.String),
  HTMLName: Schema.optionalKey(Schema.String),
  IngredientID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  IngredientInfo: Schema.optionalKey(BigOvenModelAPIIngredientInfoSchema),
  IsHeading: Schema.optionalKey(Schema.Boolean),
  IsLinked: Schema.optionalKey(Schema.Boolean),
  MetricDisplayQuantity: Schema.optionalKey(Schema.String),
  MetricQuantity: Schema.optionalKey(Schema.Number),
  MetricUnit: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  PreparationNotes: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.Ingredient' })

export type BigOvenModelAPIIngredient = Schema.Schema.Type<typeof BigOvenModelAPIIngredientSchema>

export const BigOvenModelAPINutritionInfoSchema = Schema.Struct({
  CaloriesFromFat: Schema.optionalKey(Schema.Number),
  Cholesterol: Schema.optionalKey(Schema.Number),
  CholesterolPct: Schema.optionalKey(Schema.Number),
  DietaryFiber: Schema.optionalKey(Schema.Number),
  DietaryFiberPct: Schema.optionalKey(Schema.Number),
  MonoFat: Schema.optionalKey(Schema.Number),
  PolyFat: Schema.optionalKey(Schema.Number),
  Potassium: Schema.optionalKey(Schema.Number),
  PotassiumPct: Schema.optionalKey(Schema.Number),
  Protein: Schema.optionalKey(Schema.Number),
  ProteinPct: Schema.optionalKey(Schema.Number),
  SatFat: Schema.optionalKey(Schema.Number),
  SatFatPct: Schema.optionalKey(Schema.Number),
  SingularYieldUnit: Schema.optionalKey(Schema.String),
  Sodium: Schema.optionalKey(Schema.Number),
  SodiumPct: Schema.optionalKey(Schema.Number),
  Sugar: Schema.optionalKey(Schema.Number),
  TotalCalories: Schema.optionalKey(Schema.Number),
  TotalCarbs: Schema.optionalKey(Schema.Number),
  TotalCarbsPct: Schema.optionalKey(Schema.Number),
  TotalFat: Schema.optionalKey(Schema.Number),
  TotalFatPct: Schema.optionalKey(Schema.Number),
  TransFat: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'BigOven.Model.API.NutritionInfo' })

export type BigOvenModelAPINutritionInfo = Schema.Schema.Type<
  typeof BigOvenModelAPINutritionInfoSchema
>

export const BigOvenModelInstructionStepSchema = Schema.Struct({
  EndGantt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StartGantt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.InstructionStep' })

export type BigOvenModelInstructionStep = Schema.Schema.Type<
  typeof BigOvenModelInstructionStepSchema
>

export const API2ModelsRecipesRecipeVideoResponseSchema = Schema.Struct({
  InsertedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets or sets the date the video was added.' }),
  ),
  IsPrimaryVideo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Gets or sets a value indicating whether the video is the primary video of the recipe.',
    }),
  ),
  MediaId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the JWPlayer media id.' }),
  ),
  VidId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Gets or sets the video id.' }),
  ),
})
  .annotate({ description: 'DTO used to return the details of a recipe video' })
  .annotate({ identifier: 'API2.Models.Recipes.RecipeVideoResponse' })

export type API2ModelsRecipesRecipeVideoResponse = Schema.Schema.Type<
  typeof API2ModelsRecipesRecipeVideoResponseSchema
>

export const API2ModelsRecipesRecipeResponseSchema = Schema.Struct({
  ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AdTags: Schema.optionalKey(Schema.String),
  AdminBoost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AllCategoriesText: Schema.optionalKey(Schema.String),
  BookmarkImageURL: Schema.optionalKey(Schema.String),
  BookmarkSiteLogo: Schema.optionalKey(Schema.String),
  BookmarkURL: Schema.optionalKey(Schema.String),
  Category: Schema.optionalKey(Schema.String),
  Collection: Schema.optionalKey(Schema.String),
  CollectionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Cuisine: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FavoriteCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ImageSquares: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  ImageURL: Schema.optionalKey(Schema.String),
  Ingredients: Schema.optionalKey(Schema.Array(BigOvenModelAPIIngredientSchema)),
  IngredientsTextBlock: Schema.optionalKey(Schema.String),
  Instructions: Schema.optionalKey(Schema.String),
  IsBookmark: Schema.optionalKey(Schema.Boolean),
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  IsRecipeScan: Schema.optionalKey(Schema.Boolean),
  IsSponsored: Schema.optionalKey(Schema.Boolean),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MedalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MenuCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Microcategory: Schema.optionalKey(Schema.String),
  NotesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  NutritionInfo: Schema.optionalKey(BigOvenModelAPINutritionInfoSchema),
  PhotoUrl: Schema.optionalKey(Schema.String),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
  PrimaryIngredient: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StarRating: Schema.optionalKey(Schema.Number),
  Steps: Schema.optionalKey(Schema.Array(BigOvenModelInstructionStepSchema)),
  Subcategory: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VariantOfRecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VerifiedByClass: Schema.optionalKey(Schema.String),
  VerifiedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Videos: Schema.optionalKey(
    Schema.Array(API2ModelsRecipesRecipeVideoResponseSchema).annotate({
      description:
        'Gets or sets the recipe videos, i.e. a list of type {API2.Models.Recipes.RecipeVideoResponse}',
    }),
  ),
  WebURL: Schema.optionalKey(Schema.String),
  YieldNumber: Schema.optionalKey(Schema.Number),
  YieldUnit: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'DTO used to return a recipe with videos' })
  .annotate({ identifier: 'API2.Models.Recipes.RecipeResponse' })

export type API2ModelsRecipesRecipeResponse = Schema.Schema.Type<
  typeof API2ModelsRecipesRecipeResponseSchema
>

export const SystemObjectSchema = Schema.Struct({}).annotate({ identifier: 'System.Object' })

export type SystemObject = Schema.Schema.Type<typeof SystemObjectSchema>

export const API2ResultSchema = Schema.Struct({
  Data: Schema.optionalKey(SystemObjectSchema),
  Message: Schema.optionalKey(Schema.String),
  StatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'API2.Result' })

export type API2Result = Schema.Schema.Type<typeof API2ResultSchema>

export const BigOvenModelAPIImageSchema = Schema.Struct({
  Caption: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(Schema.String),
  ImageID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ImageSquares: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  ImageURL: Schema.optionalKey(Schema.String),
  ImageURL120: Schema.optionalKey(Schema.String),
  ImageURL128: Schema.optionalKey(Schema.String),
  ImageURL200: Schema.optionalKey(Schema.String),
  ImageURL256: Schema.optionalKey(Schema.String),
  ImageURL48: Schema.optionalKey(Schema.String),
  ImageURL64: Schema.optionalKey(Schema.String),
  IsPrimary: Schema.optionalKey(Schema.Boolean),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
}).annotate({ identifier: 'BigOven.Model.API.Image' })

export type BigOvenModelAPIImage = Schema.Schema.Type<typeof BigOvenModelAPIImageSchema>

export const BigOvenModelAPIRecipeSchema = Schema.Struct({
  ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AdTags: Schema.optionalKey(Schema.String),
  AdminBoost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AllCategoriesText: Schema.optionalKey(Schema.String),
  BookmarkImageURL: Schema.optionalKey(Schema.String),
  BookmarkSiteLogo: Schema.optionalKey(Schema.String),
  BookmarkURL: Schema.optionalKey(Schema.String),
  Category: Schema.optionalKey(Schema.String),
  Collection: Schema.optionalKey(Schema.String),
  CollectionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Cuisine: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FavoriteCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  HeroPhotoUrl: Schema.optionalKey(Schema.String),
  ImageSquares: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  ImageURL: Schema.optionalKey(Schema.String),
  Ingredients: Schema.optionalKey(Schema.Array(BigOvenModelAPIIngredientSchema)),
  IngredientsTextBlock: Schema.optionalKey(Schema.String),
  Instructions: Schema.optionalKey(Schema.String),
  IsBookmark: Schema.optionalKey(Schema.Boolean),
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  IsRecipeScan: Schema.optionalKey(Schema.Boolean),
  IsSponsored: Schema.optionalKey(Schema.Boolean),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MedalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MenuCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Microcategory: Schema.optionalKey(Schema.String),
  NotesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  NutritionInfo: Schema.optionalKey(BigOvenModelAPINutritionInfoSchema),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
  PrimaryIngredient: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StarRating: Schema.optionalKey(Schema.Number),
  Subcategory: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VariantOfRecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VerifiedByClass: Schema.optionalKey(Schema.String),
  VerifiedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  WebURL: Schema.optionalKey(Schema.String),
  YieldNumber: Schema.optionalKey(Schema.Number),
  YieldUnit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.Recipe' })

export type BigOvenModelAPIRecipe = Schema.Schema.Type<typeof BigOvenModelAPIRecipeSchema>

export const BigOvenModelAPIRecipeNoteSchema = Schema.Struct({
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Date: Schema.optionalKey(Schema.String),
  DateDT: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  GUID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Notes: Schema.optionalKey(Schema.String),
  People: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Variations: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.RecipeNote' })

export type BigOvenModelAPIRecipeNote = Schema.Schema.Type<typeof BigOvenModelAPIRecipeNoteSchema>

export const BigOvenModelAPIRecipeNoteListSchema = Schema.Struct({
  ResultCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Results: Schema.optionalKey(Schema.Array(BigOvenModelAPIRecipeNoteSchema)),
}).annotate({ identifier: 'BigOven.Model.API.RecipeNoteList' })

export type BigOvenModelAPIRecipeNoteList = Schema.Schema.Type<
  typeof BigOvenModelAPIRecipeNoteListSchema
>

export const BigOvenModelAPIUserInfoTinySchema = Schema.Struct({
  FirstName: Schema.optionalKey(Schema.String),
  LastName: Schema.optionalKey(Schema.String),
  PhotoUrl: Schema.optionalKey(Schema.String),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.UserInfoTiny' })

export type BigOvenModelAPIUserInfoTiny = Schema.Schema.Type<
  typeof BigOvenModelAPIUserInfoTinySchema
>

export const BigOvenModelAPIReplySchema = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ID: Schema.optionalKey(Schema.String),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoTinySchema),
  ReviewID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API.Reply' })

export type BigOvenModelAPIReply = Schema.Schema.Type<typeof BigOvenModelAPIReplySchema>

type BigOvenModelAPIReviewType = {
  ActiveMinutes?: number
  Comment?: string
  CreationDate?: string
  FeaturedReply?: Schema.Schema.Type<typeof BigOvenModelAPIReplySchema>
  GUID?: string
  ID?: string
  LastModified?: string
  ParentID?: number
  Poster?: Schema.Schema.Type<typeof BigOvenModelAPIUserInfoSchema>
  Replies?: readonly BigOvenModelAPIReviewType[]
  ReplyCount?: number
  ReviewID?: number
  StarRating?: number
  TotalMinutes?: number
}

export const BigOvenModelAPIReviewSchema: Schema.Codec<BigOvenModelAPIReviewType, unknown> =
  Schema.Struct({
    ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    Comment: Schema.optionalKey(Schema.String),
    CreationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    FeaturedReply: Schema.optionalKey(BigOvenModelAPIReplySchema),
    GUID: Schema.optionalKey(Schema.String),
    ID: Schema.optionalKey(Schema.String),
    LastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ParentID: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
    Replies: Schema.optionalKey(Schema.Array(Schema.suspend(() => BigOvenModelAPIReviewSchema))),
    ReplyCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ReviewID: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    StarRating: Schema.optionalKey(Schema.Number),
    TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }).annotate({ identifier: 'BigOven.Model.API.Review' })

export type BigOvenModelAPIReview = Schema.Schema.Type<typeof BigOvenModelAPIReviewSchema>

export const BigOvenModelAPI2RecipeInfoxSchema = Schema.Struct({
  Category: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Cuisine: Schema.optionalKey(Schema.String),
  HasVideos: Schema.optionalKey(Schema.Boolean),
  IsBookmark: Schema.optionalKey(Schema.Boolean),
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  IsRecipeScan: Schema.optionalKey(Schema.Boolean),
  Microcategory: Schema.optionalKey(Schema.String),
  PhotoUrl: Schema.optionalKey(Schema.String),
  Poster: Schema.optionalKey(BigOvenModelAPI2UserInfoTinyxSchema),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Servings: Schema.optionalKey(Schema.Number),
  StarRating: Schema.optionalKey(Schema.Number),
  Subcategory: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  TotalTries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  WebURL: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.RecipeInfox' })

export type BigOvenModelAPI2RecipeInfox = Schema.Schema.Type<
  typeof BigOvenModelAPI2RecipeInfoxSchema
>

export const BigOvenModelAPI2CollectionInfoSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  IsFiltered: Schema.optionalKey(Schema.Boolean),
  IsSponsored: Schema.optionalKey(Schema.Boolean),
  MobileUrl: Schema.optionalKey(Schema.String),
  PRO: Schema.optionalKey(Schema.Boolean),
  PhotoUrl: Schema.optionalKey(Schema.String),
  Results: Schema.optionalKey(Schema.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  Title: Schema.optionalKey(Schema.String),
  Token: Schema.optionalKey(Schema.String),
  WebUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.CollectionInfo' })

export type BigOvenModelAPI2CollectionInfo = Schema.Schema.Type<
  typeof BigOvenModelAPI2CollectionInfoSchema
>

export const BigOvenModelAPI2GroceryListSchema = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(BigOvenModelAPIGroceryItemSchema)),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Recipes: Schema.optionalKey(Schema.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  VersionGuid: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.GroceryList' })

export type BigOvenModelAPI2GroceryList = Schema.Schema.Type<
  typeof BigOvenModelAPI2GroceryListSchema
>

export const BigOvenModelAPI2RecipeSchema = Schema.Struct({
  ActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AdTags: Schema.optionalKey(Schema.String),
  AdminBoost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AllCategoriesText: Schema.optionalKey(Schema.String),
  BookmarkImageURL: Schema.optionalKey(Schema.String),
  BookmarkSiteLogo: Schema.optionalKey(Schema.String),
  BookmarkURL: Schema.optionalKey(Schema.String),
  Category: Schema.optionalKey(Schema.String),
  Collection: Schema.optionalKey(Schema.String),
  CollectionID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Cuisine: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FavoriteCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ImageSquares: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  ImageURL: Schema.optionalKey(Schema.String),
  Ingredients: Schema.optionalKey(Schema.Array(BigOvenModelAPIIngredientSchema)),
  IngredientsTextBlock: Schema.optionalKey(Schema.String),
  Instructions: Schema.optionalKey(Schema.String),
  IsBookmark: Schema.optionalKey(Schema.Boolean),
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  IsRecipeScan: Schema.optionalKey(Schema.Boolean),
  IsSponsored: Schema.optionalKey(Schema.Boolean),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  MaxImageSquare: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MedalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MenuCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Microcategory: Schema.optionalKey(Schema.String),
  NotesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  NutritionInfo: Schema.optionalKey(BigOvenModelAPINutritionInfoSchema),
  PhotoUrl: Schema.optionalKey(Schema.String),
  Poster: Schema.optionalKey(BigOvenModelAPIUserInfoSchema),
  PrimaryIngredient: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StarRating: Schema.optionalKey(Schema.Number),
  Steps: Schema.optionalKey(Schema.Array(BigOvenModelInstructionStepSchema)),
  Subcategory: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  TotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VariantOfRecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VerifiedByClass: Schema.optionalKey(Schema.String),
  VerifiedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  WebURL: Schema.optionalKey(Schema.String),
  YieldNumber: Schema.optionalKey(Schema.Number),
  YieldUnit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.Recipe' })

export type BigOvenModelAPI2Recipe = Schema.Schema.Type<typeof BigOvenModelAPI2RecipeSchema>

export const BigOvenModelAPI2RecipeNoteSchema = Schema.Struct({
  CreationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Date: Schema.optionalKey(Schema.String),
  DateDT: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  GUID: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Notes: Schema.optionalKey(Schema.String),
  People: Schema.optionalKey(Schema.String),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Variations: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.RecipeNote' })

export type BigOvenModelAPI2RecipeNote = Schema.Schema.Type<typeof BigOvenModelAPI2RecipeNoteSchema>

export const BigOvenModelAPI2RecipeSearchResultSchema = Schema.Struct({
  ResultCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Results: Schema.optionalKey(Schema.Array(BigOvenModelAPI2RecipeInfoxSchema)),
  SpellSuggest: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.API2.RecipeSearchResult' })

export type BigOvenModelAPI2RecipeSearchResult = Schema.Schema.Type<
  typeof BigOvenModelAPI2RecipeSearchResultSchema
>

export const BigOvenModelRecipeCategorySchema = Schema.Struct({
  Category: Schema.optionalKey(Schema.String),
  DefaultActiveMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DefaultTotalMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ParentID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PrimaryImage: Schema.optionalKey(Schema.String),
  ShortDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.RecipeCategory' })

export type BigOvenModelRecipeCategory = Schema.Schema.Type<typeof BigOvenModelRecipeCategorySchema>

export const BigOvenModelRecipeInfoDateTuple2Schema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  recipeInfo: Schema.optionalKey(BigOvenModelAPI2RecipeInfoxSchema),
}).annotate({ identifier: 'BigOven.Model.RecipeInfoDateTuple2' })

export type BigOvenModelRecipeInfoDateTuple2 = Schema.Schema.Type<
  typeof BigOvenModelRecipeInfoDateTuple2Schema
>

export const BigOvenModelRecipeInfoReviewTuple2Schema = Schema.Struct({
  RecipeInfo: Schema.optionalKey(BigOvenModelAPI2RecipeInfoxSchema),
  Review: Schema.optionalKey(BigOvenModelAPIReviewSchema),
}).annotate({ identifier: 'BigOven.Model.RecipeInfoReviewTuple2' })

export type BigOvenModelRecipeInfoReviewTuple2 = Schema.Schema.Type<
  typeof BigOvenModelRecipeInfoReviewTuple2Schema
>

export const BigOvenModelRecipeInfoTinySchema = Schema.Struct({
  ImageURL: Schema.optionalKey(Schema.String),
  QualityScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Servings: Schema.optionalKey(Schema.Number),
  Title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.RecipeInfoTiny' })

export type BigOvenModelRecipeInfoTiny = Schema.Schema.Type<typeof BigOvenModelRecipeInfoTinySchema>

export const BigOvenModelShoppingListLineSchema = Schema.Struct({
  DateAdded: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Dept: Schema.optionalKey(Schema.String),
  GUID: Schema.optionalKey(Schema.String),
  HTMLItemName: Schema.optionalKey(Schema.String),
  IsChecked: Schema.optionalKey(Schema.Boolean),
  ItemName: Schema.optionalKey(Schema.String),
  LastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ListID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  MealPlanID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MealPlanObjectType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Notes: Schema.optionalKey(Schema.String),
  PendingAddition: Schema.optionalKey(Schema.Boolean),
  RecipeID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ShoppingListLineID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Store: Schema.optionalKey(Schema.String),
  TextAmt: Schema.optionalKey(Schema.String),
  ThirdPartyHost: Schema.optionalKey(Schema.String),
  ThirdPartyTitle: Schema.optionalKey(Schema.String),
  ThirdPartyURL: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BigOven.Model.ShoppingListLine' })

export type BigOvenModelShoppingListLine = Schema.Schema.Type<
  typeof BigOvenModelShoppingListLineSchema
>

export const BigOvenResultSchema = Schema.Struct({
  Data: Schema.optionalKey(SystemObjectSchema),
  Message: Schema.optionalKey(Schema.String),
  StatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'BigOven.Result' })

export type BigOvenResult = Schema.Schema.Type<typeof BigOvenResultSchema>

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
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema),
      ),
    },
  },
  required: true,
}
export const API2ControllersWebAPIReviewControllerReviewRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'text/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
    'text/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema),
      ),
    },
  },
  required: true,
}
export const BigOvenModelAPIRecipeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
    },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
    },
    'application/xml': { schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
    'text/json': { schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
    'text/xml': { schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
  },
  required: true,
}
