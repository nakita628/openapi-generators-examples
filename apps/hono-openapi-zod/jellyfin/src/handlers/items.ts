import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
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
  ItemSortBySchema,
  LocationTypeSchema,
  MediaTypeSchema,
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
  SortOrderSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  VideoTypeSchema,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/Items/Filters',
    describeRoute({
      tags: ['Filter'],
      summary: 'Gets legacy query filters.',
      operationId: 'GetQueryFiltersLegacy',
      responses: {
        '200': {
          description: 'Legacy filters retrieved.',
          content: {
            'application/json': { schema: resolver(QueryFiltersLegacySchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QueryFiltersLegacySchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QueryFiltersLegacySchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Filters2',
    describeRoute({
      tags: ['Filter'],
      summary: 'Gets query filters.',
      operationId: 'GetQueryFilters',
      responses: {
        '200': {
          description: 'Filters retrieved.',
          content: {
            'application/json': { schema: resolver(QueryFiltersSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QueryFiltersSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(QueryFiltersSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        recursive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images',
    describeRoute({
      tags: ['Image'],
      summary: 'Get item image infos.',
      operationId: 'GetItemImageInfos',
      responses: {
        '200': {
          description: 'Item images returned.',
          content: {
            'application/json': { schema: resolver(z.array(ImageInfoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(ImageInfoSchema)) },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'GetItemImage',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      tags: ['Image'],
      summary: 'Set item image.',
      operationId: 'SetItemImage',
      responses: {
        '204': { description: 'Image saved.' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId/Images/:imageType',
    describeRoute({
      tags: ['Image'],
      summary: "Delete an item's image.",
      operationId: 'DeleteItemImage',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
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
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'HeadItemImage',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'GetItemImageByIndex',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: 'Set item image.',
      operationId: 'SetItemImageByIndex',
      responses: {
        '204': { description: 'Image saved.' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: "Delete an item's image.",
      operationId: 'DeleteItemImageByIndex',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'HeadItemImageByIndex',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    describeRoute({
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'GetItemImage2',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxHeight: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string(),
        format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
        percentPlayed: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        unplayedCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    describeRoute({
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'HeadItemImage2',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxHeight: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string(),
        format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
        percentPlayed: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        unplayedCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex/Index',
    describeRoute({
      tags: ['Image'],
      summary: 'Updates the index for an item image.',
      operationId: 'UpdateItemImageIndex',
      responses: {
        '204': { description: 'Image index updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        newIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/InstantMix',
    describeRoute({
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given item.',
      operationId: 'GetInstantMixFromItem',
      responses: {
        '200': {
          description: 'Instant playlist returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ExternalIdInfos',
    describeRoute({
      tags: ['ItemLookup'],
      summary: "Get the item's external id info.",
      operationId: 'GetExternalIdInfos',
      responses: {
        '200': {
          description: 'External id info retrieved.',
          content: {
            'application/json': { schema: resolver(z.array(ExternalIdInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ExternalIdInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ExternalIdInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Apply/:itemId',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Applies search criteria to an item and refreshes metadata.',
      operationId: 'ApplySearchCriteria',
      responses: {
        '204': { description: 'Item metadata refreshed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({ replaceAllImages: z.stringbool().default(true).exactOptional() }),
    ),
    validator('json', RemoteSearchResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Book',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get book remote search.',
      operationId: 'GetBookRemoteSearchResults',
      responses: {
        '200': {
          description: 'Book remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', BookInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/BoxSet',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get box set remote search.',
      operationId: 'GetBoxSetRemoteSearchResults',
      responses: {
        '200': {
          description: 'Box set remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', BoxSetInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Movie',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get movie remote search.',
      operationId: 'GetMovieRemoteSearchResults',
      responses: {
        '200': {
          description: 'Movie remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', MovieInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicAlbum',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get music album remote search.',
      operationId: 'GetMusicAlbumRemoteSearchResults',
      responses: {
        '200': {
          description: 'Music album remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', AlbumInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicArtist',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get music artist remote search.',
      operationId: 'GetMusicArtistRemoteSearchResults',
      responses: {
        '200': {
          description: 'Music artist remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', ArtistInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/MusicVideo',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get music video remote search.',
      operationId: 'GetMusicVideoRemoteSearchResults',
      responses: {
        '200': {
          description: 'Music video remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', MusicVideoInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Person',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get person remote search.',
      operationId: 'GetPersonRemoteSearchResults',
      responses: {
        '200': {
          description: 'Person remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('json', PersonLookupInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Series',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get series remote search.',
      operationId: 'GetSeriesRemoteSearchResults',
      responses: {
        '200': {
          description: 'Series remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', SeriesInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/RemoteSearch/Trailer',
    describeRoute({
      tags: ['ItemLookup'],
      summary: 'Get trailer remote search.',
      operationId: 'GetTrailerRemoteSearchResults',
      responses: {
        '200': {
          description: 'Trailer remote search executed.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSearchResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSearchResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('json', TrailerInfoRemoteSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/Refresh',
    describeRoute({
      tags: ['Library'],
      summary: 'Refreshes metadata for an item.',
      operationId: 'RefreshItem',
      responses: {
        '204': { description: 'Item metadata refresh queued.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item to refresh not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        metadataRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        imageRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        replaceAllMetadata: z.stringbool().default(false).exactOptional(),
        replaceAllImages: z.stringbool().default(false).exactOptional(),
        regenerateTrickplay: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets items based on a query.',
      operationId: 'GetItems',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        maxOfficialRating: z.string().exactOptional(),
        hasThemeSong: z.stringbool().exactOptional(),
        hasThemeVideo: z.stringbool().exactOptional(),
        hasSubtitles: z.stringbool().exactOptional(),
        hasSpecialFeature: z.stringbool().exactOptional(),
        hasTrailer: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        indexNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hasParentalRating: z.stringbool().exactOptional(),
        isHd: z.stringbool().exactOptional(),
        is4K: z.stringbool().exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        isUnaired: z.stringbool().exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSavedForUser: z.iso.datetime({ offset: true }).exactOptional(),
        maxPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasOverview: z.stringbool().exactOptional(),
        hasImdbId: z.stringbool().exactOptional(),
        hasTmdbId: z.stringbool().exactOptional(),
        hasTvdbId: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        searchTerm: z.string().exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        isPlayed: z.stringbool().exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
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
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .exactOptional(),
        minOfficialRating: z.string().exactOptional(),
        isLocked: z.stringbool().exactOptional(),
        isPlaceHolder: z.stringbool().exactOptional(),
        hasOfficialRating: z.stringbool().exactOptional(),
        collapseBoxSetItems: z.stringbool().exactOptional(),
        minWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        is3D: z.stringbool().exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        audioLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subtitleLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items',
    describeRoute({
      tags: ['Library'],
      summary: 'Deletes items from the library and filesystem.',
      operationId: 'DeleteItems',
      responses: {
        '204': { description: 'Items deleted.' },
        '401': {
          description: 'Unauthorized access.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId',
    describeRoute({
      tags: ['Library'],
      summary: "Gets an item from a user's library.",
      operationId: 'GetItem',
      responses: {
        '200': {
          description: 'Item returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId',
    describeRoute({
      tags: ['ItemUpdate'],
      summary: 'Updates an item.',
      operationId: 'UpdateItem',
      responses: {
        '204': { description: 'Item updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'json',
      BaseItemDtoSchema.meta({
        description:
          'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:itemId',
    describeRoute({
      tags: ['Library'],
      summary: 'Deletes an item from the library and filesystem.',
      operationId: 'DeleteItem',
      responses: {
        '204': { description: 'Item deleted.' },
        '401': {
          description: 'Unauthorized access.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/ContentType',
    describeRoute({
      tags: ['ItemUpdate'],
      summary: "Updates an item's content type.",
      operationId: 'UpdateItemContentType',
      responses: {
        '204': { description: 'Item content type updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ contentType: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/MetadataEditor',
    describeRoute({
      tags: ['ItemUpdate'],
      summary: 'Gets metadata editor info for an item.',
      operationId: 'GetMetadataEditorInfo',
      responses: {
        '200': {
          description: 'Item metadata editor returned.',
          content: {
            'application/json': { schema: resolver(MetadataEditorInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(MetadataEditorInfoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(MetadataEditorInfoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Ancestors',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets all parents of an item.',
      operationId: 'GetAncestors',
      responses: {
        '200': {
          description: 'Item parents returned.',
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Collections',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets the collections that include the specified item.',
      operationId: 'GetItemCollections',
      responses: {
        '200': {
          description: 'Collections returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'User context missing.' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Download',
    describeRoute({
      tags: ['Library'],
      summary: 'Downloads item media.',
      operationId: 'GetDownload',
      responses: {
        '200': {
          description: 'Media downloaded.',
          content: {
            'video/*': { schema: resolver(z.file()) },
            'audio/*': { schema: resolver(z.file()) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['Download', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/File',
    describeRoute({
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      operationId: 'GetFile',
      responses: {
        '200': {
          description: 'File stream returned.',
          content: {
            'video/*': { schema: resolver(z.file()) },
            'audio/*': { schema: resolver(z.file()) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Similar',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets similar items.',
      operationId: 'GetSimilarItems',
      responses: {
        '200': {
          description: 'Similar items returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeMedia',
    describeRoute({
      tags: ['Library'],
      summary: 'Get theme songs and videos for an item.',
      operationId: 'GetThemeMedia',
      responses: {
        '200': {
          description: 'Theme songs and videos returned.',
          content: {
            'application/json': { schema: resolver(AllThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AllThemeMediaResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AllThemeMediaResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Item not found.' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeSongs',
    describeRoute({
      tags: ['Library'],
      summary: 'Get theme songs for an item.',
      operationId: 'GetThemeSongs',
      responses: {
        '200': {
          description: 'Theme songs returned.',
          content: {
            'application/json': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ThemeMediaResultSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/ThemeVideos',
    describeRoute({
      tags: ['Library'],
      summary: 'Get theme videos for an item.',
      operationId: 'GetThemeVideos',
      responses: {
        '200': {
          description: 'Theme videos returned.',
          content: {
            'application/json': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ThemeMediaResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ThemeMediaResultSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Counts',
    describeRoute({
      tags: ['Library'],
      summary: 'Get item counts.',
      operationId: 'GetItemCounts',
      responses: {
        '200': {
          description: 'Item counts returned.',
          content: {
            'application/json': { schema: resolver(ItemCountsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ItemCountsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ItemCountsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({ userId: z.uuid().exactOptional(), isFavorite: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/PlaybackInfo',
    describeRoute({
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      operationId: 'GetPlaybackInfo',
      responses: {
        '200': {
          description: 'Playback info returned.',
          content: {
            'application/json': { schema: resolver(PlaybackInfoResponseSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/PlaybackInfo',
    describeRoute({
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
      operationId: 'GetPostedPlaybackInfo',
      responses: {
        '200': {
          description: 'Playback info returned.',
          content: {
            'application/json': { schema: resolver(PlaybackInfoResponseSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaybackInfoResponseSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        autoOpenLiveStream: z.stringbool().exactOptional(),
        enableDirectPlay: z.stringbool().exactOptional(),
        enableDirectStream: z.stringbool().exactOptional(),
        enableTranscoding: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PlaybackInfoDtoSchema.meta({ description: 'Playback info dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteImages',
    describeRoute({
      tags: ['RemoteImage'],
      summary: 'Gets available remote images for an item.',
      operationId: 'GetRemoteImages',
      responses: {
        '200': {
          description: 'Remote Images returned.',
          content: {
            'application/json': { schema: resolver(RemoteImageResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(RemoteImageResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(RemoteImageResultSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        type: ImageTypeSchema.exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        providerName: z.string().exactOptional(),
        includeAllLanguages: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/RemoteImages/Download',
    describeRoute({
      tags: ['RemoteImage'],
      summary: 'Downloads a remote image for an item.',
      operationId: 'DownloadRemoteImage',
      responses: {
        '204': { description: 'Remote image downloaded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Remote image not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        type: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteImages/Providers',
    describeRoute({
      tags: ['RemoteImage'],
      summary: 'Gets available remote image providers for an item.',
      operationId: 'GetRemoteImageProviders',
      responses: {
        '200': {
          description: 'Returned remote image providers.',
          content: {
            'application/json': { schema: resolver(z.array(ImageProviderInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ImageProviderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageProviderInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/RemoteSearch/Subtitles/:language',
    describeRoute({
      tags: ['Subtitle'],
      summary: 'Search remote subtitles.',
      operationId: 'SearchRemoteSubtitles',
      responses: {
        '200': {
          description: 'Subtitles retrieved.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteSubtitleInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteSubtitleInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteSubtitleInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid(), language: z.string() })),
    validator('query', z.object({ isPerfectMatch: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:itemId/RemoteSearch/Subtitles/:subtitleId',
    describeRoute({
      tags: ['Subtitle'],
      summary: 'Downloads a remote subtitle.',
      operationId: 'DownloadRemoteSubtitles',
      responses: {
        '204': { description: 'Subtitle downloaded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid(), subtitleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Suggestions',
    describeRoute({
      tags: ['Suggestion'],
      summary: 'Gets suggestions.',
      operationId: 'GetSuggestions',
      responses: {
        '200': {
          description: 'Suggestions returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        mediaType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/Intros',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets intros to play before the main media item plays.',
      operationId: 'GetIntros',
      responses: {
        '200': {
          description: 'Intros returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/LocalTrailers',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets local trailers for an item.',
      operationId: 'GetLocalTrailers',
      responses: {
        '200': {
          description: "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:itemId/SpecialFeatures',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets special features for an item.',
      operationId: 'GetSpecialFeatures',
      responses: {
        '200': {
          description: 'Special features returned.',
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Latest',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets latest media.',
      operationId: 'GetLatestMedia',
      responses: {
        '200': {
          description: 'Latest media returned.',
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isPlayed: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        groupItems: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/Root',
    describeRoute({
      tags: ['Library'],
      summary: "Gets the root folder from a user's library.",
      operationId: 'GetRootFolder',
      responses: {
        '200': {
          description: 'Root folder returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
