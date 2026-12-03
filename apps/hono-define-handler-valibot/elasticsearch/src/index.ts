import { Hono } from 'hono'
import {
  indexHandler,
  rootHandler,
  aliasHandler,
  aliasesHandler,
  analyzeHandler,
  applicationHandler,
  asyncSearchHandler,
  bulkHandler,
  cacheHandler,
  catHandler,
  ccrHandler,
  clusterHandler,
  componentTemplateHandler,
  connectorHandler,
  countHandler,
  createFromHandler,
  danglingHandler,
  dataStreamHandler,
  deleteByQueryHandler,
  encryptionHandler,
  enrichHandler,
  eqlHandler,
  featuresHandler,
  fieldCapsHandler,
  fleetHandler,
  flushHandler,
  forcemergeHandler,
  healthReportHandler,
  ilmHandler,
  indexTemplateHandler,
  inferenceHandler,
  infoHandler,
  ingestHandler,
  licenseHandler,
  lifecycleHandler,
  logstashHandler,
  mappingHandler,
  mgetHandler,
  migrationHandler,
  mlHandler,
  msearchHandler,
  mtermvectorsHandler,
  nodesHandler,
  pitHandler,
  prometheusHandler,
  queryHandler,
  queryRulesHandler,
  rankEvalHandler,
  recoveryHandler,
  refreshHandler,
  reindexHandler,
  remoteHandler,
  renderHandler,
  resolveHandler,
  rollupHandler,
  scriptContextHandler,
  scriptLanguageHandler,
  scriptsHandler,
  searchHandler,
  searchShardsHandler,
  searchableSnapshotsHandler,
  securityHandler,
  segmentsHandler,
  settingsHandler,
  shardStoresHandler,
  slmHandler,
  snapshotHandler,
  sqlHandler,
  sslHandler,
  statsHandler,
  streamsHandler,
  synonymsHandler,
  tasksHandler,
  templateHandler,
  textStructureHandler,
  transformHandler,
  updateByQueryHandler,
  validateHandler,
  watcherHandler,
  xpackHandler,
  aliasHandler2,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', aliasHandler)
  .route('/', aliasesHandler)
  .route('/', analyzeHandler)
  .route('/', applicationHandler)
  .route('/', asyncSearchHandler)
  .route('/', bulkHandler)
  .route('/', cacheHandler)
  .route('/', catHandler)
  .route('/', ccrHandler)
  .route('/', clusterHandler)
  .route('/', componentTemplateHandler)
  .route('/', connectorHandler)
  .route('/', countHandler)
  .route('/', createFromHandler)
  .route('/', danglingHandler)
  .route('/', dataStreamHandler)
  .route('/', deleteByQueryHandler)
  .route('/', encryptionHandler)
  .route('/', enrichHandler)
  .route('/', eqlHandler)
  .route('/', featuresHandler)
  .route('/', fieldCapsHandler)
  .route('/', fleetHandler)
  .route('/', flushHandler)
  .route('/', forcemergeHandler)
  .route('/', healthReportHandler)
  .route('/', ilmHandler)
  .route('/', indexTemplateHandler)
  .route('/', inferenceHandler)
  .route('/', infoHandler)
  .route('/', ingestHandler)
  .route('/', licenseHandler)
  .route('/', lifecycleHandler)
  .route('/', logstashHandler)
  .route('/', mappingHandler)
  .route('/', mgetHandler)
  .route('/', migrationHandler)
  .route('/', mlHandler)
  .route('/', msearchHandler)
  .route('/', mtermvectorsHandler)
  .route('/', nodesHandler)
  .route('/', pitHandler)
  .route('/', prometheusHandler)
  .route('/', queryHandler)
  .route('/', queryRulesHandler)
  .route('/', rankEvalHandler)
  .route('/', recoveryHandler)
  .route('/', refreshHandler)
  .route('/', reindexHandler)
  .route('/', remoteHandler)
  .route('/', renderHandler)
  .route('/', resolveHandler)
  .route('/', rollupHandler)
  .route('/', scriptContextHandler)
  .route('/', scriptLanguageHandler)
  .route('/', scriptsHandler)
  .route('/', searchHandler)
  .route('/', searchShardsHandler)
  .route('/', searchableSnapshotsHandler)
  .route('/', securityHandler)
  .route('/', segmentsHandler)
  .route('/', settingsHandler)
  .route('/', shardStoresHandler)
  .route('/', slmHandler)
  .route('/', snapshotHandler)
  .route('/', sqlHandler)
  .route('/', sslHandler)
  .route('/', statsHandler)
  .route('/', streamsHandler)
  .route('/', synonymsHandler)
  .route('/', tasksHandler)
  .route('/', templateHandler)
  .route('/', textStructureHandler)
  .route('/', transformHandler)
  .route('/', updateByQueryHandler)
  .route('/', validateHandler)
  .route('/', watcherHandler)
  .route('/', xpackHandler)
  .route('/', indexHandler)
  .route('/', aliasHandler2)

export default app
