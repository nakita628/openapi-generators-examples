import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessScheduleSchema,
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordResultSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  PinRedeemResultSchema,
  PlayMethodSchema,
  QuickConnectDtoSchema,
  RepeatModeSchema,
  SeriesStatusSchema,
  SpecialViewOptionDtoSchema,
  SubtitlePlaybackModeSchema,
  SyncPlayUserAccessTypeSchema,
  UnratedItemSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UserPolicySchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'isHidden?': type('boolean | null').describe('Optional filter by IsHidden=true or false.'),
        'isDisabled?': type('boolean | null').describe(
          'Optional filter by IsDisabled=true or false.',
        ),
      }),
    )
    .output(type(UserDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateByName: t.procedure
    .input(AuthenticateUserByNameSchema)
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateWithQuickConnect: t.procedure
    .input(QuickConnectDtoSchema)
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPassword: t.procedure
    .input(ForgotPasswordDtoSchema)
    .output(ForgotPasswordResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPasswordPin: t.procedure
    .input(type('string | null').describe('The pin.'))
    .output(PinRedeemResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersNew: t.procedure
    .input(CreateUserByNameSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPublic: t.procedure.output(type(UserDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(type({ userId: type('string.uuid').describe('The user id.') }))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'Configuration?': UserConfigurationSchema,
        'EnableAutoLogin?': type('boolean | null').describe(
          'Gets or sets whether async login is enabled or not.',
        ),
        'HasConfiguredEasyPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has configured easy password.',
        ),
        'HasConfiguredPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has configured password.',
        ),
        'HasPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has password.',
        ),
        'Id?': type('string.uuid').describe('Gets or sets the id.'),
        'LastActivityDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the last activity date.'),
        'LastLoginDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the last login date.'),
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Policy?': UserPolicySchema,
        'PrimaryImageAspectRatio?': type('number | null').describe(
          'Gets or sets the primary image aspect ratio.',
        ),
        'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServerName?': type('string | null').describe(
          'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ userId: type('string.uuid').describe('The user id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAuthenticate: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        pw: type('string').describe('The password as plain text.'),
        'password?': type('string | null').describe('The password sha1-hash.'),
      }),
    )
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdConfiguration: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'AudioLanguagePreference?': type('string | null').describe(
          'Gets or sets the audio language preference.',
        ),
        'DisplayCollectionsView?': 'boolean',
        'DisplayMissingEpisodes?': 'boolean',
        'EnableLocalPassword?': 'boolean',
        'EnableNextEpisodeAutoPlay?': 'boolean',
        'GroupedFolders?': 'string[] | null',
        'HidePlayedInLatest?': 'boolean',
        'LatestItemsExcludes?': 'string[] | null',
        'MyMediaExcludes?': 'string[] | null',
        'OrderedViews?': 'string[] | null',
        'PlayDefaultAudioTrack?': type('boolean').describe(
          'Gets or sets a value indicating whether [play default audio track].',
        ),
        'RememberAudioSelections?': 'boolean',
        'RememberSubtitleSelections?': 'boolean',
        'SubtitleLanguagePreference?': type('string | null').describe(
          'Gets or sets the subtitle language preference.',
        ),
        'SubtitleMode?': SubtitlePlaybackModeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEasyPassword: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'NewPassword?': type('string | null').describe(
          'Gets or sets the new sha1-hashed password.',
        ),
        'NewPw?': type('string | null').describe('Gets or sets the new password.'),
        'ResetPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether to reset the password.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupingOptions: t.procedure
    .input(type({ userId: type('string.uuid').describe('User id.') }))
    .output(type(SpecialViewOptionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageType: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageType: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        'index?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('(Unused) Image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageType: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        'index?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('(Unused) Image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageType: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          '(Unused) Image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        index: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          '(Unused) Image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItems: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id supplied as query parameter.'),
        'maxOfficialRating?': type('string | null').describe(
          'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'hasThemeSong?': type('boolean | null').describe(
          'Optional filter by items with theme songs.',
        ),
        'hasThemeVideo?': type('boolean | null').describe(
          'Optional filter by items with theme videos.',
        ),
        'hasSubtitles?': type('boolean | null').describe(
          'Optional filter by items with subtitles.',
        ),
        'hasSpecialFeature?': type('boolean | null').describe(
          'Optional filter by items with special features.',
        ),
        'hasTrailer?': type('boolean | null').describe('Optional filter by items with trailers.'),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'parentIndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional filter by parent index number.'),
        'hasParentalRating?': type('boolean | null').describe(
          'Optional filter by items that have or do not have a parental rating.',
        ),
        'isHd?': type('boolean | null').describe('Optional filter by items that are HD or not.'),
        'is4K?': type('boolean | null').describe('Optional filter by items that are 4K or not.'),
        'locationTypes?': type(type(LocationTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
          ),
        'excludeLocationTypes?': type(type(LocationTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
          ),
        'isMissing?': type('boolean | null').describe(
          'Optional filter by items that are missing episodes or not.',
        ),
        'isUnaired?': type('boolean | null').describe(
          'Optional filter by items that are unaired episodes or not.',
        ),
        'minCommunityRating?': type('number | null').describe(
          'Optional filter by minimum community rating.',
        ),
        'minCriticRating?': type('number | null').describe(
          'Optional filter by minimum critic rating.',
        ),
        'minPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere date. Format = ISO.'),
        'minDateLastSaved?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date. Format = ISO.'),
        'minDateLastSavedForUser?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
        'maxPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere date. Format = ISO.'),
        'hasOverview?': type('boolean | null').describe(
          'Optional filter by items that have an overview or not.',
        ),
        'hasImdbId?': type('boolean | null').describe(
          'Optional filter by items that have an imdb id or not.',
        ),
        'hasTmdbId?': type('boolean | null').describe(
          'Optional filter by items that have a tmdb id or not.',
        ),
        'hasTvdbId?': type('boolean | null').describe(
          'Optional filter by items that have a tvdb id or not.',
        ),
        'excludeItemIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'recursive?': type('boolean | null').describe(
          'When searching within folders, this determines whether or not the search will be recursive. true/false.',
        ),
        'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          ),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
        ),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          ),
        'isFavorite?': type('boolean | null').describe(
          'Optional filter by items that are marked as favorite, or not.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional filter by MediaType. Allows multiple, comma delimited.',
        ),
        'imageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'isPlayed?': type('boolean | null').describe(
          'Optional filter by items that are played, or not.',
        ),
        'genres?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
        ),
        'officialRatings?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
        ),
        'tags?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
        ),
        'years?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
          ),
        'enableUserData?': type('boolean | null').describe('Optional, include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional, the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person id.',
        ),
        'personTypes?': type('string[] | null').describe(
          'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
        ),
        'studios?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
        ),
        'artists?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
        ),
        'excludeArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
        ),
        'artistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
        ),
        'albumArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
        ),
        'contributingArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
        ),
        'albums?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
        ),
        'albumIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
        ),
        'ids?': type('string.uuid[] | null').describe(
          "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
        ),
        'videoTypes?': type(type(VideoTypeSchema).array())
          .or('null')
          .describe(
            'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
          ),
        'minOfficialRating?': type('string | null').describe(
          'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'isLocked?': type('boolean | null').describe('Optional filter by items that are locked.'),
        'isPlaceHolder?': type('boolean | null').describe(
          'Optional filter by items that are placeholders.',
        ),
        'hasOfficialRating?': type('boolean | null').describe(
          'Optional filter by items that have official ratings.',
        ),
        'collapseBoxSetItems?': type('boolean | null').describe(
          'Whether or not to hide items behind their boxsets.',
        ),
        'minWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the minimum width of the item.'),
        'minHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the minimum height of the item.'),
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the maximum width of the item.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the maximum height of the item.'),
        'is3D?': type('boolean | null').describe('Optional filter by items that are 3D, or not.'),
        'seriesStatus?': type(type(SeriesStatusSchema).array())
          .or('null')
          .describe('Optional filter by Series Status. Allows multiple, comma delimeted.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'studioIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
        ),
        'genreIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
        ),
        'enableTotalRecordCount?': type('boolean').describe(
          'Optional. Enable the total record count.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsLatest: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'isPlayed?': type('boolean | null').describe('Filter by items that are played, or not.'),
        'enableImages?': type('boolean | null').describe(
          'Optional. include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. include user data.'),
        'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Return item limit.',
        ),
        'groupItems?': type('boolean').describe(
          'Whether or not to group items into a parent container.',
        ),
      }),
    )
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsResume: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The start index.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The item limit.'),
        'searchTerm?': type('string | null').describe('The search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional. Filter by MediaType. Allows multiple, comma delimited.',
        ),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
        ),
        'enableTotalRecordCount?': type('boolean').describe(
          'Optional. Enable the total record count.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsRoot: t.procedure
    .input(type({ userId: type('string.uuid').describe('User id.') }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdIntros: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdLocalTrailers: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdItemsItemIdRating: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'likes?': type('boolean | null').describe(
          'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdItemsItemIdRating: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdSpecialFeatures: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPassword: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'CurrentPassword?': type('string | null').describe(
          'Gets or sets the current sha1-hashed password.',
        ),
        'CurrentPw?': type('string | null').describe(
          'Gets or sets the current plain text password.',
        ),
        'NewPw?': type('string | null').describe('Gets or sets the new plain text password.'),
        'ResetPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether to reset the password.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'datePlayed?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The date the item was played.'),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The audio stream index.'),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The subtitle stream index.'),
        'playMethod?': PlayMethodSchema,
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'canSeek?': type('boolean').describe('Indicates if the client can seek.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'nextMediaType?': type('string | null').describe('The next media type that will play.'),
        'positionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.'),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemIdProgress: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'positionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The current position, in ticks. 1 tick = 10000 ms.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The audio stream index.'),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The subtitle stream index.'),
        'volumeLevel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Scale of 0-100.'),
        'playMethod?': PlayMethodSchema,
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'repeatMode?': RepeatModeSchema,
        'isPaused?': type('boolean').describe('Indicates if the player is paused.'),
        'isMuted?': type('boolean').describe('Indicates if the player is muted.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPolicy: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'AccessSchedules?': type(type(AccessScheduleSchema).array()).or('null'),
        'AuthenticationProviderId?': 'string | null',
        'BlockUnratedItems?': type(type(UnratedItemSchema).array()).or('null'),
        'BlockedChannels?': 'string.uuid[] | null',
        'BlockedMediaFolders?': 'string.uuid[] | null',
        'BlockedTags?': 'string[] | null',
        'EnableAllChannels?': 'boolean',
        'EnableAllDevices?': 'boolean',
        'EnableAllFolders?': 'boolean',
        'EnableAudioPlaybackTranscoding?': 'boolean',
        'EnableContentDeletion?': 'boolean',
        'EnableContentDeletionFromFolders?': 'string[] | null',
        'EnableContentDownloading?': 'boolean',
        'EnableLiveTvAccess?': 'boolean',
        'EnableLiveTvManagement?': 'boolean',
        'EnableMediaConversion?': 'boolean',
        'EnableMediaPlayback?': 'boolean',
        'EnablePlaybackRemuxing?': 'boolean',
        'EnablePublicSharing?': 'boolean',
        'EnableRemoteAccess?': 'boolean',
        'EnableRemoteControlOfOtherUsers?': 'boolean',
        'EnableSharedDeviceControl?': 'boolean',
        'EnableSyncTranscoding?': type('boolean').describe(
          'Gets or sets a value indicating whether [enable synchronize].',
        ),
        'EnableUserPreferenceAccess?': 'boolean',
        'EnableVideoPlaybackTranscoding?': 'boolean',
        'EnabledChannels?': 'string.uuid[] | null',
        'EnabledDevices?': 'string[] | null',
        'EnabledFolders?': 'string.uuid[] | null',
        'ForceRemoteSourceTranscoding?': 'boolean',
        'InvalidLoginAttemptCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'IsAdministrator?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is administrator.',
        ),
        'IsDisabled?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is disabled.',
        ),
        'IsHidden?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is hidden.',
        ),
        'LoginAttemptsBeforeLockout?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'MaxActiveSessions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'MaxParentalRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max parental rating.'),
        'PasswordResetProviderId?': 'string | null',
        'RemoteClientBitrateLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'SyncPlayAccess?': SyncPlayUserAccessTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSuggestions: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'mediaType?': type('string[] | null').describe('The media types.'),
        'type?': type('string[] | null').describe('The type.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The start index.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The limit.'),
        'enableTotalRecordCount?': type('boolean').describe(
          'Whether to enable the total record count.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdViews: t.procedure
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        'includeExternalContent?': type('boolean | null').describe(
          'Whether or not to include external views such as channels or live tv.',
        ),
        'presetViews?': type('string[] | null').describe('Preset views.'),
        'includeHidden?': type('boolean').describe('Whether or not to include hidden content.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
