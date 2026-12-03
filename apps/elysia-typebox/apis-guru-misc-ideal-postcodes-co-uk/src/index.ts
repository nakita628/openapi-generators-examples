import { Elysia } from 'elysia'
import { addresses } from './modules/addresses'
import { autocomplete } from './modules/autocomplete'
import { cleanse } from './modules/cleanse'
import { emails } from './modules/emails'
import { keys } from './modules/keys'
import { phoneNumbers } from './modules/phoneNumbers'
import { places } from './modules/places'
import { postcodes } from './modules/postcodes'
import { udprn } from './modules/udprn'
import { umprn } from './modules/umprn'

export const app = new Elysia()
  .use(addresses)
  .use(autocomplete)
  .use(cleanse)
  .use(emails)
  .use(keys)
  .use(phoneNumbers)
  .use(places)
  .use(postcodes)
  .use(udprn)
  .use(umprn)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
