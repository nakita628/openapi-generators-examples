import { Elysia } from 'elysia'
import { analystdata } from './modules/analystdata'
import { attributes } from './modules/attributes'
import { collections } from './modules/collections'
import { eventreports } from './modules/eventreports'
import { events } from './modules/events'
import { galaxies } from './modules/galaxies'
import { galaxyClusters } from './modules/galaxyClusters'
import { users } from './modules/users'
import { admin } from './modules/admin'
import { organisations } from './modules/organisations'
import { servers } from './modules/servers'
import { sharingGroups } from './modules/sharingGroups'
import { sharingGroupBlueprints } from './modules/sharingGroupBlueprints'
import { feeds } from './modules/feeds'
import { warninglists } from './modules/warninglists'
import { noticelists } from './modules/noticelists'
import { objects } from './modules/objects'
import { sightings } from './modules/sightings'
import { tags } from './modules/tags'
import { authKeys } from './modules/authKeys'
import { userSettings } from './modules/userSettings'
import { taxonomies } from './modules/taxonomies'

export const app = new Elysia()
  .use(analystdata)
  .use(attributes)
  .use(collections)
  .use(eventreports)
  .use(events)
  .use(galaxies)
  .use(galaxyClusters)
  .use(users)
  .use(admin)
  .use(organisations)
  .use(servers)
  .use(sharingGroups)
  .use(sharingGroupBlueprints)
  .use(feeds)
  .use(warninglists)
  .use(noticelists)
  .use(objects)
  .use(sightings)
  .use(tags)
  .use(authKeys)
  .use(userSettings)
  .use(taxonomies)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
