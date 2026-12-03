import { Elysia } from 'elysia'
import { xAmzTargetGameliftAcceptmatch } from './modules/xAmzTargetGameliftAcceptmatch'
import { xAmzTargetGameliftClaimgameserver } from './modules/xAmzTargetGameliftClaimgameserver'
import { xAmzTargetGameliftCreatealias } from './modules/xAmzTargetGameliftCreatealias'
import { xAmzTargetGameliftCreatebuild } from './modules/xAmzTargetGameliftCreatebuild'
import { xAmzTargetGameliftCreatefleet } from './modules/xAmzTargetGameliftCreatefleet'
import { xAmzTargetGameliftCreatefleetlocations } from './modules/xAmzTargetGameliftCreatefleetlocations'
import { xAmzTargetGameliftCreategameservergroup } from './modules/xAmzTargetGameliftCreategameservergroup'
import { xAmzTargetGameliftCreategamesession } from './modules/xAmzTargetGameliftCreategamesession'
import { xAmzTargetGameliftCreategamesessionqueue } from './modules/xAmzTargetGameliftCreategamesessionqueue'
import { xAmzTargetGameliftCreatelocation } from './modules/xAmzTargetGameliftCreatelocation'
import { xAmzTargetGameliftCreatematchmakingconfiguration } from './modules/xAmzTargetGameliftCreatematchmakingconfiguration'
import { xAmzTargetGameliftCreatematchmakingruleset } from './modules/xAmzTargetGameliftCreatematchmakingruleset'
import { xAmzTargetGameliftCreateplayersession } from './modules/xAmzTargetGameliftCreateplayersession'
import { xAmzTargetGameliftCreateplayersessions } from './modules/xAmzTargetGameliftCreateplayersessions'
import { xAmzTargetGameliftCreatescript } from './modules/xAmzTargetGameliftCreatescript'
import { xAmzTargetGameliftCreatevpcpeeringauthorization } from './modules/xAmzTargetGameliftCreatevpcpeeringauthorization'
import { xAmzTargetGameliftCreatevpcpeeringconnection } from './modules/xAmzTargetGameliftCreatevpcpeeringconnection'
import { xAmzTargetGameliftDeletealias } from './modules/xAmzTargetGameliftDeletealias'
import { xAmzTargetGameliftDeletebuild } from './modules/xAmzTargetGameliftDeletebuild'
import { xAmzTargetGameliftDeletefleet } from './modules/xAmzTargetGameliftDeletefleet'
import { xAmzTargetGameliftDeletefleetlocations } from './modules/xAmzTargetGameliftDeletefleetlocations'
import { xAmzTargetGameliftDeletegameservergroup } from './modules/xAmzTargetGameliftDeletegameservergroup'
import { xAmzTargetGameliftDeletegamesessionqueue } from './modules/xAmzTargetGameliftDeletegamesessionqueue'
import { xAmzTargetGameliftDeletelocation } from './modules/xAmzTargetGameliftDeletelocation'
import { xAmzTargetGameliftDeletematchmakingconfiguration } from './modules/xAmzTargetGameliftDeletematchmakingconfiguration'
import { xAmzTargetGameliftDeletematchmakingruleset } from './modules/xAmzTargetGameliftDeletematchmakingruleset'
import { xAmzTargetGameliftDeletescalingpolicy } from './modules/xAmzTargetGameliftDeletescalingpolicy'
import { xAmzTargetGameliftDeletescript } from './modules/xAmzTargetGameliftDeletescript'
import { xAmzTargetGameliftDeletevpcpeeringauthorization } from './modules/xAmzTargetGameliftDeletevpcpeeringauthorization'
import { xAmzTargetGameliftDeletevpcpeeringconnection } from './modules/xAmzTargetGameliftDeletevpcpeeringconnection'
import { xAmzTargetGameliftDeregistercompute } from './modules/xAmzTargetGameliftDeregistercompute'
import { xAmzTargetGameliftDeregistergameserver } from './modules/xAmzTargetGameliftDeregistergameserver'
import { xAmzTargetGameliftDescribealias } from './modules/xAmzTargetGameliftDescribealias'
import { xAmzTargetGameliftDescribebuild } from './modules/xAmzTargetGameliftDescribebuild'
import { xAmzTargetGameliftDescribecompute } from './modules/xAmzTargetGameliftDescribecompute'
import { xAmzTargetGameliftDescribeec2instancelimits } from './modules/xAmzTargetGameliftDescribeec2instancelimits'
import { xAmzTargetGameliftDescribefleetattributes } from './modules/xAmzTargetGameliftDescribefleetattributes'
import { xAmzTargetGameliftDescribefleetcapacity } from './modules/xAmzTargetGameliftDescribefleetcapacity'
import { xAmzTargetGameliftDescribefleetevents } from './modules/xAmzTargetGameliftDescribefleetevents'
import { xAmzTargetGameliftDescribefleetlocationattributes } from './modules/xAmzTargetGameliftDescribefleetlocationattributes'
import { xAmzTargetGameliftDescribefleetlocationcapacity } from './modules/xAmzTargetGameliftDescribefleetlocationcapacity'
import { xAmzTargetGameliftDescribefleetlocationutilization } from './modules/xAmzTargetGameliftDescribefleetlocationutilization'
import { xAmzTargetGameliftDescribefleetportsettings } from './modules/xAmzTargetGameliftDescribefleetportsettings'
import { xAmzTargetGameliftDescribefleetutilization } from './modules/xAmzTargetGameliftDescribefleetutilization'
import { xAmzTargetGameliftDescribegameserver } from './modules/xAmzTargetGameliftDescribegameserver'
import { xAmzTargetGameliftDescribegameservergroup } from './modules/xAmzTargetGameliftDescribegameservergroup'
import { xAmzTargetGameliftDescribegameserverinstances } from './modules/xAmzTargetGameliftDescribegameserverinstances'
import { xAmzTargetGameliftDescribegamesessiondetails } from './modules/xAmzTargetGameliftDescribegamesessiondetails'
import { xAmzTargetGameliftDescribegamesessionplacement } from './modules/xAmzTargetGameliftDescribegamesessionplacement'
import { xAmzTargetGameliftDescribegamesessionqueues } from './modules/xAmzTargetGameliftDescribegamesessionqueues'
import { xAmzTargetGameliftDescribegamesessions } from './modules/xAmzTargetGameliftDescribegamesessions'
import { xAmzTargetGameliftDescribeinstances } from './modules/xAmzTargetGameliftDescribeinstances'
import { xAmzTargetGameliftDescribematchmaking } from './modules/xAmzTargetGameliftDescribematchmaking'
import { xAmzTargetGameliftDescribematchmakingconfigurations } from './modules/xAmzTargetGameliftDescribematchmakingconfigurations'
import { xAmzTargetGameliftDescribematchmakingrulesets } from './modules/xAmzTargetGameliftDescribematchmakingrulesets'
import { xAmzTargetGameliftDescribeplayersessions } from './modules/xAmzTargetGameliftDescribeplayersessions'
import { xAmzTargetGameliftDescriberuntimeconfiguration } from './modules/xAmzTargetGameliftDescriberuntimeconfiguration'
import { xAmzTargetGameliftDescribescalingpolicies } from './modules/xAmzTargetGameliftDescribescalingpolicies'
import { xAmzTargetGameliftDescribescript } from './modules/xAmzTargetGameliftDescribescript'
import { xAmzTargetGameliftDescribevpcpeeringauthorizations } from './modules/xAmzTargetGameliftDescribevpcpeeringauthorizations'
import { xAmzTargetGameliftDescribevpcpeeringconnections } from './modules/xAmzTargetGameliftDescribevpcpeeringconnections'
import { xAmzTargetGameliftGetcomputeaccess } from './modules/xAmzTargetGameliftGetcomputeaccess'
import { xAmzTargetGameliftGetcomputeauthtoken } from './modules/xAmzTargetGameliftGetcomputeauthtoken'
import { xAmzTargetGameliftGetgamesessionlogurl } from './modules/xAmzTargetGameliftGetgamesessionlogurl'
import { xAmzTargetGameliftGetinstanceaccess } from './modules/xAmzTargetGameliftGetinstanceaccess'
import { xAmzTargetGameliftListaliases } from './modules/xAmzTargetGameliftListaliases'
import { xAmzTargetGameliftListbuilds } from './modules/xAmzTargetGameliftListbuilds'
import { xAmzTargetGameliftListcompute } from './modules/xAmzTargetGameliftListcompute'
import { xAmzTargetGameliftListfleets } from './modules/xAmzTargetGameliftListfleets'
import { xAmzTargetGameliftListgameservergroups } from './modules/xAmzTargetGameliftListgameservergroups'
import { xAmzTargetGameliftListgameservers } from './modules/xAmzTargetGameliftListgameservers'
import { xAmzTargetGameliftListlocations } from './modules/xAmzTargetGameliftListlocations'
import { xAmzTargetGameliftListscripts } from './modules/xAmzTargetGameliftListscripts'
import { xAmzTargetGameliftListtagsforresource } from './modules/xAmzTargetGameliftListtagsforresource'
import { xAmzTargetGameliftPutscalingpolicy } from './modules/xAmzTargetGameliftPutscalingpolicy'
import { xAmzTargetGameliftRegistercompute } from './modules/xAmzTargetGameliftRegistercompute'
import { xAmzTargetGameliftRegistergameserver } from './modules/xAmzTargetGameliftRegistergameserver'
import { xAmzTargetGameliftRequestuploadcredentials } from './modules/xAmzTargetGameliftRequestuploadcredentials'
import { xAmzTargetGameliftResolvealias } from './modules/xAmzTargetGameliftResolvealias'
import { xAmzTargetGameliftResumegameservergroup } from './modules/xAmzTargetGameliftResumegameservergroup'
import { xAmzTargetGameliftSearchgamesessions } from './modules/xAmzTargetGameliftSearchgamesessions'
import { xAmzTargetGameliftStartfleetactions } from './modules/xAmzTargetGameliftStartfleetactions'
import { xAmzTargetGameliftStartgamesessionplacement } from './modules/xAmzTargetGameliftStartgamesessionplacement'
import { xAmzTargetGameliftStartmatchbackfill } from './modules/xAmzTargetGameliftStartmatchbackfill'
import { xAmzTargetGameliftStartmatchmaking } from './modules/xAmzTargetGameliftStartmatchmaking'
import { xAmzTargetGameliftStopfleetactions } from './modules/xAmzTargetGameliftStopfleetactions'
import { xAmzTargetGameliftStopgamesessionplacement } from './modules/xAmzTargetGameliftStopgamesessionplacement'
import { xAmzTargetGameliftStopmatchmaking } from './modules/xAmzTargetGameliftStopmatchmaking'
import { xAmzTargetGameliftSuspendgameservergroup } from './modules/xAmzTargetGameliftSuspendgameservergroup'
import { xAmzTargetGameliftTagresource } from './modules/xAmzTargetGameliftTagresource'
import { xAmzTargetGameliftUntagresource } from './modules/xAmzTargetGameliftUntagresource'
import { xAmzTargetGameliftUpdatealias } from './modules/xAmzTargetGameliftUpdatealias'
import { xAmzTargetGameliftUpdatebuild } from './modules/xAmzTargetGameliftUpdatebuild'
import { xAmzTargetGameliftUpdatefleetattributes } from './modules/xAmzTargetGameliftUpdatefleetattributes'
import { xAmzTargetGameliftUpdatefleetcapacity } from './modules/xAmzTargetGameliftUpdatefleetcapacity'
import { xAmzTargetGameliftUpdatefleetportsettings } from './modules/xAmzTargetGameliftUpdatefleetportsettings'
import { xAmzTargetGameliftUpdategameserver } from './modules/xAmzTargetGameliftUpdategameserver'
import { xAmzTargetGameliftUpdategameservergroup } from './modules/xAmzTargetGameliftUpdategameservergroup'
import { xAmzTargetGameliftUpdategamesession } from './modules/xAmzTargetGameliftUpdategamesession'
import { xAmzTargetGameliftUpdategamesessionqueue } from './modules/xAmzTargetGameliftUpdategamesessionqueue'
import { xAmzTargetGameliftUpdatematchmakingconfiguration } from './modules/xAmzTargetGameliftUpdatematchmakingconfiguration'
import { xAmzTargetGameliftUpdateruntimeconfiguration } from './modules/xAmzTargetGameliftUpdateruntimeconfiguration'
import { xAmzTargetGameliftUpdatescript } from './modules/xAmzTargetGameliftUpdatescript'
import { xAmzTargetGameliftValidatematchmakingruleset } from './modules/xAmzTargetGameliftValidatematchmakingruleset'

