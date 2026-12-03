import { Elysia } from 'elysia'
import { xAmzTargetEc2windowsbarleyserviceCreateapplication } from './modules/xAmzTargetEc2windowsbarleyserviceCreateapplication'
import { xAmzTargetEc2windowsbarleyserviceCreatecomponent } from './modules/xAmzTargetEc2windowsbarleyserviceCreatecomponent'
import { xAmzTargetEc2windowsbarleyserviceCreatelogpattern } from './modules/xAmzTargetEc2windowsbarleyserviceCreatelogpattern'
import { xAmzTargetEc2windowsbarleyserviceDeleteapplication } from './modules/xAmzTargetEc2windowsbarleyserviceDeleteapplication'
import { xAmzTargetEc2windowsbarleyserviceDeletecomponent } from './modules/xAmzTargetEc2windowsbarleyserviceDeletecomponent'
import { xAmzTargetEc2windowsbarleyserviceDeletelogpattern } from './modules/xAmzTargetEc2windowsbarleyserviceDeletelogpattern'
import { xAmzTargetEc2windowsbarleyserviceDescribeapplication } from './modules/xAmzTargetEc2windowsbarleyserviceDescribeapplication'
import { xAmzTargetEc2windowsbarleyserviceDescribecomponent } from './modules/xAmzTargetEc2windowsbarleyserviceDescribecomponent'
import { xAmzTargetEc2windowsbarleyserviceDescribecomponentconfiguration } from './modules/xAmzTargetEc2windowsbarleyserviceDescribecomponentconfiguration'
import { xAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendation } from './modules/xAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendation'
import { xAmzTargetEc2windowsbarleyserviceDescribelogpattern } from './modules/xAmzTargetEc2windowsbarleyserviceDescribelogpattern'
import { xAmzTargetEc2windowsbarleyserviceDescribeobservation } from './modules/xAmzTargetEc2windowsbarleyserviceDescribeobservation'
import { xAmzTargetEc2windowsbarleyserviceDescribeproblem } from './modules/xAmzTargetEc2windowsbarleyserviceDescribeproblem'
import { xAmzTargetEc2windowsbarleyserviceDescribeproblemobservations } from './modules/xAmzTargetEc2windowsbarleyserviceDescribeproblemobservations'
import { xAmzTargetEc2windowsbarleyserviceListapplications } from './modules/xAmzTargetEc2windowsbarleyserviceListapplications'
import { xAmzTargetEc2windowsbarleyserviceListcomponents } from './modules/xAmzTargetEc2windowsbarleyserviceListcomponents'
import { xAmzTargetEc2windowsbarleyserviceListconfigurationhistory } from './modules/xAmzTargetEc2windowsbarleyserviceListconfigurationhistory'
import { xAmzTargetEc2windowsbarleyserviceListlogpatternsets } from './modules/xAmzTargetEc2windowsbarleyserviceListlogpatternsets'
import { xAmzTargetEc2windowsbarleyserviceListlogpatterns } from './modules/xAmzTargetEc2windowsbarleyserviceListlogpatterns'
import { xAmzTargetEc2windowsbarleyserviceListproblems } from './modules/xAmzTargetEc2windowsbarleyserviceListproblems'
import { xAmzTargetEc2windowsbarleyserviceListtagsforresource } from './modules/xAmzTargetEc2windowsbarleyserviceListtagsforresource'
import { xAmzTargetEc2windowsbarleyserviceTagresource } from './modules/xAmzTargetEc2windowsbarleyserviceTagresource'
import { xAmzTargetEc2windowsbarleyserviceUntagresource } from './modules/xAmzTargetEc2windowsbarleyserviceUntagresource'
import { xAmzTargetEc2windowsbarleyserviceUpdateapplication } from './modules/xAmzTargetEc2windowsbarleyserviceUpdateapplication'
import { xAmzTargetEc2windowsbarleyserviceUpdatecomponent } from './modules/xAmzTargetEc2windowsbarleyserviceUpdatecomponent'
import { xAmzTargetEc2windowsbarleyserviceUpdatecomponentconfiguration } from './modules/xAmzTargetEc2windowsbarleyserviceUpdatecomponentconfiguration'
import { xAmzTargetEc2windowsbarleyserviceUpdatelogpattern } from './modules/xAmzTargetEc2windowsbarleyserviceUpdatelogpattern'

export const app = new Elysia()
  .use(xAmzTargetEc2windowsbarleyserviceCreateapplication)
  .use(xAmzTargetEc2windowsbarleyserviceCreatecomponent)
  .use(xAmzTargetEc2windowsbarleyserviceCreatelogpattern)
  .use(xAmzTargetEc2windowsbarleyserviceDeleteapplication)
  .use(xAmzTargetEc2windowsbarleyserviceDeletecomponent)
  .use(xAmzTargetEc2windowsbarleyserviceDeletelogpattern)
  .use(xAmzTargetEc2windowsbarleyserviceDescribeapplication)
  .use(xAmzTargetEc2windowsbarleyserviceDescribecomponent)
  .use(xAmzTargetEc2windowsbarleyserviceDescribecomponentconfiguration)
  .use(xAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendation)
  .use(xAmzTargetEc2windowsbarleyserviceDescribelogpattern)
  .use(xAmzTargetEc2windowsbarleyserviceDescribeobservation)
  .use(xAmzTargetEc2windowsbarleyserviceDescribeproblem)
  .use(xAmzTargetEc2windowsbarleyserviceDescribeproblemobservations)
  .use(xAmzTargetEc2windowsbarleyserviceListapplications)
  .use(xAmzTargetEc2windowsbarleyserviceListcomponents)
  .use(xAmzTargetEc2windowsbarleyserviceListconfigurationhistory)
  .use(xAmzTargetEc2windowsbarleyserviceListlogpatternsets)
  .use(xAmzTargetEc2windowsbarleyserviceListlogpatterns)
  .use(xAmzTargetEc2windowsbarleyserviceListproblems)
  .use(xAmzTargetEc2windowsbarleyserviceListtagsforresource)
  .use(xAmzTargetEc2windowsbarleyserviceTagresource)
  .use(xAmzTargetEc2windowsbarleyserviceUntagresource)
  .use(xAmzTargetEc2windowsbarleyserviceUpdateapplication)
  .use(xAmzTargetEc2windowsbarleyserviceUpdatecomponent)
  .use(xAmzTargetEc2windowsbarleyserviceUpdatecomponentconfiguration)
  .use(xAmzTargetEc2windowsbarleyserviceUpdatelogpattern)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
