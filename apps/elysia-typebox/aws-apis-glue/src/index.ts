import { Elysia } from 'elysia'
import { xAmzTargetAwsglueBatchcreatepartition } from './modules/xAmzTargetAwsglueBatchcreatepartition'
import { xAmzTargetAwsglueBatchdeleteconnection } from './modules/xAmzTargetAwsglueBatchdeleteconnection'
import { xAmzTargetAwsglueBatchdeletepartition } from './modules/xAmzTargetAwsglueBatchdeletepartition'
import { xAmzTargetAwsglueBatchdeletetable } from './modules/xAmzTargetAwsglueBatchdeletetable'
import { xAmzTargetAwsglueBatchdeletetableversion } from './modules/xAmzTargetAwsglueBatchdeletetableversion'
import { xAmzTargetAwsglueBatchgetblueprints } from './modules/xAmzTargetAwsglueBatchgetblueprints'
import { xAmzTargetAwsglueBatchgetcrawlers } from './modules/xAmzTargetAwsglueBatchgetcrawlers'
import { xAmzTargetAwsglueBatchgetcustomentitytypes } from './modules/xAmzTargetAwsglueBatchgetcustomentitytypes'
import { xAmzTargetAwsglueBatchgetdataqualityresult } from './modules/xAmzTargetAwsglueBatchgetdataqualityresult'
import { xAmzTargetAwsglueBatchgetdevendpoints } from './modules/xAmzTargetAwsglueBatchgetdevendpoints'
import { xAmzTargetAwsglueBatchgetjobs } from './modules/xAmzTargetAwsglueBatchgetjobs'
import { xAmzTargetAwsglueBatchgetpartition } from './modules/xAmzTargetAwsglueBatchgetpartition'
import { xAmzTargetAwsglueBatchgettriggers } from './modules/xAmzTargetAwsglueBatchgettriggers'
import { xAmzTargetAwsglueBatchgetworkflows } from './modules/xAmzTargetAwsglueBatchgetworkflows'
import { xAmzTargetAwsglueBatchstopjobrun } from './modules/xAmzTargetAwsglueBatchstopjobrun'
import { xAmzTargetAwsglueBatchupdatepartition } from './modules/xAmzTargetAwsglueBatchupdatepartition'
import { xAmzTargetAwsglueCanceldataqualityrulerecommendationrun } from './modules/xAmzTargetAwsglueCanceldataqualityrulerecommendationrun'
import { xAmzTargetAwsglueCanceldataqualityrulesetevaluationrun } from './modules/xAmzTargetAwsglueCanceldataqualityrulesetevaluationrun'
import { xAmzTargetAwsglueCancelmltaskrun } from './modules/xAmzTargetAwsglueCancelmltaskrun'
import { xAmzTargetAwsglueCancelstatement } from './modules/xAmzTargetAwsglueCancelstatement'
import { xAmzTargetAwsglueCheckschemaversionvalidity } from './modules/xAmzTargetAwsglueCheckschemaversionvalidity'
import { xAmzTargetAwsglueCreateblueprint } from './modules/xAmzTargetAwsglueCreateblueprint'
import { xAmzTargetAwsglueCreateclassifier } from './modules/xAmzTargetAwsglueCreateclassifier'
import { xAmzTargetAwsglueCreateconnection } from './modules/xAmzTargetAwsglueCreateconnection'
import { xAmzTargetAwsglueCreatecrawler } from './modules/xAmzTargetAwsglueCreatecrawler'
import { xAmzTargetAwsglueCreatecustomentitytype } from './modules/xAmzTargetAwsglueCreatecustomentitytype'
import { xAmzTargetAwsglueCreatedataqualityruleset } from './modules/xAmzTargetAwsglueCreatedataqualityruleset'
import { xAmzTargetAwsglueCreatedatabase } from './modules/xAmzTargetAwsglueCreatedatabase'
import { xAmzTargetAwsglueCreatedevendpoint } from './modules/xAmzTargetAwsglueCreatedevendpoint'
import { xAmzTargetAwsglueCreatejob } from './modules/xAmzTargetAwsglueCreatejob'
import { xAmzTargetAwsglueCreatemltransform } from './modules/xAmzTargetAwsglueCreatemltransform'
import { xAmzTargetAwsglueCreatepartition } from './modules/xAmzTargetAwsglueCreatepartition'
import { xAmzTargetAwsglueCreatepartitionindex } from './modules/xAmzTargetAwsglueCreatepartitionindex'
import { xAmzTargetAwsglueCreateregistry } from './modules/xAmzTargetAwsglueCreateregistry'
import { xAmzTargetAwsglueCreateschema } from './modules/xAmzTargetAwsglueCreateschema'
import { xAmzTargetAwsglueCreatescript } from './modules/xAmzTargetAwsglueCreatescript'
import { xAmzTargetAwsglueCreatesecurityconfiguration } from './modules/xAmzTargetAwsglueCreatesecurityconfiguration'
import { xAmzTargetAwsglueCreatesession } from './modules/xAmzTargetAwsglueCreatesession'
import { xAmzTargetAwsglueCreatetable } from './modules/xAmzTargetAwsglueCreatetable'
import { xAmzTargetAwsglueCreatetrigger } from './modules/xAmzTargetAwsglueCreatetrigger'
import { xAmzTargetAwsglueCreateuserdefinedfunction } from './modules/xAmzTargetAwsglueCreateuserdefinedfunction'
import { xAmzTargetAwsglueCreateworkflow } from './modules/xAmzTargetAwsglueCreateworkflow'
import { xAmzTargetAwsglueDeleteblueprint } from './modules/xAmzTargetAwsglueDeleteblueprint'
import { xAmzTargetAwsglueDeleteclassifier } from './modules/xAmzTargetAwsglueDeleteclassifier'
import { xAmzTargetAwsglueDeletecolumnstatisticsforpartition } from './modules/xAmzTargetAwsglueDeletecolumnstatisticsforpartition'
import { xAmzTargetAwsglueDeletecolumnstatisticsfortable } from './modules/xAmzTargetAwsglueDeletecolumnstatisticsfortable'
import { xAmzTargetAwsglueDeleteconnection } from './modules/xAmzTargetAwsglueDeleteconnection'
import { xAmzTargetAwsglueDeletecrawler } from './modules/xAmzTargetAwsglueDeletecrawler'
import { xAmzTargetAwsglueDeletecustomentitytype } from './modules/xAmzTargetAwsglueDeletecustomentitytype'
import { xAmzTargetAwsglueDeletedataqualityruleset } from './modules/xAmzTargetAwsglueDeletedataqualityruleset'
import { xAmzTargetAwsglueDeletedatabase } from './modules/xAmzTargetAwsglueDeletedatabase'
import { xAmzTargetAwsglueDeletedevendpoint } from './modules/xAmzTargetAwsglueDeletedevendpoint'
import { xAmzTargetAwsglueDeletejob } from './modules/xAmzTargetAwsglueDeletejob'
import { xAmzTargetAwsglueDeletemltransform } from './modules/xAmzTargetAwsglueDeletemltransform'
import { xAmzTargetAwsglueDeletepartition } from './modules/xAmzTargetAwsglueDeletepartition'
import { xAmzTargetAwsglueDeletepartitionindex } from './modules/xAmzTargetAwsglueDeletepartitionindex'
import { xAmzTargetAwsglueDeleteregistry } from './modules/xAmzTargetAwsglueDeleteregistry'
import { xAmzTargetAwsglueDeleteresourcepolicy } from './modules/xAmzTargetAwsglueDeleteresourcepolicy'
import { xAmzTargetAwsglueDeleteschema } from './modules/xAmzTargetAwsglueDeleteschema'
import { xAmzTargetAwsglueDeleteschemaversions } from './modules/xAmzTargetAwsglueDeleteschemaversions'
import { xAmzTargetAwsglueDeletesecurityconfiguration } from './modules/xAmzTargetAwsglueDeletesecurityconfiguration'
import { xAmzTargetAwsglueDeletesession } from './modules/xAmzTargetAwsglueDeletesession'
import { xAmzTargetAwsglueDeletetable } from './modules/xAmzTargetAwsglueDeletetable'
import { xAmzTargetAwsglueDeletetableversion } from './modules/xAmzTargetAwsglueDeletetableversion'
import { xAmzTargetAwsglueDeletetrigger } from './modules/xAmzTargetAwsglueDeletetrigger'
import { xAmzTargetAwsglueDeleteuserdefinedfunction } from './modules/xAmzTargetAwsglueDeleteuserdefinedfunction'
import { xAmzTargetAwsglueDeleteworkflow } from './modules/xAmzTargetAwsglueDeleteworkflow'
import { xAmzTargetAwsglueGetblueprint } from './modules/xAmzTargetAwsglueGetblueprint'
import { xAmzTargetAwsglueGetblueprintrun } from './modules/xAmzTargetAwsglueGetblueprintrun'
import { xAmzTargetAwsglueGetblueprintruns } from './modules/xAmzTargetAwsglueGetblueprintruns'
import { xAmzTargetAwsglueGetcatalogimportstatus } from './modules/xAmzTargetAwsglueGetcatalogimportstatus'
import { xAmzTargetAwsglueGetclassifier } from './modules/xAmzTargetAwsglueGetclassifier'
import { xAmzTargetAwsglueGetclassifiers } from './modules/xAmzTargetAwsglueGetclassifiers'
import { xAmzTargetAwsglueGetcolumnstatisticsforpartition } from './modules/xAmzTargetAwsglueGetcolumnstatisticsforpartition'
import { xAmzTargetAwsglueGetcolumnstatisticsfortable } from './modules/xAmzTargetAwsglueGetcolumnstatisticsfortable'
import { xAmzTargetAwsglueGetconnection } from './modules/xAmzTargetAwsglueGetconnection'
import { xAmzTargetAwsglueGetconnections } from './modules/xAmzTargetAwsglueGetconnections'
import { xAmzTargetAwsglueGetcrawler } from './modules/xAmzTargetAwsglueGetcrawler'
import { xAmzTargetAwsglueGetcrawlermetrics } from './modules/xAmzTargetAwsglueGetcrawlermetrics'
import { xAmzTargetAwsglueGetcrawlers } from './modules/xAmzTargetAwsglueGetcrawlers'
import { xAmzTargetAwsglueGetcustomentitytype } from './modules/xAmzTargetAwsglueGetcustomentitytype'
import { xAmzTargetAwsglueGetdatacatalogencryptionsettings } from './modules/xAmzTargetAwsglueGetdatacatalogencryptionsettings'
import { xAmzTargetAwsglueGetdataqualityresult } from './modules/xAmzTargetAwsglueGetdataqualityresult'
import { xAmzTargetAwsglueGetdataqualityrulerecommendationrun } from './modules/xAmzTargetAwsglueGetdataqualityrulerecommendationrun'
import { xAmzTargetAwsglueGetdataqualityruleset } from './modules/xAmzTargetAwsglueGetdataqualityruleset'
import { xAmzTargetAwsglueGetdataqualityrulesetevaluationrun } from './modules/xAmzTargetAwsglueGetdataqualityrulesetevaluationrun'
import { xAmzTargetAwsglueGetdatabase } from './modules/xAmzTargetAwsglueGetdatabase'
import { xAmzTargetAwsglueGetdatabases } from './modules/xAmzTargetAwsglueGetdatabases'
import { xAmzTargetAwsglueGetdataflowgraph } from './modules/xAmzTargetAwsglueGetdataflowgraph'
import { xAmzTargetAwsglueGetdevendpoint } from './modules/xAmzTargetAwsglueGetdevendpoint'
import { xAmzTargetAwsglueGetdevendpoints } from './modules/xAmzTargetAwsglueGetdevendpoints'
import { xAmzTargetAwsglueGetjob } from './modules/xAmzTargetAwsglueGetjob'
import { xAmzTargetAwsglueGetjobbookmark } from './modules/xAmzTargetAwsglueGetjobbookmark'
import { xAmzTargetAwsglueGetjobrun } from './modules/xAmzTargetAwsglueGetjobrun'
import { xAmzTargetAwsglueGetjobruns } from './modules/xAmzTargetAwsglueGetjobruns'
import { xAmzTargetAwsglueGetjobs } from './modules/xAmzTargetAwsglueGetjobs'
import { xAmzTargetAwsglueGetmltaskrun } from './modules/xAmzTargetAwsglueGetmltaskrun'
import { xAmzTargetAwsglueGetmltaskruns } from './modules/xAmzTargetAwsglueGetmltaskruns'
import { xAmzTargetAwsglueGetmltransform } from './modules/xAmzTargetAwsglueGetmltransform'
import { xAmzTargetAwsglueGetmltransforms } from './modules/xAmzTargetAwsglueGetmltransforms'
import { xAmzTargetAwsglueGetmapping } from './modules/xAmzTargetAwsglueGetmapping'
import { xAmzTargetAwsglueGetpartition } from './modules/xAmzTargetAwsglueGetpartition'
import { xAmzTargetAwsglueGetpartitionindexes } from './modules/xAmzTargetAwsglueGetpartitionindexes'
import { xAmzTargetAwsglueGetpartitions } from './modules/xAmzTargetAwsglueGetpartitions'
import { xAmzTargetAwsglueGetplan } from './modules/xAmzTargetAwsglueGetplan'
import { xAmzTargetAwsglueGetregistry } from './modules/xAmzTargetAwsglueGetregistry'
import { xAmzTargetAwsglueGetresourcepolicies } from './modules/xAmzTargetAwsglueGetresourcepolicies'
import { xAmzTargetAwsglueGetresourcepolicy } from './modules/xAmzTargetAwsglueGetresourcepolicy'
import { xAmzTargetAwsglueGetschema } from './modules/xAmzTargetAwsglueGetschema'
import { xAmzTargetAwsglueGetschemabydefinition } from './modules/xAmzTargetAwsglueGetschemabydefinition'
import { xAmzTargetAwsglueGetschemaversion } from './modules/xAmzTargetAwsglueGetschemaversion'
import { xAmzTargetAwsglueGetschemaversionsdiff } from './modules/xAmzTargetAwsglueGetschemaversionsdiff'
import { xAmzTargetAwsglueGetsecurityconfiguration } from './modules/xAmzTargetAwsglueGetsecurityconfiguration'
import { xAmzTargetAwsglueGetsecurityconfigurations } from './modules/xAmzTargetAwsglueGetsecurityconfigurations'
import { xAmzTargetAwsglueGetsession } from './modules/xAmzTargetAwsglueGetsession'
import { xAmzTargetAwsglueGetstatement } from './modules/xAmzTargetAwsglueGetstatement'
import { xAmzTargetAwsglueGettable } from './modules/xAmzTargetAwsglueGettable'
import { xAmzTargetAwsglueGettableversion } from './modules/xAmzTargetAwsglueGettableversion'
import { xAmzTargetAwsglueGettableversions } from './modules/xAmzTargetAwsglueGettableversions'
import { xAmzTargetAwsglueGettables } from './modules/xAmzTargetAwsglueGettables'
import { xAmzTargetAwsglueGettags } from './modules/xAmzTargetAwsglueGettags'
import { xAmzTargetAwsglueGettrigger } from './modules/xAmzTargetAwsglueGettrigger'
import { xAmzTargetAwsglueGettriggers } from './modules/xAmzTargetAwsglueGettriggers'
import { xAmzTargetAwsglueGetunfilteredpartitionmetadata } from './modules/xAmzTargetAwsglueGetunfilteredpartitionmetadata'
import { xAmzTargetAwsglueGetunfilteredpartitionsmetadata } from './modules/xAmzTargetAwsglueGetunfilteredpartitionsmetadata'
import { xAmzTargetAwsglueGetunfilteredtablemetadata } from './modules/xAmzTargetAwsglueGetunfilteredtablemetadata'
import { xAmzTargetAwsglueGetuserdefinedfunction } from './modules/xAmzTargetAwsglueGetuserdefinedfunction'
import { xAmzTargetAwsglueGetuserdefinedfunctions } from './modules/xAmzTargetAwsglueGetuserdefinedfunctions'
import { xAmzTargetAwsglueGetworkflow } from './modules/xAmzTargetAwsglueGetworkflow'
import { xAmzTargetAwsglueGetworkflowrun } from './modules/xAmzTargetAwsglueGetworkflowrun'
import { xAmzTargetAwsglueGetworkflowrunproperties } from './modules/xAmzTargetAwsglueGetworkflowrunproperties'
import { xAmzTargetAwsglueGetworkflowruns } from './modules/xAmzTargetAwsglueGetworkflowruns'
import { xAmzTargetAwsglueImportcatalogtoglue } from './modules/xAmzTargetAwsglueImportcatalogtoglue'
import { xAmzTargetAwsglueListblueprints } from './modules/xAmzTargetAwsglueListblueprints'
import { xAmzTargetAwsglueListcrawlers } from './modules/xAmzTargetAwsglueListcrawlers'
import { xAmzTargetAwsglueListcrawls } from './modules/xAmzTargetAwsglueListcrawls'
import { xAmzTargetAwsglueListcustomentitytypes } from './modules/xAmzTargetAwsglueListcustomentitytypes'
import { xAmzTargetAwsglueListdataqualityresults } from './modules/xAmzTargetAwsglueListdataqualityresults'
import { xAmzTargetAwsglueListdataqualityrulerecommendationruns } from './modules/xAmzTargetAwsglueListdataqualityrulerecommendationruns'
import { xAmzTargetAwsglueListdataqualityrulesetevaluationruns } from './modules/xAmzTargetAwsglueListdataqualityrulesetevaluationruns'
import { xAmzTargetAwsglueListdataqualityrulesets } from './modules/xAmzTargetAwsglueListdataqualityrulesets'
import { xAmzTargetAwsglueListdevendpoints } from './modules/xAmzTargetAwsglueListdevendpoints'
import { xAmzTargetAwsglueListjobs } from './modules/xAmzTargetAwsglueListjobs'
import { xAmzTargetAwsglueListmltransforms } from './modules/xAmzTargetAwsglueListmltransforms'
import { xAmzTargetAwsglueListregistries } from './modules/xAmzTargetAwsglueListregistries'
import { xAmzTargetAwsglueListschemaversions } from './modules/xAmzTargetAwsglueListschemaversions'
import { xAmzTargetAwsglueListschemas } from './modules/xAmzTargetAwsglueListschemas'
import { xAmzTargetAwsglueListsessions } from './modules/xAmzTargetAwsglueListsessions'
import { xAmzTargetAwsglueListstatements } from './modules/xAmzTargetAwsglueListstatements'
import { xAmzTargetAwsglueListtriggers } from './modules/xAmzTargetAwsglueListtriggers'
import { xAmzTargetAwsglueListworkflows } from './modules/xAmzTargetAwsglueListworkflows'
import { xAmzTargetAwsgluePutdatacatalogencryptionsettings } from './modules/xAmzTargetAwsgluePutdatacatalogencryptionsettings'
import { xAmzTargetAwsgluePutresourcepolicy } from './modules/xAmzTargetAwsgluePutresourcepolicy'
import { xAmzTargetAwsgluePutschemaversionmetadata } from './modules/xAmzTargetAwsgluePutschemaversionmetadata'
import { xAmzTargetAwsgluePutworkflowrunproperties } from './modules/xAmzTargetAwsgluePutworkflowrunproperties'
import { xAmzTargetAwsglueQueryschemaversionmetadata } from './modules/xAmzTargetAwsglueQueryschemaversionmetadata'
import { xAmzTargetAwsglueRegisterschemaversion } from './modules/xAmzTargetAwsglueRegisterschemaversion'
import { xAmzTargetAwsglueRemoveschemaversionmetadata } from './modules/xAmzTargetAwsglueRemoveschemaversionmetadata'
import { xAmzTargetAwsglueResetjobbookmark } from './modules/xAmzTargetAwsglueResetjobbookmark'
import { xAmzTargetAwsglueResumeworkflowrun } from './modules/xAmzTargetAwsglueResumeworkflowrun'
import { xAmzTargetAwsglueRunstatement } from './modules/xAmzTargetAwsglueRunstatement'
import { xAmzTargetAwsglueSearchtables } from './modules/xAmzTargetAwsglueSearchtables'
import { xAmzTargetAwsglueStartblueprintrun } from './modules/xAmzTargetAwsglueStartblueprintrun'
import { xAmzTargetAwsglueStartcrawler } from './modules/xAmzTargetAwsglueStartcrawler'
import { xAmzTargetAwsglueStartcrawlerschedule } from './modules/xAmzTargetAwsglueStartcrawlerschedule'
import { xAmzTargetAwsglueStartdataqualityrulerecommendationrun } from './modules/xAmzTargetAwsglueStartdataqualityrulerecommendationrun'
import { xAmzTargetAwsglueStartdataqualityrulesetevaluationrun } from './modules/xAmzTargetAwsglueStartdataqualityrulesetevaluationrun'
import { xAmzTargetAwsglueStartexportlabelstaskrun } from './modules/xAmzTargetAwsglueStartexportlabelstaskrun'
import { xAmzTargetAwsglueStartimportlabelstaskrun } from './modules/xAmzTargetAwsglueStartimportlabelstaskrun'
import { xAmzTargetAwsglueStartjobrun } from './modules/xAmzTargetAwsglueStartjobrun'
import { xAmzTargetAwsglueStartmlevaluationtaskrun } from './modules/xAmzTargetAwsglueStartmlevaluationtaskrun'
import { xAmzTargetAwsglueStartmllabelingsetgenerationtaskrun } from './modules/xAmzTargetAwsglueStartmllabelingsetgenerationtaskrun'
import { xAmzTargetAwsglueStarttrigger } from './modules/xAmzTargetAwsglueStarttrigger'
import { xAmzTargetAwsglueStartworkflowrun } from './modules/xAmzTargetAwsglueStartworkflowrun'
import { xAmzTargetAwsglueStopcrawler } from './modules/xAmzTargetAwsglueStopcrawler'
import { xAmzTargetAwsglueStopcrawlerschedule } from './modules/xAmzTargetAwsglueStopcrawlerschedule'
import { xAmzTargetAwsglueStopsession } from './modules/xAmzTargetAwsglueStopsession'
import { xAmzTargetAwsglueStoptrigger } from './modules/xAmzTargetAwsglueStoptrigger'
import { xAmzTargetAwsglueStopworkflowrun } from './modules/xAmzTargetAwsglueStopworkflowrun'
import { xAmzTargetAwsglueTagresource } from './modules/xAmzTargetAwsglueTagresource'
import { xAmzTargetAwsglueUntagresource } from './modules/xAmzTargetAwsglueUntagresource'
import { xAmzTargetAwsglueUpdateblueprint } from './modules/xAmzTargetAwsglueUpdateblueprint'
import { xAmzTargetAwsglueUpdateclassifier } from './modules/xAmzTargetAwsglueUpdateclassifier'
import { xAmzTargetAwsglueUpdatecolumnstatisticsforpartition } from './modules/xAmzTargetAwsglueUpdatecolumnstatisticsforpartition'
import { xAmzTargetAwsglueUpdatecolumnstatisticsfortable } from './modules/xAmzTargetAwsglueUpdatecolumnstatisticsfortable'
import { xAmzTargetAwsglueUpdateconnection } from './modules/xAmzTargetAwsglueUpdateconnection'
import { xAmzTargetAwsglueUpdatecrawler } from './modules/xAmzTargetAwsglueUpdatecrawler'
import { xAmzTargetAwsglueUpdatecrawlerschedule } from './modules/xAmzTargetAwsglueUpdatecrawlerschedule'
import { xAmzTargetAwsglueUpdatedataqualityruleset } from './modules/xAmzTargetAwsglueUpdatedataqualityruleset'
import { xAmzTargetAwsglueUpdatedatabase } from './modules/xAmzTargetAwsglueUpdatedatabase'
import { xAmzTargetAwsglueUpdatedevendpoint } from './modules/xAmzTargetAwsglueUpdatedevendpoint'
import { xAmzTargetAwsglueUpdatejob } from './modules/xAmzTargetAwsglueUpdatejob'
import { xAmzTargetAwsglueUpdatejobfromsourcecontrol } from './modules/xAmzTargetAwsglueUpdatejobfromsourcecontrol'
import { xAmzTargetAwsglueUpdatemltransform } from './modules/xAmzTargetAwsglueUpdatemltransform'
import { xAmzTargetAwsglueUpdatepartition } from './modules/xAmzTargetAwsglueUpdatepartition'
import { xAmzTargetAwsglueUpdateregistry } from './modules/xAmzTargetAwsglueUpdateregistry'
import { xAmzTargetAwsglueUpdateschema } from './modules/xAmzTargetAwsglueUpdateschema'
import { xAmzTargetAwsglueUpdatesourcecontrolfromjob } from './modules/xAmzTargetAwsglueUpdatesourcecontrolfromjob'
import { xAmzTargetAwsglueUpdatetable } from './modules/xAmzTargetAwsglueUpdatetable'
import { xAmzTargetAwsglueUpdatetrigger } from './modules/xAmzTargetAwsglueUpdatetrigger'
import { xAmzTargetAwsglueUpdateuserdefinedfunction } from './modules/xAmzTargetAwsglueUpdateuserdefinedfunction'
import { xAmzTargetAwsglueUpdateworkflow } from './modules/xAmzTargetAwsglueUpdateworkflow'

