import { Elysia } from 'elysia'
import { asyncSearch } from './modules/asyncSearch'
import { bulk } from './modules/bulk'
import { reindex } from './modules/reindex'
import { cat } from './modules/cat'
import { ccr } from './modules/ccr'
import { search } from './modules/search'
import { pit } from './modules/pit'
import { cluster } from './modules/cluster'
import { componentTemplate } from './modules/componentTemplate'
import { info } from './modules/info'
import { remote } from './modules/remote'
import { connector } from './modules/connector'
import { count } from './modules/count'
import { create } from './modules/create'
import { dangling } from './modules/dangling'
import { doc } from './modules/doc'
import { deleteByQuery } from './modules/deleteByQuery'
import { scripts } from './modules/scripts'
import { encryption } from './modules/encryption'
import { enrich } from './modules/enrich'
import { eql } from './modules/eql'
import { query } from './modules/query'
import { source } from './modules/source'
import { explain } from './modules/explain'
import { features } from './modules/features'
import { fieldCaps } from './modules/fieldCaps'
import { fleet } from './modules/fleet'
import { scriptContext } from './modules/scriptContext'
import { scriptLanguage } from './modules/scriptLanguage'
import { graph } from './modules/graph'
import { healthReport } from './modules/healthReport'
import { ilm } from './modules/ilm'
import { block } from './modules/block'
import { analyze } from './modules/analyze'
import { migration } from './modules/migration'
import { cache } from './modules/cache'
import { clone } from './modules/clone'
import { close } from './modules/close'
import { root } from './modules/root'
import { dataStream } from './modules/dataStream'
import { createFrom } from './modules/createFrom'
import { alias } from './modules/alias'
import { aliases } from './modules/aliases'
import { indexTemplate } from './modules/indexTemplate'
import { template } from './modules/template'
import { diskUsage } from './modules/diskUsage'
import { downsample } from './modules/downsample'
import { lifecycle } from './modules/lifecycle'
import { fieldUsageStats } from './modules/fieldUsageStats'
import { flush } from './modules/flush'
import { forcemerge } from './modules/forcemerge'
import { mapping } from './modules/mapping'
import { settings } from './modules/settings'
import { open } from './modules/open'
import { recovery } from './modules/recovery'
import { refresh } from './modules/refresh'
import { reloadSearchAnalyzers } from './modules/reloadSearchAnalyzers'
import { resolve } from './modules/resolve'
import { rollover } from './modules/rollover'
import { segments } from './modules/segments'
import { shardStores } from './modules/shardStores'
import { shrink } from './modules/shrink'
import { split } from './modules/split'
import { stats } from './modules/stats'
import { validate } from './modules/validate'
import { inference } from './modules/inference'
import { ingest } from './modules/ingest'
import { knnEval } from './modules/knnEval'
import { license } from './modules/license'
import { logstash } from './modules/logstash'
import { mget } from './modules/mget'
import { ml } from './modules/ml'
import { msearch } from './modules/msearch'
import { mtermvectors } from './modules/mtermvectors'
import { nodes } from './modules/nodes'
import { prometheus } from './modules/prometheus'
import { queryRules } from './modules/queryRules'
import { rankEval } from './modules/rankEval'
import { render } from './modules/render'
import { rollup } from './modules/rollup'
import { rollupSearch } from './modules/rollupSearch'
import { application } from './modules/application'
import { mvt } from './modules/mvt'
import { searchShards } from './modules/searchShards'
import { searchableSnapshots } from './modules/searchableSnapshots'
import { snapshot } from './modules/snapshot'
import { security } from './modules/security'
import { slm } from './modules/slm'
import { sql } from './modules/sql'
import { ssl } from './modules/ssl'
import { streams } from './modules/streams'
import { synonyms } from './modules/synonyms'
import { tasks } from './modules/tasks'
import { termsEnum } from './modules/termsEnum'
import { termvectors } from './modules/termvectors'
import { textStructure } from './modules/textStructure'
import { transform } from './modules/transform'
import { update } from './modules/update'
import { updateByQuery } from './modules/updateByQuery'
import { watcher } from './modules/watcher'
import { xpack } from './modules/xpack'

export const app = new Elysia()
  .use(asyncSearch)
  .use(bulk)
  .use(reindex)
  .use(cat)
  .use(ccr)
  .use(search)
  .use(pit)
  .use(cluster)
  .use(componentTemplate)
  .use(info)
  .use(remote)
  .use(connector)
  .use(count)
  .use(create)
  .use(dangling)
  .use(doc)
  .use(deleteByQuery)
  .use(scripts)
  .use(encryption)
  .use(enrich)
  .use(eql)
  .use(query)
  .use(source)
  .use(explain)
  .use(features)
  .use(fieldCaps)
  .use(fleet)
  .use(scriptContext)
  .use(scriptLanguage)
  .use(graph)
  .use(healthReport)
  .use(ilm)
  .use(block)
  .use(analyze)
  .use(migration)
  .use(cache)
  .use(clone)
  .use(close)
  .use(root)
  .use(dataStream)
  .use(createFrom)
  .use(alias)
  .use(aliases)
  .use(indexTemplate)
  .use(template)
  .use(diskUsage)
  .use(downsample)
  .use(lifecycle)
  .use(fieldUsageStats)
  .use(flush)
  .use(forcemerge)
  .use(mapping)
  .use(settings)
  .use(open)
  .use(recovery)
  .use(refresh)
  .use(reloadSearchAnalyzers)
  .use(resolve)
  .use(rollover)
  .use(segments)
  .use(shardStores)
  .use(shrink)
  .use(split)
  .use(stats)
  .use(validate)
  .use(inference)
  .use(ingest)
  .use(knnEval)
  .use(license)
  .use(logstash)
  .use(mget)
  .use(ml)
  .use(msearch)
  .use(mtermvectors)
  .use(nodes)
  .use(prometheus)
  .use(queryRules)
  .use(rankEval)
  .use(render)
  .use(rollup)
  .use(rollupSearch)
  .use(application)
  .use(mvt)
  .use(searchShards)
  .use(searchableSnapshots)
  .use(snapshot)
  .use(security)
  .use(slm)
  .use(sql)
  .use(ssl)
  .use(streams)
  .use(synonyms)
  .use(tasks)
  .use(termsEnum)
  .use(termvectors)
  .use(textStructure)
  .use(transform)
  .use(update)
  .use(updateByQuery)
  .use(watcher)
  .use(xpack)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
