import { Elysia } from 'elysia'
import { root } from './modules/root'
import { alias } from './modules/alias'
import { aliases } from './modules/aliases'
import { analyze } from './modules/analyze'
import { bulk } from './modules/bulk'
import { cache } from './modules/cache'
import { cat } from './modules/cat'
import { cluster } from './modules/cluster'
import { componentTemplate } from './modules/componentTemplate'
import { count } from './modules/count'
import { dangling } from './modules/dangling'
import { dataStream } from './modules/dataStream'
import { deleteByQuery } from './modules/deleteByQuery'
import { fieldCaps } from './modules/fieldCaps'
import { flush } from './modules/flush'
import { forcemerge } from './modules/forcemerge'
import { indexTemplate } from './modules/indexTemplate'
import { ingest } from './modules/ingest'
import { insights } from './modules/insights'
import { list } from './modules/list'
import { ltr } from './modules/ltr'
import { mapping } from './modules/mapping'
import { mget } from './modules/mget'
import { msearch } from './modules/msearch'
import { mtermvectors } from './modules/mtermvectors'
import { nodes } from './modules/nodes'
import { opendistro } from './modules/opendistro'
import { plugins } from './modules/plugins'
import { rankEval } from './modules/rankEval'
import { recovery } from './modules/recovery'
import { refresh } from './modules/refresh'
import { reindex } from './modules/reindex'
import { remote } from './modules/remote'
import { remotestore } from './modules/remotestore'
import { render } from './modules/render'
import { resolve } from './modules/resolve'
import { scriptContext } from './modules/scriptContext'
import { scriptLanguage } from './modules/scriptLanguage'
import { scripts } from './modules/scripts'
import { search } from './modules/search'
import { searchShards } from './modules/searchShards'
import { segments } from './modules/segments'
import { settings } from './modules/settings'
import { shardStores } from './modules/shardStores'
import { snapshot } from './modules/snapshot'
import { stats } from './modules/stats'
import { tasks } from './modules/tasks'
import { template } from './modules/template'
import { updateByQuery } from './modules/updateByQuery'
import { upgrade } from './modules/upgrade'
import { validate } from './modules/validate'
import { wlm } from './modules/wlm'
import { rollover } from './modules/rollover'
import { block } from './modules/block'
import { clone } from './modules/clone'
import { close } from './modules/close'
import { create } from './modules/create'
import { doc } from './modules/doc'
import { explain } from './modules/explain'
import { open } from './modules/open'
import { shrink } from './modules/shrink'
import { source } from './modules/source'
import { split } from './modules/split'
import { termvectors } from './modules/termvectors'
import { update } from './modules/update'
import { ingestion } from './modules/ingestion'

export const app = new Elysia()
  .use(root)
  .use(alias)
  .use(aliases)
  .use(analyze)
  .use(bulk)
  .use(cache)
  .use(cat)
  .use(cluster)
  .use(componentTemplate)
  .use(count)
  .use(dangling)
  .use(dataStream)
  .use(deleteByQuery)
  .use(fieldCaps)
  .use(flush)
  .use(forcemerge)
  .use(indexTemplate)
  .use(ingest)
  .use(insights)
  .use(list)
  .use(ltr)
  .use(mapping)
  .use(mget)
  .use(msearch)
  .use(mtermvectors)
  .use(nodes)
  .use(opendistro)
  .use(plugins)
  .use(rankEval)
  .use(recovery)
  .use(refresh)
  .use(reindex)
  .use(remote)
  .use(remotestore)
  .use(render)
  .use(resolve)
  .use(scriptContext)
  .use(scriptLanguage)
  .use(scripts)
  .use(search)
  .use(searchShards)
  .use(segments)
  .use(settings)
  .use(shardStores)
  .use(snapshot)
  .use(stats)
  .use(tasks)
  .use(template)
  .use(updateByQuery)
  .use(upgrade)
  .use(validate)
  .use(wlm)
  .use(rollover)
  .use(block)
  .use(clone)
  .use(close)
  .use(create)
  .use(doc)
  .use(explain)
  .use(open)
  .use(shrink)
  .use(source)
  .use(split)
  .use(termvectors)
  .use(update)
  .use(ingestion)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
