import { Elysia } from 'elysia'
import {
  Error401Schema,
  Error404Schema,
  Error500Schema,
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsSchema,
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
import { NhModel } from './model'

export const nh = new Elysia()
  .model({
    Error401: Error401Schema,
    Error404: Error404Schema,
    Error500: Error500Schema,
    NHArtwork: NHArtworkSchema,
    NHBug: NHBugSchema,
    NHClothing: NHClothingSchema,
    NHEvent: NHEventSchema,
    NHFish: NHFishSchema,
    NHFossilGroup: NHFossilGroupSchema,
    NHFossilGroupWithIndividualFossils: NHFossilGroupWithIndividualFossilsSchema,
    NHFossilGroupWithIndividualFossilsNoMatched: NHFossilGroupWithIndividualFossilsNoMatchedSchema,
    NHFurniture: NHFurnitureSchema,
    NHIndividualFossil: NHIndividualFossilSchema,
    NHInterior: NHInteriorSchema,
    NHItem: NHItemSchema,
    NHPhoto: NHPhotoSchema,
    NHRecipe: NHRecipeSchema,
    NHSeaCreature: NHSeaCreatureSchema,
    NHTool: NHToolSchema,
  })
  .get('/nh/art', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhArtQuery,
    headers: NhModel.getNhArtHeaders,
    response: { 200: NhModel.getNhArtResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons artwork',
      description:
        'Get a list of all artwork and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhArt',
    },
  })
  .get('/nh/art/:artwork', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhArtByArtworkParams,
    query: NhModel.getNhArtByArtworkQuery,
    headers: NhModel.getNhArtByArtworkHeaders,
    response: { 200: 'NHArtwork', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons artwork',
      description:
        'Retrieve information about a specific artwork in *Animal Crossing: New Horizons*.',
      operationId: 'getNhArtByArtwork',
    },
  })
  .get('/nh/bugs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhBugsQuery,
    headers: NhModel.getNhBugsHeaders,
    response: { 200: NhModel.getNhBugsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons bugs',
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhBugs',
    },
  })
  .get('/nh/bugs/:bug', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhBugsByBugParams,
    query: NhModel.getNhBugsByBugQuery,
    headers: NhModel.getNhBugsByBugHeaders,
    response: { 200: 'NHBug', 401: 'Error401', 404: 'Error404', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons bug',
      description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
      operationId: 'getNhBugsByBug',
    },
  })
  .get('/nh/clothing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhClothingQuery,
    headers: NhModel.getNhClothingHeaders,
    response: { 200: NhModel.getNhClothingResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons clothing',
      description:
        'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhClothing',
    },
  })
  .get('/nh/clothing/:clothing', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhClothingByClothingParams,
    query: NhModel.getNhClothingByClothingQuery,
    headers: NhModel.getNhClothingByClothingHeaders,
    response: { 200: 'NHClothing', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons clothing',
      description:
        'Retrieve information about a specific clothing item in *Animal Crossing: New Horizons*.',
      operationId: 'getNhClothingByClothing',
    },
  })
  .get('/nh/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhEventsQuery,
    headers: NhModel.getNhEventsHeaders,
    response: { 200: NhModel.getNhEventsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons events',
      description:
        'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
      operationId: 'getNhEvents',
    },
  })
  .get('/nh/fish', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhFishQuery,
    headers: NhModel.getNhFishHeaders,
    response: { 200: NhModel.getNhFishResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons fish',
      description: 'Get a list of all fish and their details in *New Horizons*.',
      operationId: 'getNhFish',
    },
  })
  .get('/nh/fish/:fish', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhFishByFishParams,
    query: NhModel.getNhFishByFishQuery,
    headers: NhModel.getNhFishByFishHeaders,
    response: { 200: 'NHFish', 401: 'Error401', 404: 'Error404', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons fish',
      description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFishByFish',
    },
  })
  .get('/nh/fossils/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhFossilsAllQuery,
    headers: NhModel.getNhFossilsAllHeaders,
    response: { 200: NhModel.getNhFossilsAllResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons fossil groups or individual fossil',
      description:
        'Get a list of all the fossil groups with their respective individual fossils in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsAll',
    },
  })
  .get('/nh/fossils/all/:fossil', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhFossilsAllByFossilParams,
    query: NhModel.getNhFossilsAllByFossilQuery,
    headers: NhModel.getNhFossilsAllByFossilHeaders,
    response: { 200: 'NHFossilGroupWithIndividualFossils', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons fossil group with individual fossils',
      description:
        'Retrieve information about a specific fossil group with their respective individual fossils in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsAllByFossil',
    },
  })
  .get('/nh/fossils/groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhFossilsGroupsQuery,
    headers: NhModel.getNhFossilsGroupsHeaders,
    response: { 200: NhModel.getNhFossilsGroupsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons fossil groups',
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsGroups',
    },
  })
  .get('/nh/fossils/groups/:fossil_group', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhFossilsGroupsByFossil_groupParams,
    query: NhModel.getNhFossilsGroupsByFossil_groupQuery,
    headers: NhModel.getNhFossilsGroupsByFossil_groupHeaders,
    response: { 200: 'NHFossilGroup', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons fossil group',
      description:
        'Retrieve information about a specific fossil group in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsGroupsByFossil_group',
    },
  })
  .get('/nh/fossils/individuals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhFossilsIndividualsQuery,
    headers: NhModel.getNhFossilsIndividualsHeaders,
    response: { 200: NhModel.getNhFossilsIndividualsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons fossils',
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsIndividuals',
    },
  })
  .get('/nh/fossils/individuals/:fossil', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhFossilsIndividualsByFossilParams,
    query: NhModel.getNhFossilsIndividualsByFossilQuery,
    headers: NhModel.getNhFossilsIndividualsByFossilHeaders,
    response: { 200: 'NHIndividualFossil', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons fossil',
      description:
        'Retrieve information about a specific individual fossil in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFossilsIndividualsByFossil',
    },
  })
  .get('/nh/furniture', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhFurnitureQuery,
    headers: NhModel.getNhFurnitureHeaders,
    response: { 200: NhModel.getNhFurnitureResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons furniture',
      description:
        'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFurniture',
    },
  })
  .get('/nh/furniture/:furniture', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhFurnitureByFurnitureParams,
    query: NhModel.getNhFurnitureByFurnitureQuery,
    headers: NhModel.getNhFurnitureByFurnitureHeaders,
    response: { 200: 'NHFurniture', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons furniture',
      description:
        'Retrieve information about a specific furniture in *Animal Crossing: New Horizons*.',
      operationId: 'getNhFurnitureByFurniture',
    },
  })
  .get('/nh/interior', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhInteriorQuery,
    headers: NhModel.getNhInteriorHeaders,
    response: { 200: NhModel.getNhInteriorResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons interior items',
      description:
        'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhInterior',
    },
  })
  .get('/nh/interior/:item', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhInteriorByItemParams,
    query: NhModel.getNhInteriorByItemQuery,
    headers: NhModel.getNhInteriorByItemHeaders,
    response: { 200: 'NHInterior', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons interior item',
      description:
        'Retrieve information about a specific interior item in *Animal Crossing: New Horizons*.',
      operationId: 'getNhInteriorByItem',
    },
  })
  .get('/nh/items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhItemsQuery,
    headers: NhModel.getNhItemsHeaders,
    response: { 200: NhModel.getNhItemsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Miscellaneous New Horizons items',
      description:
        'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhItems',
    },
  })
  .get('/nh/items/:item', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhItemsByItemParams,
    query: NhModel.getNhItemsByItemQuery,
    headers: NhModel.getNhItemsByItemHeaders,
    response: { 200: 'NHItem', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons miscellaneous item',
      description:
        'Retrieve information about a miscellaneous item (such as materials, star fragments, fruits, fences, and plants) in *Animal Crossing: New Horizons*.',
      operationId: 'getNhItemsByItem',
    },
  })
  .get('/nh/photos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhPhotosQuery,
    headers: NhModel.getNhPhotosHeaders,
    response: { 200: NhModel.getNhPhotosResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons photos and posters',
      description:
        'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhPhotos',
    },
  })
  .get('/nh/photos/:item', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhPhotosByItemParams,
    query: NhModel.getNhPhotosByItemQuery,
    headers: NhModel.getNhPhotosByItemHeaders,
    response: { 200: 'NHPhoto', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons photo or poster',
      description:
        'Retrieve information about a character photo or poster in *Animal Crossing: New Horizons*.',
      operationId: 'getNhPhotosByItem',
    },
  })
  .get('/nh/recipes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhRecipesQuery,
    headers: NhModel.getNhRecipesHeaders,
    response: { 200: NhModel.getNhRecipesResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons recipes',
      description:
        'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhRecipes',
    },
  })
  .get('/nh/recipes/:item', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhRecipesByItemParams,
    query: NhModel.getNhRecipesByItemQuery,
    headers: NhModel.getNhRecipesByItemHeaders,
    response: { 200: 'NHRecipe', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons recipe',
      description:
        'Retrieve information about a specific recipe in *Animal Crossing: New Horizons*.',
      operationId: 'getNhRecipesByItem',
    },
  })
  .get('/nh/sea', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhSeaQuery,
    headers: NhModel.getNhSeaHeaders,
    response: { 200: NhModel.getNhSeaResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons sea creatures',
      description:
        'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhSea',
    },
  })
  .get('/nh/sea/:sea_creature', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhSeaBySea_creatureParams,
    query: NhModel.getNhSeaBySea_creatureQuery,
    headers: NhModel.getNhSeaBySea_creatureHeaders,
    response: { 200: 'NHSeaCreature', 401: 'Error401', 404: 'Error404', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons sea creature',
      description:
        'Retrieve information about a specific sea creature in *Animal Crossing: New Horizons*.',
      operationId: 'getNhSeaBySea_creature',
    },
  })
  .get('/nh/tools', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NhModel.getNhToolsQuery,
    headers: NhModel.getNhToolsHeaders,
    response: { 200: NhModel.getNhToolsResponse200, 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'All New Horizons tools',
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      operationId: 'getNhTools',
    },
  })
  .get('/nh/tools/:tool', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NhModel.getNhToolsByToolParams,
    query: NhModel.getNhToolsByToolQuery,
    headers: NhModel.getNhToolsByToolHeaders,
    response: { 200: 'NHTool', 401: 'Error401', 500: 'Error500' },
    detail: {
      tags: [],
      summary: 'Single New Horizons tool',
      description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
      operationId: 'getNhToolsByTool',
    },
  })
