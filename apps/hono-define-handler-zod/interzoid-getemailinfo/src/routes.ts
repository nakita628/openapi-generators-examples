import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetemailinfoHandler = defineHandler({
  query: z.object({ license: z.string(), email: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Email: z.string().exactOptional(),
    Geolocation: z.string().exactOptional(),
    Info: z.string().exactOptional(),
    IsDisposable: z.string().exactOptional(),
    IsEducational: z.string().exactOptional(),
    IsGeneric: z.string().exactOptional(),
    IsGovernment: z.string().exactOptional(),
    IsOrganizational: z.string().exactOptional(),
    IsVulgar: z.string().exactOptional(),
    Response: z.string().exactOptional(),
  }),
})
