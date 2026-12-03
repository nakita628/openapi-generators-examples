import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetzipcodeinfoHandler = defineHandler({
  query: z.object({ license: z.string(), zip: z.string() }),
  response: z.object({
    AreaSquareMiles: z.string().exactOptional(),
    City: z.string().exactOptional(),
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    ElderlyHouseholdPercent: z.string().exactOptional(),
    FarmerHouseholdPercent: z.string().exactOptional(),
    IncomePercent100k: z.string().exactOptional(),
    IncomePercent200k: z.string().exactOptional(),
    IncomePercent50k: z.string().exactOptional(),
    Latitude: z.string().exactOptional(),
    Longitude: z.string().exactOptional(),
    MarriedHouseholdPercent: z.string().exactOptional(),
    Population: z.string().exactOptional(),
    State: z.string().exactOptional(),
    ZipCode: z.string().exactOptional(),
  }),
})
