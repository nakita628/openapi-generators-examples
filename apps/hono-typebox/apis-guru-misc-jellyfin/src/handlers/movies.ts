import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ItemFieldsSchema } from '../components'

export const moviesHandler = new Hono()
  .get(
    '/Movies/Recommendations',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Optional. Filter by user id, and attach user data.',
            }),
            Type.Null(),
          ]),
        ),
        parentId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ItemFieldsSchema, { description: 'Optional. The fields to return.' }),
            Type.Null(),
          ]),
        ),
        categoryLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        itemLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Movies/:itemId/Similar',
    tbValidator(
      'param',
      Type.Object({ itemId: Type.String({ format: 'uuid', description: 'The item id.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        excludeArtistIds: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ format: 'uuid' }), { description: 'Exclude artist ids.' }),
            Type.Null(),
          ]),
        ),
        userId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Optional. Filter by user id, and attach user data.',
            }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ItemFieldsSchema, {
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
