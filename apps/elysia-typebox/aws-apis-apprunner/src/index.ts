import { Elysia } from 'elysia'
import { xAmzTargetApprunnerAssociatecustomdomain } from './modules/xAmzTargetApprunnerAssociatecustomdomain'
import { xAmzTargetApprunnerCreateautoscalingconfiguration } from './modules/xAmzTargetApprunnerCreateautoscalingconfiguration'
import { xAmzTargetApprunnerCreateconnection } from './modules/xAmzTargetApprunnerCreateconnection'
import { xAmzTargetApprunnerCreateobservabilityconfiguration } from './modules/xAmzTargetApprunnerCreateobservabilityconfiguration'
import { xAmzTargetApprunnerCreateservice } from './modules/xAmzTargetApprunnerCreateservice'
import { xAmzTargetApprunnerCreatevpcconnector } from './modules/xAmzTargetApprunnerCreatevpcconnector'
import { xAmzTargetApprunnerCreatevpcingressconnection } from './modules/xAmzTargetApprunnerCreatevpcingressconnection'
import { xAmzTargetApprunnerDeleteautoscalingconfiguration } from './modules/xAmzTargetApprunnerDeleteautoscalingconfiguration'
import { xAmzTargetApprunnerDeleteconnection } from './modules/xAmzTargetApprunnerDeleteconnection'
import { xAmzTargetApprunnerDeleteobservabilityconfiguration } from './modules/xAmzTargetApprunnerDeleteobservabilityconfiguration'
import { xAmzTargetApprunnerDeleteservice } from './modules/xAmzTargetApprunnerDeleteservice'
import { xAmzTargetApprunnerDeletevpcconnector } from './modules/xAmzTargetApprunnerDeletevpcconnector'
import { xAmzTargetApprunnerDeletevpcingressconnection } from './modules/xAmzTargetApprunnerDeletevpcingressconnection'
import { xAmzTargetApprunnerDescribeautoscalingconfiguration } from './modules/xAmzTargetApprunnerDescribeautoscalingconfiguration'
import { xAmzTargetApprunnerDescribecustomdomains } from './modules/xAmzTargetApprunnerDescribecustomdomains'
import { xAmzTargetApprunnerDescribeobservabilityconfiguration } from './modules/xAmzTargetApprunnerDescribeobservabilityconfiguration'
import { xAmzTargetApprunnerDescribeservice } from './modules/xAmzTargetApprunnerDescribeservice'
import { xAmzTargetApprunnerDescribevpcconnector } from './modules/xAmzTargetApprunnerDescribevpcconnector'
import { xAmzTargetApprunnerDescribevpcingressconnection } from './modules/xAmzTargetApprunnerDescribevpcingressconnection'
import { xAmzTargetApprunnerDisassociatecustomdomain } from './modules/xAmzTargetApprunnerDisassociatecustomdomain'
import { xAmzTargetApprunnerListautoscalingconfigurations } from './modules/xAmzTargetApprunnerListautoscalingconfigurations'
import { xAmzTargetApprunnerListconnections } from './modules/xAmzTargetApprunnerListconnections'
import { xAmzTargetApprunnerListobservabilityconfigurations } from './modules/xAmzTargetApprunnerListobservabilityconfigurations'
import { xAmzTargetApprunnerListoperations } from './modules/xAmzTargetApprunnerListoperations'
import { xAmzTargetApprunnerListservices } from './modules/xAmzTargetApprunnerListservices'
import { xAmzTargetApprunnerListtagsforresource } from './modules/xAmzTargetApprunnerListtagsforresource'
import { xAmzTargetApprunnerListvpcconnectors } from './modules/xAmzTargetApprunnerListvpcconnectors'
import { xAmzTargetApprunnerListvpcingressconnections } from './modules/xAmzTargetApprunnerListvpcingressconnections'
import { xAmzTargetApprunnerPauseservice } from './modules/xAmzTargetApprunnerPauseservice'
import { xAmzTargetApprunnerResumeservice } from './modules/xAmzTargetApprunnerResumeservice'
import { xAmzTargetApprunnerStartdeployment } from './modules/xAmzTargetApprunnerStartdeployment'
import { xAmzTargetApprunnerTagresource } from './modules/xAmzTargetApprunnerTagresource'
import { xAmzTargetApprunnerUntagresource } from './modules/xAmzTargetApprunnerUntagresource'
import { xAmzTargetApprunnerUpdateservice } from './modules/xAmzTargetApprunnerUpdateservice'
import { xAmzTargetApprunnerUpdatevpcingressconnection } from './modules/xAmzTargetApprunnerUpdatevpcingressconnection'

export const app = new Elysia()
  .use(xAmzTargetApprunnerAssociatecustomdomain)
  .use(xAmzTargetApprunnerCreateautoscalingconfiguration)
  .use(xAmzTargetApprunnerCreateconnection)
  .use(xAmzTargetApprunnerCreateobservabilityconfiguration)
  .use(xAmzTargetApprunnerCreateservice)
  .use(xAmzTargetApprunnerCreatevpcconnector)
  .use(xAmzTargetApprunnerCreatevpcingressconnection)
  .use(xAmzTargetApprunnerDeleteautoscalingconfiguration)
  .use(xAmzTargetApprunnerDeleteconnection)
  .use(xAmzTargetApprunnerDeleteobservabilityconfiguration)
  .use(xAmzTargetApprunnerDeleteservice)
  .use(xAmzTargetApprunnerDeletevpcconnector)
  .use(xAmzTargetApprunnerDeletevpcingressconnection)
  .use(xAmzTargetApprunnerDescribeautoscalingconfiguration)
  .use(xAmzTargetApprunnerDescribecustomdomains)
  .use(xAmzTargetApprunnerDescribeobservabilityconfiguration)
  .use(xAmzTargetApprunnerDescribeservice)
  .use(xAmzTargetApprunnerDescribevpcconnector)
  .use(xAmzTargetApprunnerDescribevpcingressconnection)
  .use(xAmzTargetApprunnerDisassociatecustomdomain)
  .use(xAmzTargetApprunnerListautoscalingconfigurations)
  .use(xAmzTargetApprunnerListconnections)
  .use(xAmzTargetApprunnerListobservabilityconfigurations)
  .use(xAmzTargetApprunnerListoperations)
  .use(xAmzTargetApprunnerListservices)
  .use(xAmzTargetApprunnerListtagsforresource)
  .use(xAmzTargetApprunnerListvpcconnectors)
  .use(xAmzTargetApprunnerListvpcingressconnections)
  .use(xAmzTargetApprunnerPauseservice)
  .use(xAmzTargetApprunnerResumeservice)
  .use(xAmzTargetApprunnerStartdeployment)
  .use(xAmzTargetApprunnerTagresource)
  .use(xAmzTargetApprunnerUntagresource)
  .use(xAmzTargetApprunnerUpdateservice)
  .use(xAmzTargetApprunnerUpdatevpcingressconnection)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
