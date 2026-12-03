import { Hono } from 'hono'
import {
  getNhArtHandler,
  getNhArtArtworkHandler,
  getNhBugsHandler,
  getNhBugsBugHandler,
  getNhClothingHandler,
  getNhClothingClothingHandler,
  getNhEventsHandler,
  getNhFishHandler,
  getNhFishFishHandler,
  getNhFossilsAllHandler,
  getNhFossilsAllFossilHandler,
  getNhFossilsGroupsHandler,
  getNhFossilsGroupsFossilGroupHandler,
  getNhFossilsIndividualsHandler,
  getNhFossilsIndividualsFossilHandler,
  getNhFurnitureHandler,
  getNhFurnitureFurnitureHandler,
  getNhInteriorHandler,
  getNhInteriorItemHandler,
  getNhItemsHandler,
  getNhItemsItemHandler,
  getNhPhotosHandler,
  getNhPhotosItemHandler,
  getNhRecipesHandler,
  getNhRecipesItemHandler,
  getNhSeaHandler,
  getNhSeaSeaCreatureHandler,
  getNhToolsHandler,
  getNhToolsToolHandler,
} from '../routes'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    getNhArtHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/art/:artwork',
    getNhArtArtworkHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/bugs',
    getNhBugsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/bugs/:bug',
    getNhBugsBugHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/clothing',
    getNhClothingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/clothing/:clothing',
    getNhClothingClothingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/events',
    getNhEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fish',
    getNhFishHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fish/:fish',
    getNhFishFishHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/all',
    getNhFossilsAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/all/:fossil',
    getNhFossilsAllFossilHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/groups',
    getNhFossilsGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    getNhFossilsGroupsFossilGroupHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/individuals',
    getNhFossilsIndividualsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    getNhFossilsIndividualsFossilHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/furniture',
    getNhFurnitureHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/furniture/:furniture',
    getNhFurnitureFurnitureHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/interior',
    getNhInteriorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/interior/:item',
    getNhInteriorItemHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/items',
    getNhItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/items/:item',
    getNhItemsItemHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/photos',
    getNhPhotosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/photos/:item',
    getNhPhotosItemHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/recipes',
    getNhRecipesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/recipes/:item',
    getNhRecipesItemHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/sea',
    getNhSeaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/sea/:sea_creature',
    getNhSeaSeaCreatureHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/tools',
    getNhToolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nh/tools/:tool',
    getNhToolsToolHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
