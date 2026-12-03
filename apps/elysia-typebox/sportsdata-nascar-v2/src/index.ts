import { Elysia } from 'elysia'
import { driverraceprojections } from './modules/driverraceprojections'
import { driver } from './modules/driver'
import { drivers } from './modules/drivers'
import { raceresult } from './modules/raceresult'
import { races } from './modules/races'
import { series } from './modules/series'

export const app = new Elysia()
  .use(driverraceprojections)
  .use(driver)
  .use(drivers)
  .use(raceresult)
  .use(races)
  .use(series)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
