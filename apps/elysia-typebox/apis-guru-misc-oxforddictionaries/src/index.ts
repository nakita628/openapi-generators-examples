import { Elysia } from 'elysia'
import { domains } from './modules/domains'
import { entries } from './modules/entries'
import { filters } from './modules/filters'
import { grammaticalfeatures } from './modules/grammaticalfeatures'
import { inflections } from './modules/inflections'
import { languages } from './modules/languages'
import { lexicalcategories } from './modules/lexicalcategories'
import { regions } from './modules/regions'
import { registers } from './modules/registers'
import { search } from './modules/search'
import { stats } from './modules/stats'
import { wordlist } from './modules/wordlist'

export const app = new Elysia()
  .use(domains)
  .use(entries)
  .use(filters)
  .use(grammaticalfeatures)
  .use(inflections)
  .use(languages)
  .use(lexicalcategories)
  .use(regions)
  .use(registers)
  .use(search)
  .use(stats)
  .use(wordlist)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
