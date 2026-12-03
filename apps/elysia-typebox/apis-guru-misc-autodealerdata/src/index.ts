import { Elysia } from 'elysia'
import { dayssupply } from './modules/dayssupply'
import { daystosell } from './modules/daystosell'
import { getbrands } from './modules/getbrands'
import { getdealers } from './modules/getdealers'
import { getdealersbyid } from './modules/getdealersbyid'
import { getdealersbyregion } from './modules/getdealersbyregion'
import { getinactivemodels } from './modules/getinactivemodels'
import { getmodels } from './modules/getmodels'
import { getregionbrandmarketshare } from './modules/getregionbrandmarketshare'
import { getregionmarketshare } from './modules/getregionmarketshare'
import { getregions } from './modules/getregions'
import { getsubuserkeys } from './modules/getsubuserkeys'
import { gettoken } from './modules/gettoken'
import { listprice } from './modules/listprice'
import { listings } from './modules/listings'
import { listings2 } from './modules/listings2'
import { listingsbydate } from './modules/listingsbydate'
import { listingsbyregion } from './modules/listingsbyregion'
import { listingsbyregionanddate } from './modules/listingsbyregionanddate'
import { listingsbyzipcode } from './modules/listingsbyzipcode'
import { listingsbyzipcodeanddate } from './modules/listingsbyzipcodeanddate'
import { makesubuserkey } from './modules/makesubuserkey'
import { modelyeardist } from './modules/modelyeardist'
import { regiondailysales } from './modules/regiondailysales'
import { regionsales } from './modules/regionsales'
import { revokesubuserkey } from './modules/revokesubuserkey'
import { saleprice } from './modules/saleprice'
import { salepricehistogram } from './modules/salepricehistogram'
import { similarsaleprice } from './modules/similarsaleprice'
import { topmodels } from './modules/topmodels'
import { valuation } from './modules/valuation'
import { vehiclehistory } from './modules/vehiclehistory'
import { vehicleseen } from './modules/vehicleseen'
import { vindecode } from './modules/vindecode'

export const app = new Elysia()
  .use(dayssupply)
  .use(daystosell)
  .use(getbrands)
  .use(getdealers)
  .use(getdealersbyid)
  .use(getdealersbyregion)
  .use(getinactivemodels)
  .use(getmodels)
  .use(getregionbrandmarketshare)
  .use(getregionmarketshare)
  .use(getregions)
  .use(getsubuserkeys)
  .use(gettoken)
  .use(listprice)
  .use(listings)
  .use(listings2)
  .use(listingsbydate)
  .use(listingsbyregion)
  .use(listingsbyregionanddate)
  .use(listingsbyzipcode)
  .use(listingsbyzipcodeanddate)
  .use(makesubuserkey)
  .use(modelyeardist)
  .use(regiondailysales)
  .use(regionsales)
  .use(revokesubuserkey)
  .use(saleprice)
  .use(salepricehistogram)
  .use(similarsaleprice)
  .use(topmodels)
  .use(valuation)
  .use(vehiclehistory)
  .use(vehicleseen)
  .use(vindecode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
