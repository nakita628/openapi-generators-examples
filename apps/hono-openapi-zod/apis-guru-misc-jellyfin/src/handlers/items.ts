import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ExternalIdInfoSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  MetadataEditorInfoSchema,
  MetadataRefreshModeSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlaybackInfoDtoSchema,
  PlaybackInfoResponseSchema,
  ProblemDetailsSchema,
  QueryFiltersSchema,
  QueryFiltersLegacySchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  VideoTypeSchema,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/Items',
    describeRoute({
      operationId: 'GetItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets items based on a query.',
      tags: ['Items'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id supplied as query parameter.' })
          .exactOptional(),
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme songs.' }),
          )
          .exactOptional(),
        hasThemeVideo: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme videos.' }),
          )
          .exactOptional(),
        hasSubtitles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with subtitles.' }),
          )
          .exactOptional(),
        hasSpecialFeature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with special features.' }),
          )
          .exactOptional(),
        hasTrailer: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with trailers.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by parent index number.' }),
          )
          .exactOptional(),
        hasParentalRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
          )
          .exactOptional(),
        isHd: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are HD or not.' }),
          )
          .exactOptional(),
        is4K: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 4K or not.' }),
          )
          .exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        isUnaired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
          )
          .exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum critic rating.' }),
          )
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an overview or not.' }),
          )
          .exactOptional(),
        hasImdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
          )
          .exactOptional(),
        hasTmdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
          )
          .exactOptional(),
        hasTvdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
          )
          .exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are played, or not.' }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person id.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
              }),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
              }),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
              }),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
              }),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are locked.' }),
          )
          .exactOptional(),
        isPlaceHolder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are placeholders.' }),
          )
          .exactOptional(),
        hasOfficialRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have official ratings.' }),
          )
          .exactOptional(),
        collapseBoxSetItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
          )
          .exactOptional(),
        minWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
          )
          .exactOptional(),
        is3D: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 3D, or not.' }),
          )
          .exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SeriesStatusSchema),
              )
              .nullable()
              .meta({
                description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items',
    describeRoute({
      operationId: 'DeleteItems',
      responses: {
        '204': { description: 'Items deleted.' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized access.',
        },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes items from the library and filesystem.',
      tags: ['Library'],
    }),
    validator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The item ids.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Counts',
    describeRoute({
      operationId: 'GetItemCounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ItemCountsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ItemCountsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ItemCountsSchema) },
          },
          description: 'Item counts returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get item counts.',
      tags: ['Library'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: "Optional. Get counts from a specific user's library." })
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Get counts of favorite items.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Filters',
    describeRoute({
      operationId: 'GetQueryFiltersLegacy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueryFiltersLegacySchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QueryFiltersLegacySchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QueryFiltersLegacySchema),
            },
          },
          description: 'Legacy filters retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets legacy query filters.',
      tags: ['Filter'],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
        parentId: z.uuid().nullable().meta({ description: 'Optional. Parent id.' }).exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Filters2',
    describeRoute({
      operationId: 'GetQueryFilters',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueryFiltersSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QueryFiltersSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(QueryFiltersSchema) },
          },
          description: 'Filters retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets query filters.',
      tags: ['Filter'],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item airing.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item movie.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item sports.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item kids.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item news.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item series.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Search recursive.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Apply/:itemId',
    describeRoute({
      operationId: 'ApplySearchCriteria',
      responses: {
        '204': { description: 'Item metadata refreshed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Applies search criteria to an item and refreshes metadata.',
      tags: ['ItemLookup'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) })),
    validator(
      'query',
      z.object({
        replaceAllImages: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Whether or not to replace all images. Default: True.' })
          .exactOptional(),
      }),
    ),
    validator('json', RemoteSearchResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Book',
    describeRoute({
      operationId: 'GetBookRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Book remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get book remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', BookInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/BoxSet',
    describeRoute({
      operationId: 'GetBoxSetRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Box set remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get box set remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', BoxSetInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/RemoteSearch/Image',
    describeRoute({
      operationId: 'GetRemoteSearchImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Remote image retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a remote image.',
      tags: ['ItemLookup'],
    }),
    validator(
      'query',
      z.object({
        imageUrl: z.string().meta({ description: 'The image url.' }),
        providerName: z.string().meta({ description: 'The provider name.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Movie',
    describeRoute({
      operationId: 'GetMovieRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Movie remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get movie remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', MovieInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicAlbum',
    describeRoute({
      operationId: 'GetMusicAlbumRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Music album remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get music album remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', AlbumInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicArtist',
    describeRoute({
      operationId: 'GetMusicArtistRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Music artist remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get music artist remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', ArtistInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicVideo',
    describeRoute({
      operationId: 'GetMusicVideoRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Music video remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get music video remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', MusicVideoInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Person',
    describeRoute({
      operationId: 'GetPersonRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Person remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get person remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', PersonLookupInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Series',
    describeRoute({
      operationId: 'GetSeriesRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Series remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get series remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', SeriesInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Trailer',
    describeRoute({
      operationId: 'GetTrailerRemoteSearchResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
          description: 'Trailer remote search executed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get trailer remote search.',
      tags: ['ItemLookup'],
    }),
    validator('json', TrailerInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:id/InstantMix',
    describeRoute({
      operationId: 'GetInstantMixFromItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Instant playlist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates an instant playlist based on a given song.',
      tags: ['InstantMix'],
    }),
    validator('param', z.object({ id: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId',
    describeRoute({
      operationId: 'UpdateItem',
      responses: {
        '204': { description: 'Item updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates an item.',
      tags: ['ItemUpdate'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator('json', BaseItemDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId',
    describeRoute({
      operationId: 'DeleteItem',
      responses: {
        '204': { description: 'Item deleted.' },
        '401': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unauthorized access.',
        },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes an item from the library and filesystem.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Ancestors',
    describeRoute({
      operationId: 'GetAncestors',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
          description: 'Item parents returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all parents of an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/ContentType',
    describeRoute({
      operationId: 'UpdateItemContentType',
      responses: {
        '204': { description: 'Item content type updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Updates an item's content type.",
      tags: ['ItemUpdate'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        contentType: z
          .string()
          .nullable()
          .meta({ description: 'The content type of the item.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/CriticReviews',
    describeRoute({
      deprecated: true,
      operationId: 'GetCriticReviews',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Critic reviews returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets critic review for an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Download',
    describeRoute({
      operationId: 'GetDownload',
      responses: {
        '200': {
          content: {
            'audio/*': { schema: resolver(z.file()) },
            'video/*': { schema: resolver(z.file()) },
          },
          description: 'Media downloaded.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Downloads item media.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ExternalIdInfos',
    describeRoute({
      operationId: 'GetExternalIdInfos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ExternalIdInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ExternalIdInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ExternalIdInfoSchema)),
            },
          },
          description: 'External id info retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Get the item's external id info.",
      tags: ['ItemLookup'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/File',
    describeRoute({
      operationId: 'GetFile',
      responses: {
        '200': {
          content: {
            'audio/*': { schema: resolver(z.file()) },
            'video/*': { schema: resolver(z.file()) },
          },
          description: 'File stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get the original file of an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images',
    describeRoute({
      operationId: 'GetItemImageInfos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ImageInfoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(ImageInfoSchema)) },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageInfoSchema)),
            },
          },
          description: 'Item images returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get item image infos.',
      tags: ['Image'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      operationId: 'GetItemImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid().meta({ description: 'Item id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      operationId: 'SetItemImage',
      responses: {
        '204': { description: 'Image saved.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Set item image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid().meta({ description: 'Item id.' }), imageType: ImageTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      operationId: 'DeleteItemImage',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Delete an item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid().meta({ description: 'Item id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      operationId: 'HeadItemImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid().meta({ description: 'Item id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'GetItemImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'SetItemImageByIndex',
      responses: {
        '204': { description: 'Image saved.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Set item image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'DeleteItemImageByIndex',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Delete an item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The image index.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'HeadItemImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex/Index',
    describeRoute({
      operationId: 'UpdateItemImageIndex',
      responses: {
        '204': { description: 'Image index updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates the index for an item image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Old image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        newIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'New image index.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    describeRoute({
      operationId: 'GetItemImage2',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image width to return.' }),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image height to return.' }),
        tag: z
          .string()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          }),
        format: ImageFormatSchema,
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    describeRoute({
      operationId: 'HeadItemImage2',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: "Gets the item's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image width to return.' }),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image height to return.' }),
        tag: z
          .string()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          }),
        format: ImageFormatSchema,
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/MetadataEditor',
    describeRoute({
      operationId: 'GetMetadataEditorInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MetadataEditorInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(MetadataEditorInfoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(MetadataEditorInfoSchema),
            },
          },
          description: 'Item metadata editor returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets metadata editor info for an item.',
      tags: ['ItemUpdate'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/PlaybackInfo',
    describeRoute({
      operationId: 'GetPlaybackInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlaybackInfoResponseSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
          },
          description: 'Playback info returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live playback media info for an item.',
      tags: ['MediaInfo'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator('query', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/PlaybackInfo',
    describeRoute({
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
      operationId: 'GetPostedPlaybackInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlaybackInfoResponseSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
          },
          description: 'Playback info returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live playback media info for an item.',
      tags: ['MediaInfo'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The start time in ticks.' }),
          )
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum number of audio channels.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media source id.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The livestream id.' })
          .exactOptional(),
        autoOpenLiveStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to auto open the livestream.' }),
          )
          .exactOptional(),
        enableDirectPlay: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct play. Default: true.' }),
          )
          .exactOptional(),
        enableDirectStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct stream. Default: true.' }),
          )
          .exactOptional(),
        enableTranscoding: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable transcoding. Default: true.' }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to allow to copy the video stream. Default: true.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to allow to copy the audio stream. Default: true.' }),
          )
          .exactOptional(),
      }),
    ),
    validator('json', PlaybackInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Refresh',
    describeRoute({
      operationId: 'Post',
      responses: {
        '204': { description: 'Item metadata refresh queued.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item to refresh not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Refreshes metadata for an item.',
      tags: ['ItemRefresh'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) })),
    validator(
      'query',
      z.object({
        metadataRefreshMode: MetadataRefreshModeSchema.exactOptional(),
        imageRefreshMode: MetadataRefreshModeSchema.exactOptional(),
        replaceAllMetadata: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
          })
          .exactOptional(),
        replaceAllImages: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteImages',
    describeRoute({
      operationId: 'GetRemoteImages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RemoteImageResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(RemoteImageResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(RemoteImageResultSchema) },
          },
          description: 'Remote Images returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available remote images for an item.',
      tags: ['RemoteImage'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) })),
    validator(
      'query',
      z.object({
        type: ImageTypeSchema.exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        providerName: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The image provider to use.' })
          .exactOptional(),
        includeAllLanguages: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Include all languages.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/RemoteImages/Download',
    describeRoute({
      operationId: 'DownloadRemoteImage',
      responses: {
        '204': { description: 'Remote image downloaded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Remote image not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Downloads a remote image for an item.',
      tags: ['RemoteImage'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) })),
    validator(
      'query',
      z.object({
        type: ImageTypeSchema,
        imageUrl: z.string().nullable().meta({ description: 'The image url.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteImages/Providers',
    describeRoute({
      operationId: 'GetRemoteImageProviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ImageProviderInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ImageProviderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageProviderInfoSchema)),
            },
          },
          description: 'Returned remote image providers.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available remote image providers for an item.',
      tags: ['RemoteImage'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteSearch/Subtitles/:language',
    describeRoute({
      operationId: 'SearchRemoteSubtitles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RemoteSubtitleInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSubtitleInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSubtitleInfoSchema)),
            },
          },
          description: 'Subtitles retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Search remote subtitles.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        language: z.string().meta({ description: 'The language of the subtitles.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        isPerfectMatch: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Only show subtitles which are a perfect match.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/RemoteSearch/Subtitles/:subtitleId',
    describeRoute({
      operationId: 'DownloadRemoteSubtitles',
      responses: {
        '204': { description: 'Subtitle downloaded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Downloads a remote subtitle.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        subtitleId: z.string().meta({ description: 'The subtitle id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Similar',
    describeRoute({
      operationId: 'GetSimilarItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Similar items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets similar items.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeMedia',
    describeRoute({
      operationId: 'GetThemeMedia',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AllThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AllThemeMediaResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AllThemeMediaResultSchema),
            },
          },
          description: 'Theme songs and videos returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Item not found.' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get theme songs and videos for an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeSongs',
    describeRoute({
      operationId: 'GetThemeSongs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ThemeMediaResultSchema) },
          },
          description: 'Theme songs returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get theme songs for an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeVideos',
    describeRoute({
      operationId: 'GetThemeVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ThemeMediaResultSchema) },
          },
          description: 'Theme videos returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get theme videos for an item.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
