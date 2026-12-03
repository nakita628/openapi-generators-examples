import { Elysia } from 'elysia'
import { getarrivalsanddeparturesbycrs } from './modules/getarrivalsanddeparturesbycrs'
import { getarrivalsbycrs } from './modules/getarrivalsbycrs'
import { getdeparturesbycrs } from './modules/getdeparturesbycrs'
import { getfastestdeparturesbycrs } from './modules/getfastestdeparturesbycrs'
import { getnextdeparturesbycrs } from './modules/getnextdeparturesbycrs'
import { getservicedetailsbyid } from './modules/getservicedetailsbyid'

export const app = new Elysia()
  .use(getarrivalsanddeparturesbycrs)
  .use(getarrivalsbycrs)
  .use(getdeparturesbycrs)
  .use(getfastestdeparturesbycrs)
  .use(getnextdeparturesbycrs)
  .use(getservicedetailsbyid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
