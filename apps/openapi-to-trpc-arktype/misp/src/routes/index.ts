import { initTRPC } from '@trpc/server'
import { analystDataRouter } from './analyst-data'
import { attributesRouter } from './attributes'
import { collectionsRouter } from './collections'
import { eventReportsRouter } from './event-reports'
import { eventsRouter } from './events'
import { galaxiesRouter } from './galaxies'
import { galaxyClustersRouter } from './galaxy-clusters'
import { usersRouter } from './users'
import { adminRouter } from './admin'
import { organisationsRouter } from './organisations'
import { serversRouter } from './servers'
import { sharingGroupsRouter } from './sharing-groups'
import { sharingGroupBlueprintsRouter } from './sharing-group-blueprints'
import { feedsRouter } from './feeds'
import { warninglistsRouter } from './warninglists'
import { noticelistsRouter } from './noticelists'
import { objectsRouter } from './objects'
import { sightingsRouter } from './sightings'
import { tagsRouter } from './tags'
import { authKeysRouter } from './auth-keys'
import { userSettingsRouter } from './user-settings'
import { taxonomiesRouter } from './taxonomies'

const t = initTRPC.create()

export const appRouter = t.router({
  analystData: analystDataRouter,
  attributes: attributesRouter,
  collections: collectionsRouter,
  eventReports: eventReportsRouter,
  events: eventsRouter,
  galaxies: galaxiesRouter,
  galaxyClusters: galaxyClustersRouter,
  users: usersRouter,
  admin: adminRouter,
  organisations: organisationsRouter,
  servers: serversRouter,
  sharingGroups: sharingGroupsRouter,
  sharingGroupBlueprints: sharingGroupBlueprintsRouter,
  feeds: feedsRouter,
  warninglists: warninglistsRouter,
  noticelists: noticelistsRouter,
  objects: objectsRouter,
  sightings: sightingsRouter,
  tags: tagsRouter,
  authKeys: authKeysRouter,
  userSettings: userSettingsRouter,
  taxonomies: taxonomiesRouter,
})
