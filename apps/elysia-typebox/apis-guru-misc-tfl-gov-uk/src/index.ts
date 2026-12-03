import { Elysia } from 'elysia'
import { accidentstats } from './modules/accidentstats'
import { airquality } from './modules/airquality'
import { bikepoint } from './modules/bikepoint'
import { cabwise } from './modules/cabwise'
import { journey } from './modules/journey'
import { line } from './modules/line'
import { mode } from './modules/mode'
import { occupancy } from './modules/occupancy'
import { place } from './modules/place'
import { road } from './modules/road'
import { search } from './modules/search'
import { stoppoint } from './modules/stoppoint'
import { traveltimes } from './modules/traveltimes'
import { vehicle } from './modules/vehicle'

export const app = new Elysia()
  .use(accidentstats)
  .use(airquality)
  .use(bikepoint)
  .use(cabwise)
  .use(journey)
  .use(line)
  .use(mode)
  .use(occupancy)
  .use(place)
  .use(road)
  .use(search)
  .use(stoppoint)
  .use(traveltimes)
  .use(vehicle)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
