import { Elysia } from 'elysia'
import { animal } from './modules/animal'
import { astronomicalobject } from './modules/astronomicalobject'
import { book } from './modules/book'
import { bookcollection } from './modules/bookcollection'
import { bookseries } from './modules/bookseries'
import { character } from './modules/character'
import { comics } from './modules/comics'
import { comiccollection } from './modules/comiccollection'
import { comicseries } from './modules/comicseries'
import { comicstrip } from './modules/comicstrip'
import { company } from './modules/company'
import { conflict } from './modules/conflict'
import { element } from './modules/element'
import { episode } from './modules/episode'
import { food } from './modules/food'
import { literature } from './modules/literature'
import { location } from './modules/location'
import { magazine } from './modules/magazine'
import { magazineseries } from './modules/magazineseries'
import { material } from './modules/material'
import { medicalcondition } from './modules/medicalcondition'
import { movie } from './modules/movie'
import { occupation } from './modules/occupation'
import { organization } from './modules/organization'
import { performer } from './modules/performer'
import { season } from './modules/season'
import { series } from './modules/series'
import { soundtrack } from './modules/soundtrack'
import { spacecraft } from './modules/spacecraft'
import { spacecraftclass } from './modules/spacecraftclass'
import { species } from './modules/species'
import { staff } from './modules/staff'
import { technology } from './modules/technology'
import { title } from './modules/title'
import { tradingcard } from './modules/tradingcard'
import { tradingcarddeck } from './modules/tradingcarddeck'
import { tradingcardset } from './modules/tradingcardset'
import { videogame } from './modules/videogame'
import { videorelease } from './modules/videorelease'
import { weapon } from './modules/weapon'

export const app = new Elysia()
  .use(animal)
  .use(astronomicalobject)
  .use(book)
  .use(bookcollection)
  .use(bookseries)
  .use(character)
  .use(comics)
  .use(comiccollection)
  .use(comicseries)
  .use(comicstrip)
  .use(company)
  .use(conflict)
  .use(element)
  .use(episode)
  .use(food)
  .use(literature)
  .use(location)
  .use(magazine)
  .use(magazineseries)
  .use(material)
  .use(medicalcondition)
  .use(movie)
  .use(occupation)
  .use(organization)
  .use(performer)
  .use(season)
  .use(series)
  .use(soundtrack)
  .use(spacecraft)
  .use(spacecraftclass)
  .use(species)
  .use(staff)
  .use(technology)
  .use(title)
  .use(tradingcard)
  .use(tradingcarddeck)
  .use(tradingcardset)
  .use(videogame)
  .use(videorelease)
  .use(weapon)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