export const app = new Elysia()
  .use(xAmzTargetGameliftAcceptmatch)
  .use(xAmzTargetGameliftClaimgameserver)
  .use(xAmzTargetGameliftCreatealias)
  .use(xAmzTargetGameliftCreatebuild)
  .use(xAmzTargetGameliftCreatefleet)
  .use(xAmzTargetGameliftCreatefleetlocations)
  .use(xAmzTargetGameliftCreategameservergroup)
  .use(xAmzTargetGameliftCreategamesession)
  .use(xAmzTargetGameliftCreategamesessionqueue)
  .use(xAmzTargetGameliftCreatelocation)
  .use(xAmzTargetGameliftCreatematchmakingconfiguration)
  .use(xAmzTargetGameliftCreatematchmakingruleset)
  .use(xAmzTargetGameliftCreateplayersession)
  .use(xAmzTargetGameliftCreateplayersessions)
  .use(xAmzTargetGameliftCreatescript)
  .use(xAmzTargetGameliftCreatevpcpeeringauthorization)
  .use(xAmzTargetGameliftCreatevpcpeeringconnection)
  .use(xAmzTargetGameliftDeletealias)
  .use(xAmzTargetGameliftDeletebuild)
  .use(xAmzTargetGameliftDeletefleet)
  .use(xAmzTargetGameliftDeletefleetlocations)
  .use(xAmzTargetGameliftDeletegameservergroup)
  .use(xAmzTargetGameliftDeletegamesessionqueue)
  .use(xAmzTargetGameliftDeletelocation)
  .use(xAmzTargetGameliftDeletematchmakingconfiguration)
  .use(xAmzTargetGameliftDeletematchmakingruleset)
  .use(xAmzTargetGameliftDeletescalingpolicy)
  .use(xAmzTargetGameliftDeletescript)
  .use(xAmzTargetGameliftDeletevpcpeeringauthorization)
  .use(xAmzTargetGameliftDeletevpcpeeringconnection)
  .use(xAmzTargetGameliftDeregistercompute)
  .use(xAmzTargetGameliftDeregistergameserver)
  .use(xAmzTargetGameliftDescribealias)
  .use(xAmzTargetGameliftDescribebuild)
  .use(xAmzTargetGameliftDescribecompute)
  .use(xAmzTargetGameliftDescribeec2instancelimits)
  .use(xAmzTargetGameliftDescribefleetattributes)
  .use(xAmzTargetGameliftDescribefleetcapacity)
  .use(xAmzTargetGameliftDescribefleetevents)
  .use(xAmzTargetGameliftDescribefleetlocationattributes)
  .use(xAmzTargetGameliftDescribefleetlocationcapacity)
  .use(xAmzTargetGameliftDescribefleetlocationutilization)
  .use(xAmzTargetGameliftDescribefleetportsettings)
  .use(xAmzTargetGameliftDescribefleetutilization)
  .use(xAmzTargetGameliftDescribegameserver)
  .use(xAmzTargetGameliftDescribegameservergroup)
  .use(xAmzTargetGameliftDescribegameserverinstances)
  .use(xAmzTargetGameliftDescribegamesessiondetails)
  .use(xAmzTargetGameliftDescribegamesessionplacement)
  .use(xAmzTargetGameliftDescribegamesessionqueues)
  .use(xAmzTargetGameliftDescribegamesessions)
  .use(xAmzTargetGameliftDescribeinstances)
  .use(xAmzTargetGameliftDescribematchmaking)
  .use(xAmzTargetGameliftDescribematchmakingconfigurations)
  .use(xAmzTargetGameliftDescribematchmakingrulesets)
  .use(xAmzTargetGameliftDescribeplayersessions)
  .use(xAmzTargetGameliftDescriberuntimeconfiguration)
  .use(xAmzTargetGameliftDescribescalingpolicies)
  .use(xAmzTargetGameliftDescribescript)
  .use(xAmzTargetGameliftDescribevpcpeeringauthorizations)
  .use(xAmzTargetGameliftDescribevpcpeeringconnections)
  .use(xAmzTargetGameliftGetcomputeaccess)
  .use(xAmzTargetGameliftGetcomputeauthtoken)
  .use(xAmzTargetGameliftGetgamesessionlogurl)
  .use(xAmzTargetGameliftGetinstanceaccess)
  .use(xAmzTargetGameliftListaliases)
  .use(xAmzTargetGameliftListbuilds)
  .use(xAmzTargetGameliftListcompute)
  .use(xAmzTargetGameliftListfleets)
  .use(xAmzTargetGameliftListgameservergroups)
  .use(xAmzTargetGameliftListgameservers)
  .use(xAmzTargetGameliftListlocations)
  .use(xAmzTargetGameliftListscripts)
  .use(xAmzTargetGameliftListtagsforresource)
  .use(xAmzTargetGameliftPutscalingpolicy)
  .use(xAmzTargetGameliftRegistercompute)
  .use(xAmzTargetGameliftRegistergameserver)
  .use(xAmzTargetGameliftRequestuploadcredentials)
  .use(xAmzTargetGameliftResolvealias)
  .use(xAmzTargetGameliftResumegameservergroup)
  .use(xAmzTargetGameliftSearchgamesessions)
  .use(xAmzTargetGameliftStartfleetactions)
  .use(xAmzTargetGameliftStartgamesessionplacement)
  .use(xAmzTargetGameliftStartmatchbackfill)
  .use(xAmzTargetGameliftStartmatchmaking)
  .use(xAmzTargetGameliftStopfleetactions)
  .use(xAmzTargetGameliftStopgamesessionplacement)
  .use(xAmzTargetGameliftStopmatchmaking)
  .use(xAmzTargetGameliftSuspendgameservergroup)
  .use(xAmzTargetGameliftTagresource)
  .use(xAmzTargetGameliftUntagresource)
  .use(xAmzTargetGameliftUpdatealias)
  .use(xAmzTargetGameliftUpdatebuild)
  .use(xAmzTargetGameliftUpdatefleetattributes)
  .use(xAmzTargetGameliftUpdatefleetcapacity)
  .use(xAmzTargetGameliftUpdatefleetportsettings)
  .use(xAmzTargetGameliftUpdategameserver)
  .use(xAmzTargetGameliftUpdategameservergroup)
  .use(xAmzTargetGameliftUpdategamesession)
  .use(xAmzTargetGameliftUpdategamesessionqueue)
  .use(xAmzTargetGameliftUpdatematchmakingconfiguration)
  .use(xAmzTargetGameliftUpdateruntimeconfiguration)
  .use(xAmzTargetGameliftUpdatescript)
  .use(xAmzTargetGameliftValidatematchmakingruleset)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
