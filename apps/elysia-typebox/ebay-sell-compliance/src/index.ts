import { Elysia } from 'elysia'
import { listingViolation } from './modules/listingViolation'
import { listingViolationSummary } from './modules/listingViolationSummary'
import { suppressListingViolation } from './modules/suppressListingViolation'

export const app = new Elysia()
  .use(listingViolation)
  .use(listingViolationSummary)
  .use(suppressListingViolation)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
