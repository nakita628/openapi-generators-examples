import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  KeepUntilSchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  NameValuePairSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SeriesTimerInfoDtoSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoQueryResultSchema,
  TimerInfoDtoSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
} from '../components'

const t = initTRPC.create()

export const LiveTvRouter = t.router({
  getLiveTvChannelMappingOptions: t.procedure
    .input(type({ 'providerId?': type('string | null').describe('Provider id.') }))
    .output(ChannelMappingOptionsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvChannelMappings: t.procedure
    .input(SetChannelMappingDtoSchema)
    .output(TunerChannelMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannels: t.procedure
    .input(
      type({
        'type?': ChannelTypeSchema,
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'isMovie?': type('boolean | null').describe('Optional. Filter for movies.'),
        'isSeries?': type('boolean | null').describe('Optional. Filter for series.'),
        'isNews?': type('boolean | null').describe('Optional. Filter for news.'),
        'isKids?': type('boolean | null').describe('Optional. Filter for kids.'),
        'isSports?': type('boolean | null').describe('Optional. Filter for sports.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'isFavorite?': type('boolean | null').describe(
          'Optional. Filter by channels that are favorites, or not.',
        ),
        'isLiked?': type('boolean | null').describe(
          'Optional. Filter by channels that are liked, or not.',
        ),
        'isDisliked?': type('boolean | null').describe(
          'Optional. Filter by channels that are disliked, or not.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('"Optional. The image types to include in the output.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'sortBy?': type('string[] | null').describe('Optional. Key to sort by.'),
        'sortOrder?': SortOrderSchema,
        'enableFavoriteSorting?': type('boolean').describe(
          'Optional. Incorporate favorite and like status into channel sorting.',
        ),
        'addCurrentProgram?': type('boolean').describe(
          'Optional. Adds current program info to each channel.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvChannelsChannelId: t.procedure
    .input(
      type({
        channelId: type('string.uuid').describe('Channel id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvGuideInfo: t.procedure.output(GuideInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvInfo: t.procedure.output(LiveTvInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveTvListingProviders: t.procedure
    .input(
      type({
        'pw?': type('string | null').describe('Password.'),
        'validateListings?': type('boolean').describe('Validate listings.'),
        'validateLogin?': type('boolean').describe('Validate login.'),
        'ChannelMappings?': type(type(NameValuePairSchema).array()).or('null'),
        'Country?': 'string | null',
        'EnableAllTuners?': 'boolean',
        'EnabledTuners?': 'string[] | null',
        'Id?': 'string | null',
        'KidsCategories?': 'string[] | null',
        'ListingsId?': 'string | null',
        'MovieCategories?': 'string[] | null',
        'MoviePrefix?': 'string | null',
        'NewsCategories?': 'string[] | null',
        'Password?': 'string | null',
        'Path?': 'string | null',
        'PreferredLanguage?': 'string | null',
        'SportsCategories?': 'string[] | null',
        'Type?': 'string | null',
        'UserAgent?': 'string | null',
        'Username?': 'string | null',
        'ZipCode?': 'string | null',
      }),
    )
    .output(ListingsProviderInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvListingProviders: t.procedure
    .input(type({ 'id?': type('string | null').describe('Listing provider id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersDefault: t.procedure.output(ListingsProviderInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvListingProvidersLineups: t.procedure
    .input(
      type({
        'id?': type('string | null').describe('Provider id.'),
        'type?': type('string | null').describe('Provider type.'),
        'location?': type('string | null').describe('Location.'),
        'country?': type('string | null').describe('Country.'),
      }),
    )
    .output(type(NameIdPairSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvListingProvidersSchedulesDirectCountries: t.procedure.output(type('File')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvLiveRecordingsRecordingIdStream: t.procedure
    .input(type({ recordingId: type('string').describe('Recording id.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: t.procedure
    .input(
      type({
        streamId: type('string').describe('Stream id.'),
        container: type('string').describe('Container type.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvPrograms: t.procedure
    .input(
      type({
        'channelIds?': type('string.uuid[] | null').describe(
          'The channels to return guide information for.',
        ),
        'userId?': type('string.uuid | null').describe('Optional. Filter by user id.'),
        'minStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere start date.'),
        'hasAired?': type('boolean | null').describe(
          'Optional. Filter by programs that have completed airing, or not.',
        ),
        'isAiring?': type('boolean | null').describe(
          'Optional. Filter by programs that are currently airing, or not.',
        ),
        'maxStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere start date.'),
        'minEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere end date.'),
        'maxEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere end date.'),
        'isMovie?': type('boolean | null').describe('Optional. Filter for movies.'),
        'isSeries?': type('boolean | null').describe('Optional. Filter for series.'),
        'isNews?': type('boolean | null').describe('Optional. Filter for news.'),
        'isKids?': type('boolean | null').describe('Optional. Filter for kids.'),
        'isSports?': type('boolean | null').describe('Optional. Filter for sports.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        ),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'genres?': type('string[] | null').describe('The genres to return guide information for.'),
        'genreIds?': type('string.uuid[] | null').describe(
          'The genre ids to return guide information for.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'seriesTimerId?': type('string | null').describe('Optional. Filter by series timer id.'),
        'librarySeriesId?': type('string.uuid | null').describe(
          'Optional. Filter by library series id.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableTotalRecordCount?': type('boolean').describe('Retrieve total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvPrograms: t.procedure
    .input(GetProgramsDtoSchema)
    .output(BaseItemDtoQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsRecommended: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('Optional. filter by user id.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'isAiring?': type('boolean | null').describe(
          'Optional. Filter by programs that are currently airing, or not.',
        ),
        'hasAired?': type('boolean | null').describe(
          'Optional. Filter by programs that have completed airing, or not.',
        ),
        'isSeries?': type('boolean | null').describe('Optional. Filter for series.'),
        'isMovie?': type('boolean | null').describe('Optional. Filter for movies.'),
        'isNews?': type('boolean | null').describe('Optional. Filter for news.'),
        'isKids?': type('boolean | null').describe('Optional. Filter for kids.'),
        'isSports?': type('boolean | null').describe('Optional. Filter for sports.'),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'genreIds?': type('string.uuid[] | null').describe(
          'The genres to return guide information for.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. include user data.'),
        'enableTotalRecordCount?': type('boolean').describe('Retrieve total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvProgramsProgramId: t.procedure
    .input(
      type({
        programId: type('string').describe('Program id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordings: t.procedure
    .input(
      type({
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'status?': RecordingStatusSchema,
        'isInProgress?': type('boolean | null').describe(
          'Optional. Filter by recordings that are in progress, or not.',
        ),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by recordings belonging to a series timer.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'isMovie?': type('boolean | null').describe('Optional. Filter for movies.'),
        'isSeries?': type('boolean | null').describe('Optional. Filter for series.'),
        'isKids?': type('boolean | null').describe('Optional. Filter for kids.'),
        'isSports?': type('boolean | null').describe('Optional. Filter for sports.'),
        'isNews?': type('boolean | null').describe('Optional. Filter for news.'),
        'isLibraryItem?': type('boolean | null').describe('Optional. Filter for is library item.'),
        'enableTotalRecordCount?': type('boolean').describe('Optional. Return total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsFolders: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroups: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsGroupsGroupId: t.procedure
    .input(type({ groupId: type('string.uuid').describe('Group id.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsSeries: t.procedure
    .input(
      type({
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'groupId?': type('string | null').describe('Optional. Filter by recording group.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'status?': RecordingStatusSchema,
        'isInProgress?': type('boolean | null').describe(
          'Optional. Filter by recordings that are in progress, or not.',
        ),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by recordings belonging to a series timer.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'enableTotalRecordCount?': type('boolean').describe('Optional. Return total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvRecordingsRecordingId: t.procedure
    .input(
      type({
        recordingId: type('string.uuid').describe('Recording id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvRecordingsRecordingId: t.procedure
    .input(type({ recordingId: type('string.uuid').describe('Recording id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvSeriesTimers: t.procedure
    .input(
      type({
        'sortBy?': type('string | null').describe('Optional. Sort by SortName or Priority.'),
        'sortOrder?': SortOrderSchema,
      }),
    )
    .output(SeriesTimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimers: t.procedure.input(SeriesTimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvSeriesTimersTimerId: t.procedure
    .input(type({ timerId: type('string').describe('Timer id.') }))
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvSeriesTimersTimerId: t.procedure
    .input(
      type({
        timerId: type('string').describe('Timer id.'),
        'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
        'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
        'ChannelPrimaryImageTag?': 'string | null',
        'DayPattern?': DayPatternSchema,
        'Days?': type(type(DayOfWeekSchema).array()).or('null').describe('Gets or sets the days.'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date of the recording, in UTC.'),
        'ExternalChannelId?': type('string | null').describe(
          'Gets or sets the external channel identifier.',
        ),
        'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
        'ExternalProgramId?': type('string | null').describe(
          'Gets or sets the external program identifier.',
        ),
        'Id?': type('string | null').describe('Id of the recording.'),
        'ImageTags?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the image tags.'),
        'IsPostPaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
        'IsPrePaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
        'KeepUntil?': KeepUntilSchema,
        'KeepUpTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Name?': type('string | null').describe('Name of the recording.'),
        'Overview?': type('string | null').describe('Description of the recording.'),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'ParentPrimaryImageItemId?': type('string | null').describe(
          'Gets or sets the parent primary image item identifier.',
        ),
        'ParentPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the parent primary image tag.',
        ),
        'ParentThumbImageTag?': type('string | null').describe(
          'Gets or sets the parent thumb image tag.',
        ),
        'ParentThumbItemId?': type('string | null').describe(
          'Gets or sets the parent thumb item id.',
        ),
        'PostPaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the post padding seconds.'),
        'PrePaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the pre padding seconds.'),
        'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the priority.',
        ),
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'RecordAnyChannel?': type('boolean').describe(
          'Gets or sets a value indicating whether [record any channel].',
        ),
        'RecordAnyTime?': type('boolean').describe(
          'Gets or sets a value indicating whether [record any time].',
        ),
        'RecordNewOnly?': type('boolean').describe(
          'Gets or sets a value indicating whether [record new only].',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
        'SkipEpisodesInLibrary?': 'boolean',
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date of the recording, in UTC.'),
        'Type?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvSeriesTimersTimerId: t.procedure
    .input(type({ timerId: type('string').describe('Timer id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimers: t.procedure
    .input(
      type({
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by timers belonging to a series timer.',
        ),
        'isActive?': type('boolean | null').describe('Optional. Filter by timers that are active.'),
        'isScheduled?': type('boolean | null').describe(
          'Optional. Filter by timers that are scheduled.',
        ),
      }),
    )
    .output(TimerInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimers: t.procedure.input(TimerInfoDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTimersDefaults: t.procedure
    .input(
      type({
        'programId?': type('string | null').describe(
          'Optional. To attach default values based on a program.',
        ),
      }),
    )
    .output(SeriesTimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTimersTimerId: t.procedure
    .input(type({ timerId: type('string').describe('Timer id.') }))
    .output(TimerInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTimersTimerId: t.procedure
    .input(
      type({
        timerId: type('string').describe('Timer id.'),
        'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
        'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
        'ChannelPrimaryImageTag?': 'string | null',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date of the recording, in UTC.'),
        'ExternalChannelId?': type('string | null').describe(
          'Gets or sets the external channel identifier.',
        ),
        'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
        'ExternalProgramId?': type('string | null').describe(
          'Gets or sets the external program identifier.',
        ),
        'ExternalSeriesTimerId?': type('string | null').describe(
          'Gets or sets the external series timer identifier.',
        ),
        'Id?': type('string | null').describe('Id of the recording.'),
        'IsPostPaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
        'IsPrePaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
        'KeepUntil?': KeepUntilSchema,
        'Name?': type('string | null').describe('Name of the recording.'),
        'Overview?': type('string | null').describe('Description of the recording.'),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'PostPaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the post padding seconds.'),
        'PrePaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the pre padding seconds.'),
        'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the priority.',
        ),
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'ProgramInfo?': BaseItemDtoSchema,
        'RunTimeTicks?': type(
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
          .describe('Gets or sets the run time ticks.'),
        'SeriesTimerId?': type('string | null').describe(
          'Gets or sets the series timer identifier.',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date of the recording, in UTC.'),
        'Status?': RecordingStatusSchema,
        'Type?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTimersTimerId: t.procedure
    .input(type({ timerId: type('string').describe('Timer id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunerHosts: t.procedure
    .input(TunerHostInfoSchema)
    .output(TunerHostInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveTvTunerHosts: t.procedure
    .input(type({ 'id?': type('string | null').describe('Tuner host id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunerHostsTypes: t.procedure.output(type(NameIdPairSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLiveTvTunersDiscover: t.procedure
    .input(type({ 'newDevicesOnly?': type('boolean').describe('Only discover new tuners.') }))
    .output(type(TunerHostInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveTvTunersDiscvover: t.procedure
    .input(type({ 'newDevicesOnly?': type('boolean').describe('Only discover new tuners.') }))
    .output(type(TunerHostInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveTvTunersTunerIdReset: t.procedure
    .input(type({ tunerId: type('string').describe('Tuner id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
