import { Hono } from 'hono'
import {
  getSearchCarActiveHandler,
  postSearchCarActiveRankHandler,
  postSearchCarActiveRankListingsHandler,
  getSearchCarAuctionActiveHandler,
  getSearchCarAutoCompleteHandler,
  getSearchCarFsboActiveHandler,
  getSearchCarIncentiveOemHandler,
  getSearchCarRecentsHandler,
  getSearchCarUkActiveHandler,
  getSearchCarUkRecentsHandler,
  getSearchHeavyEquipmentActiveHandler,
  getSearchHeavyEquipmentAutoCompleteHandler,
  getSearchMotorcycleActiveHandler,
  getSearchMotorcycleAutoCompleteHandler,
  getSearchRvActiveHandler,
  getSearchRvAutoCompleteHandler,
  getSearchRvUkActiveHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    getSearchCarActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/car/active/rank',
    postSearchCarActiveRankHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/car/active/rank/listings',
    postSearchCarActiveRankListingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/auction/active',
    getSearchCarAuctionActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/auto-complete',
    getSearchCarAutoCompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/fsbo/active',
    getSearchCarFsboActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/incentive/oem',
    getSearchCarIncentiveOemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/recents',
    getSearchCarRecentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/uk/active',
    getSearchCarUkActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/car/uk/recents',
    getSearchCarUkRecentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/heavy-equipment/active',
    getSearchHeavyEquipmentActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/heavy-equipment/auto-complete',
    getSearchHeavyEquipmentAutoCompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/motorcycle/active',
    getSearchMotorcycleActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/motorcycle/auto-complete',
    getSearchMotorcycleAutoCompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/rv/active',
    getSearchRvActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/rv/auto-complete',
    getSearchRvAutoCompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/rv/uk/active',
    getSearchRvUkActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
