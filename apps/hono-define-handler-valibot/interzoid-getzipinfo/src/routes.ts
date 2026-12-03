import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetzipcodeinfoHandler = defineHandler({
  query: v.object({ license: v.string(), zip: v.string() }),
  response: v.partial(
    v.object({
      AreaSquareMiles: v.string(),
      City: v.string(),
      Code: v.string(),
      Credits: v.string(),
      ElderlyHouseholdPercent: v.string(),
      FarmerHouseholdPercent: v.string(),
      IncomePercent100k: v.string(),
      IncomePercent200k: v.string(),
      IncomePercent50k: v.string(),
      Latitude: v.string(),
      Longitude: v.string(),
      MarriedHouseholdPercent: v.string(),
      Population: v.string(),
      State: v.string(),
      ZipCode: v.string(),
    }),
  ),
})
