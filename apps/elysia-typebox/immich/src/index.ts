import { Elysia } from 'elysia'
import { activities } from './modules/activities'
import { admin } from './modules/admin'
import { albums } from './modules/albums'
import { apiKeys } from './modules/apiKeys'
import { assetFiles } from './modules/assetFiles'
import { assets } from './modules/assets'
import { auth } from './modules/auth'
import { clusterGroups } from './modules/clusterGroups'
import { config } from './modules/config'
import { download } from './modules/download'
import { duplicates } from './modules/duplicates'
import { faces } from './modules/faces'
import { jobs } from './modules/jobs'
import { libraries } from './modules/libraries'
import { map } from './modules/map'
import { memories } from './modules/memories'
import { notifications } from './modules/notifications'
import { oauth } from './modules/oauth'
import { partners } from './modules/partners'
import { passkeys } from './modules/passkeys'
import { people } from './modules/people'
import { plugins } from './modules/plugins'
import { publicModule } from './modules/public'
import { queues } from './modules/queues'
import { search } from './modules/search'
import { server } from './modules/server'
import { sessions } from './modules/sessions'
import { sharedLinks } from './modules/sharedLinks'
import { stacks } from './modules/stacks'
import { sync } from './modules/sync'
import { systemConfig } from './modules/systemConfig'
import { systemMetadata } from './modules/systemMetadata'
import { tags } from './modules/tags'
import { timeline } from './modules/timeline'
import { trash } from './modules/trash'
import { users } from './modules/users'
import { view } from './modules/view'
import { workflows } from './modules/workflows'

export const app = new Elysia()
  .use(activities)
  .use(admin)
  .use(albums)
  .use(apiKeys)
  .use(assetFiles)
  .use(assets)
  .use(auth)
  .use(clusterGroups)
  .use(config)
  .use(download)
  .use(duplicates)
  .use(faces)
  .use(jobs)
  .use(libraries)
  .use(map)
  .use(memories)
  .use(notifications)
  .use(oauth)
  .use(partners)
  .use(passkeys)
  .use(people)
  .use(plugins)
  .use(publicModule)
  .use(queues)
  .use(search)
  .use(server)
  .use(sessions)
  .use(sharedLinks)
  .use(stacks)
  .use(sync)
  .use(systemConfig)
  .use(systemMetadata)
  .use(tags)
  .use(timeline)
  .use(trash)
  .use(users)
  .use(view)
  .use(workflows)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
