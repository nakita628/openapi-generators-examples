import { Elysia } from 'elysia'
import { cards } from './modules/cards'
import { categories } from './modules/categories'
import { dexIds } from './modules/dexIds'
import { energyTypes } from './modules/energyTypes'
import { hp } from './modules/hp'
import { illustrators } from './modules/illustrators'
import { rarities } from './modules/rarities'
import { regulationMarks } from './modules/regulationMarks'
import { retreats } from './modules/retreats'
import { series } from './modules/series'
import { sets } from './modules/sets'
import { stages } from './modules/stages'
import { suffixes } from './modules/suffixes'
import { trainerTypes } from './modules/trainerTypes'
import { types } from './modules/types'
import { variants } from './modules/variants'

export const app = new Elysia()
  .use(cards)
  .use(categories)
  .use(dexIds)
  .use(energyTypes)
  .use(hp)
  .use(illustrators)
  .use(rarities)
  .use(regulationMarks)
  .use(retreats)
  .use(series)
  .use(sets)
  .use(stages)
  .use(suffixes)
  .use(trainerTypes)
  .use(types)
  .use(variants)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