export const app = new Elysia()
  .use(xAmzTargetAwsglueBatchcreatepartition)
  .use(xAmzTargetAwsglueBatchdeleteconnection)
  .use(xAmzTargetAwsglueBatchdeletepartition)
  .use(xAmzTargetAwsglueBatchdeletetable)
  .use(xAmzTargetAwsglueBatchdeletetableversion)
  .use(xAmzTargetAwsglueBatchgetblueprints)
  .use(xAmzTargetAwsglueBatchgetcrawlers)
  .use(xAmzTargetAwsglueBatchgetcustomentitytypes)
  .use(xAmzTargetAwsglueBatchgetdataqualityresult)
  .use(xAmzTargetAwsglueBatchgetdevendpoints)
  .use(xAmzTargetAwsglueBatchgetjobs)
  .use(xAmzTargetAwsglueBatchgetpartition)
  .use(xAmzTargetAwsglueBatchgettriggers)
  .use(xAmzTargetAwsglueBatchgetworkflows)
  .use(xAmzTargetAwsglueBatchstopjobrun)
  .use(xAmzTargetAwsglueBatchupdatepartition)
  .use(xAmzTargetAwsglueCanceldataqualityrulerecommendationrun)
  .use(xAmzTargetAwsglueCanceldataqualityrulesetevaluationrun)
  .use(xAmzTargetAwsglueCancelmltaskrun)
  .use(xAmzTargetAwsglueCancelstatement)
  .use(xAmzTargetAwsglueCheckschemaversionvalidity)
  .use(xAmzTargetAwsglueCreateblueprint)
  .use(xAmzTargetAwsglueCreateclassifier)
  .use(xAmzTargetAwsglueCreateconnection)
  .use(xAmzTargetAwsglueCreatecrawler)
  .use(xAmzTargetAwsglueCreatecustomentitytype)
  .use(xAmzTargetAwsglueCreatedataqualityruleset)
  .use(xAmzTargetAwsglueCreatedatabase)
  .use(xAmzTargetAwsglueCreatedevendpoint)
  .use(xAmzTargetAwsglueCreatejob)
  .use(xAmzTargetAwsglueCreatemltransform)
  .use(xAmzTargetAwsglueCreatepartition)
  .use(xAmzTargetAwsglueCreatepartitionindex)
  .use(xAmzTargetAwsglueCreateregistry)
  .use(xAmzTargetAwsglueCreateschema)
  .use(xAmzTargetAwsglueCreatescript)
  .use(xAmzTargetAwsglueCreatesecurityconfiguration)
  .use(xAmzTargetAwsglueCreatesession)
  .use(xAmzTargetAwsglueCreatetable)
  .use(xAmzTargetAwsglueCreatetrigger)
  .use(xAmzTargetAwsglueCreateuserdefinedfunction)
  .use(xAmzTargetAwsglueCreateworkflow)
  .use(xAmzTargetAwsglueDeleteblueprint)
  .use(xAmzTargetAwsglueDeleteclassifier)
  .use(xAmzTargetAwsglueDeletecolumnstatisticsforpartition)
  .use(xAmzTargetAwsglueDeletecolumnstatisticsfortable)
  .use(xAmzTargetAwsglueDeleteconnection)
  .use(xAmzTargetAwsglueDeletecrawler)
  .use(xAmzTargetAwsglueDeletecustomentitytype)
  .use(xAmzTargetAwsglueDeletedataqualityruleset)
  .use(xAmzTargetAwsglueDeletedatabase)
  .use(xAmzTargetAwsglueDeletedevendpoint)
  .use(xAmzTargetAwsglueDeletejob)
  .use(xAmzTargetAwsglueDeletemltransform)
  .use(xAmzTargetAwsglueDeletepartition)
  .use(xAmzTargetAwsglueDeletepartitionindex)
  .use(xAmzTargetAwsglueDeleteregistry)
  .use(xAmzTargetAwsglueDeleteresourcepolicy)
  .use(xAmzTargetAwsglueDeleteschema)
  .use(xAmzTargetAwsglueDeleteschemaversions)
  .use(xAmzTargetAwsglueDeletesecurityconfiguration)
  .use(xAmzTargetAwsglueDeletesession)
  .use(xAmzTargetAwsglueDeletetable)
  .use(xAmzTargetAwsglueDeletetableversion)
  .use(xAmzTargetAwsglueDeletetrigger)
  .use(xAmzTargetAwsglueDeleteuserdefinedfunction)
  .use(xAmzTargetAwsglueDeleteworkflow)
  .use(xAmzTargetAwsglueGetblueprint)
  .use(xAmzTargetAwsglueGetblueprintrun)
  .use(xAmzTargetAwsglueGetblueprintruns)
  .use(xAmzTargetAwsglueGetcatalogimportstatus)
  .use(xAmzTargetAwsglueGetclassifier)
  .use(xAmzTargetAwsglueGetclassifiers)
  .use(xAmzTargetAwsglueGetcolumnstatisticsforpartition)
  .use(xAmzTargetAwsglueGetcolumnstatisticsfortable)
  .use(xAmzTargetAwsglueGetconnection)
  .use(xAmzTargetAwsglueGetconnections)
  .use(xAmzTargetAwsglueGetcrawler)
  .use(xAmzTargetAwsglueGetcrawlermetrics)
  .use(xAmzTargetAwsglueGetcrawlers)
  .use(xAmzTargetAwsglueGetcustomentitytype)
  .use(xAmzTargetAwsglueGetdatacatalogencryptionsettings)
  .use(xAmzTargetAwsglueGetdataqualityresult)
  .use(xAmzTargetAwsglueGetdataqualityrulerecommendationrun)
  .use(xAmzTargetAwsglueGetdataqualityruleset)
  .use(xAmzTargetAwsglueGetdataqualityrulesetevaluationrun)
  .use(xAmzTargetAwsglueGetdatabase)
  .use(xAmzTargetAwsglueGetdatabases)
  .use(xAmzTargetAwsglueGetdataflowgraph)
  .use(xAmzTargetAwsglueGetdevendpoint)
  .use(xAmzTargetAwsglueGetdevendpoints)
  .use(xAmzTargetAwsglueGetjob)
  .use(xAmzTargetAwsglueGetjobbookmark)
  .use(xAmzTargetAwsglueGetjobrun)
  .use(xAmzTargetAwsglueGetjobruns)
  .use(xAmzTargetAwsglueGetjobs)
  .use(xAmzTargetAwsglueGetmltaskrun)
  .use(xAmzTargetAwsglueGetmltaskruns)
  .use(xAmzTargetAwsglueGetmltransform)
  .use(xAmzTargetAwsglueGetmltransforms)
  .use(xAmzTargetAwsglueGetmapping)
  .use(xAmzTargetAwsglueGetpartition)
  .use(xAmzTargetAwsglueGetpartitionindexes)
  .use(xAmzTargetAwsglueGetpartitions)
  .use(xAmzTargetAwsglueGetplan)
  .use(xAmzTargetAwsglueGetregistry)
  .use(xAmzTargetAwsglueGetresourcepolicies)
  .use(xAmzTargetAwsglueGetresourcepolicy)
  .use(xAmzTargetAwsglueGetschema)
  .use(xAmzTargetAwsglueGetschemabydefinition)
  .use(xAmzTargetAwsglueGetschemaversion)
  .use(xAmzTargetAwsglueGetschemaversionsdiff)
  .use(xAmzTargetAwsglueGetsecurityconfiguration)
  .use(xAmzTargetAwsglueGetsecurityconfigurations)
  .use(xAmzTargetAwsglueGetsession)
  .use(xAmzTargetAwsglueGetstatement)
  .use(xAmzTargetAwsglueGettable)
  .use(xAmzTargetAwsglueGettableversion)
  .use(xAmzTargetAwsglueGettableversions)
  .use(xAmzTargetAwsglueGettables)
  .use(xAmzTargetAwsglueGettags)
  .use(xAmzTargetAwsglueGettrigger)
  .use(xAmzTargetAwsglueGettriggers)
  .use(xAmzTargetAwsglueGetunfilteredpartitionmetadata)
  .use(xAmzTargetAwsglueGetunfilteredpartitionsmetadata)
  .use(xAmzTargetAwsglueGetunfilteredtablemetadata)
  .use(xAmzTargetAwsglueGetuserdefinedfunction)
  .use(xAmzTargetAwsglueGetuserdefinedfunctions)
  .use(xAmzTargetAwsglueGetworkflow)
  .use(xAmzTargetAwsglueGetworkflowrun)
  .use(xAmzTargetAwsglueGetworkflowrunproperties)
  .use(xAmzTargetAwsglueGetworkflowruns)
  .use(xAmzTargetAwsglueImportcatalogtoglue)
  .use(xAmzTargetAwsglueListblueprints)
  .use(xAmzTargetAwsglueListcrawlers)
  .use(xAmzTargetAwsglueListcrawls)
  .use(xAmzTargetAwsglueListcustomentitytypes)
  .use(xAmzTargetAwsglueListdataqualityresults)
  .use(xAmzTargetAwsglueListdataqualityrulerecommendationruns)
  .use(xAmzTargetAwsglueListdataqualityrulesetevaluationruns)
  .use(xAmzTargetAwsglueListdataqualityrulesets)
  .use(xAmzTargetAwsglueListdevendpoints)
  .use(xAmzTargetAwsglueListjobs)
  .use(xAmzTargetAwsglueListmltransforms)
  .use(xAmzTargetAwsglueListregistries)
  .use(xAmzTargetAwsglueListschemaversions)
  .use(xAmzTargetAwsglueListschemas)
  .use(xAmzTargetAwsglueListsessions)
  .use(xAmzTargetAwsglueListstatements)
  .use(xAmzTargetAwsglueListtriggers)
  .use(xAmzTargetAwsglueListworkflows)
  .use(xAmzTargetAwsgluePutdatacatalogencryptionsettings)
  .use(xAmzTargetAwsgluePutresourcepolicy)
  .use(xAmzTargetAwsgluePutschemaversionmetadata)
  .use(xAmzTargetAwsgluePutworkflowrunproperties)
  .use(xAmzTargetAwsglueQueryschemaversionmetadata)
  .use(xAmzTargetAwsglueRegisterschemaversion)
  .use(xAmzTargetAwsglueRemoveschemaversionmetadata)
  .use(xAmzTargetAwsglueResetjobbookmark)
  .use(xAmzTargetAwsglueResumeworkflowrun)
  .use(xAmzTargetAwsglueRunstatement)
  .use(xAmzTargetAwsglueSearchtables)
  .use(xAmzTargetAwsglueStartblueprintrun)
  .use(xAmzTargetAwsglueStartcrawler)
  .use(xAmzTargetAwsglueStartcrawlerschedule)
  .use(xAmzTargetAwsglueStartdataqualityrulerecommendationrun)
  .use(xAmzTargetAwsglueStartdataqualityrulesetevaluationrun)
  .use(xAmzTargetAwsglueStartexportlabelstaskrun)
  .use(xAmzTargetAwsglueStartimportlabelstaskrun)
  .use(xAmzTargetAwsglueStartjobrun)
  .use(xAmzTargetAwsglueStartmlevaluationtaskrun)
  .use(xAmzTargetAwsglueStartmllabelingsetgenerationtaskrun)
  .use(xAmzTargetAwsglueStarttrigger)
  .use(xAmzTargetAwsglueStartworkflowrun)
  .use(xAmzTargetAwsglueStopcrawler)
  .use(xAmzTargetAwsglueStopcrawlerschedule)
  .use(xAmzTargetAwsglueStopsession)
  .use(xAmzTargetAwsglueStoptrigger)
  .use(xAmzTargetAwsglueStopworkflowrun)
  .use(xAmzTargetAwsglueTagresource)
  .use(xAmzTargetAwsglueUntagresource)
  .use(xAmzTargetAwsglueUpdateblueprint)
  .use(xAmzTargetAwsglueUpdateclassifier)
  .use(xAmzTargetAwsglueUpdatecolumnstatisticsforpartition)
  .use(xAmzTargetAwsglueUpdatecolumnstatisticsfortable)
  .use(xAmzTargetAwsglueUpdateconnection)
  .use(xAmzTargetAwsglueUpdatecrawler)
  .use(xAmzTargetAwsglueUpdatecrawlerschedule)
  .use(xAmzTargetAwsglueUpdatedataqualityruleset)
  .use(xAmzTargetAwsglueUpdatedatabase)
  .use(xAmzTargetAwsglueUpdatedevendpoint)
  .use(xAmzTargetAwsglueUpdatejob)
  .use(xAmzTargetAwsglueUpdatejobfromsourcecontrol)
  .use(xAmzTargetAwsglueUpdatemltransform)
  .use(xAmzTargetAwsglueUpdatepartition)
  .use(xAmzTargetAwsglueUpdateregistry)
  .use(xAmzTargetAwsglueUpdateschema)
  .use(xAmzTargetAwsglueUpdatesourcecontrolfromjob)
  .use(xAmzTargetAwsglueUpdatetable)
  .use(xAmzTargetAwsglueUpdatetrigger)
  .use(xAmzTargetAwsglueUpdateuserdefinedfunction)
  .use(xAmzTargetAwsglueUpdateworkflow)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
