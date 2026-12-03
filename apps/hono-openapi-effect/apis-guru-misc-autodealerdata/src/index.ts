import { Hono } from 'hono'
import {
  daysSupplyHandler,
  daysToSellHandler,
  getBrandsHandler,
  getDealersHandler,
  getDealersByIdHandler,
  getDealersByRegionHandler,
  getInactiveModelsHandler,
  getModelsHandler,
  getRegionBrandMarketShareHandler,
  getRegionMarketShareHandler,
  getRegionsHandler,
  getSubUserKeysHandler,
  getTokenHandler,
  listPriceHandler,
  listingsHandler,
  listingsByDateHandler,
  listingsByRegionHandler,
  listingsByRegionAndDateHandler,
  listingsByZipCodeHandler,
  listingsByZipCodeAndDateHandler,
  listings2Handler,
  makeSubUserKeyHandler,
  modelYearDistHandler,
  regionDailySalesHandler,
  regionSalesHandler,
  revokeSubUserKeyHandler,
  salePriceHandler,
  salePriceHistogramHandler,
  similarSalePriceHandler,
  topModelsHandler,
  valuationHandler,
  vehicleHistoryHandler,
  vehicleSeenHandler,
  vinDecodeHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', daysSupplyHandler)
  .route('/', daysToSellHandler)
  .route('/', getBrandsHandler)
  .route('/', getDealersHandler)
  .route('/', getDealersByIdHandler)
  .route('/', getDealersByRegionHandler)
  .route('/', getInactiveModelsHandler)
  .route('/', getModelsHandler)
  .route('/', getRegionBrandMarketShareHandler)
  .route('/', getRegionMarketShareHandler)
  .route('/', getRegionsHandler)
  .route('/', getSubUserKeysHandler)
  .route('/', getTokenHandler)
  .route('/', listPriceHandler)
  .route('/', listingsHandler)
  .route('/', listingsByDateHandler)
  .route('/', listingsByRegionHandler)
  .route('/', listingsByRegionAndDateHandler)
  .route('/', listingsByZipCodeHandler)
  .route('/', listingsByZipCodeAndDateHandler)
  .route('/', listings2Handler)
  .route('/', makeSubUserKeyHandler)
  .route('/', modelYearDistHandler)
  .route('/', regionDailySalesHandler)
  .route('/', regionSalesHandler)
  .route('/', revokeSubUserKeyHandler)
  .route('/', salePriceHandler)
  .route('/', salePriceHistogramHandler)
  .route('/', similarSalePriceHandler)
  .route('/', topModelsHandler)
  .route('/', valuationHandler)
  .route('/', vehicleHistoryHandler)
  .route('/', vehicleSeenHandler)
  .route('/', vinDecodeHandler)

export default app
