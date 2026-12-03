import { t, type UnwrapSchema } from 'elysia'
import {
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsNoMatchedSchema,
  NHFurnitureSchema,
  NHIndividualFossilSchema,
  NHInteriorSchema,
  NHItemSchema,
  NHPhotoSchema,
  NHRecipeSchema,
  NHSeaCreatureSchema,
  NHToolSchema,
} from '../../components/schemas'

export const NhModel = {
  getNhArtQuery: t.Object({
    hasfake: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhArtHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhArtResponse200: t.Array(NHArtworkSchema),
  getNhArtByArtworkParams: t.Object({ artwork: t.String() }),
  getNhArtByArtworkQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhArtByArtworkHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhBugsQuery: t.Object({
    month: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhBugsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhBugsResponse200: t.Array(NHBugSchema),
  getNhBugsByBugParams: t.Object({ bug: t.String() }),
  getNhBugsByBugQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhBugsByBugHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhClothingQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(
        [
          'Tops',
          'Bottoms',
          'Dress-up',
          'Headwear',
          'Accessories',
          'Socks',
          'Shoes',
          'Bags',
          'Umbrellas',
        ],
        { default: undefined },
      ),
    ),
    color: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ],
          { default: undefined },
        ),
      ),
    ),
    style: t.Optional(
      t.Array(
        t.UnionEnum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'], {
          default: undefined,
        }),
      ),
    ),
    labeltheme: t.Optional(
      t.UnionEnum(
        [
          'Comfy',
          'Everyday',
          'Fairy tale',
          'Formal',
          'Goth',
          'Outdoorsy',
          'Party',
          'Sporty',
          'Theatrical',
          'Vacation',
          'Work',
        ],
        { default: undefined },
      ),
    ),
    excludedetails: t.Optional(t.String()),
  }),
  getNhClothingHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhClothingResponse200: t.Array(NHClothingSchema),
  getNhClothingByClothingParams: t.Object({ clothing: t.String() }),
  getNhClothingByClothingQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhClothingByClothingHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhEventsQuery: t.Object({
    date: t.Optional(t.String()),
    year: t.Optional(t.String()),
    month: t.Optional(t.String()),
    day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhEventsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhEventsResponse200: t.Array(NHEventSchema),
  getNhFishQuery: t.Object({
    month: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFishHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFishResponse200: t.Array(NHFishSchema),
  getNhFishByFishParams: t.Object({ fish: t.String() }),
  getNhFishByFishQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFishByFishHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsAllQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsAllHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsAllResponse200: t.Array(NHFossilGroupWithIndividualFossilsNoMatchedSchema),
  getNhFossilsAllByFossilParams: t.Object({ fossil: t.String() }),
  getNhFossilsAllByFossilQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsAllByFossilHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsGroupsQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsGroupsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsGroupsResponse200: t.Array(NHFossilGroupSchema),
  getNhFossilsGroupsByFossil_groupParams: t.Object({ fossil_group: t.String() }),
  getNhFossilsGroupsByFossil_groupQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsGroupsByFossil_groupHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsIndividualsQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsIndividualsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFossilsIndividualsResponse200: t.Array(NHIndividualFossilSchema),
  getNhFossilsIndividualsByFossilParams: t.Object({ fossil: t.String() }),
  getNhFossilsIndividualsByFossilQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFossilsIndividualsByFossilHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFurnitureQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(['Housewares', 'Miscellaneous', 'Wall-mounted'], { default: undefined }),
    ),
    color: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ],
          { default: undefined },
        ),
      ),
    ),
    excludedetails: t.Optional(t.String()),
  }),
  getNhFurnitureHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhFurnitureResponse200: t.Array(NHFurnitureSchema),
  getNhFurnitureByFurnitureParams: t.Object({ furniture: t.String() }),
  getNhFurnitureByFurnitureQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhFurnitureByFurnitureHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhInteriorQuery: t.Object({
    color: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ],
          { default: undefined },
        ),
      ),
    ),
    excludedetails: t.Optional(t.String()),
  }),
  getNhInteriorHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhInteriorResponse200: t.Array(NHInteriorSchema),
  getNhInteriorByItemParams: t.Object({ item: t.String() }),
  getNhInteriorByItemQuery: t.Object({
    color: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Aqua',
            'Beige',
            'Black',
            'Blue',
            'Brown',
            'Colorful',
            'Gray',
            'Green',
            'Orange',
            'Pink',
            'Purple',
            'Red',
            'White',
            'Yellow',
          ],
          { default: undefined },
        ),
      ),
    ),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhInteriorByItemHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhItemsQuery: t.Object({ excludedetails: t.Optional(t.String()) }),
  getNhItemsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhItemsResponse200: t.Array(NHItemSchema),
  getNhItemsByItemParams: t.Object({ item: t.String() }),
  getNhItemsByItemQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhItemsByItemHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhPhotosQuery: t.Object({ excludedetails: t.Optional(t.String()) }),
  getNhPhotosHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhPhotosResponse200: t.Array(NHPhotoSchema),
  getNhPhotosByItemParams: t.Object({ item: t.String() }),
  getNhPhotosByItemQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhPhotosByItemHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhRecipesQuery: t.Object({
    material: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhRecipesHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhRecipesResponse200: t.Array(NHRecipeSchema),
  getNhRecipesByItemParams: t.Object({ item: t.String() }),
  getNhRecipesByItemQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhRecipesByItemHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhSeaQuery: t.Object({
    month: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhSeaHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhSeaResponse200: t.Array(NHSeaCreatureSchema),
  getNhSeaBySea_creatureParams: t.Object({ sea_creature: t.String() }),
  getNhSeaBySea_creatureQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhSeaBySea_creatureHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhToolsQuery: t.Object({ excludedetails: t.Optional(t.String()) }),
  getNhToolsHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getNhToolsResponse200: t.Array(NHToolSchema),
  getNhToolsByToolParams: t.Object({ tool: t.String() }),
  getNhToolsByToolQuery: t.Object({
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNhToolsByToolHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
} as const

export type NhModel = { [k in keyof typeof NhModel]: UnwrapSchema<(typeof NhModel)[k]> }
