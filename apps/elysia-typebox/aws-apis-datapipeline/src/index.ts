import { Elysia } from 'elysia'
import { xAmzTargetDatapipelineActivatepipeline } from './modules/xAmzTargetDatapipelineActivatepipeline'
import { xAmzTargetDatapipelineAddtags } from './modules/xAmzTargetDatapipelineAddtags'
import { xAmzTargetDatapipelineCreatepipeline } from './modules/xAmzTargetDatapipelineCreatepipeline'
import { xAmzTargetDatapipelineDeactivatepipeline } from './modules/xAmzTargetDatapipelineDeactivatepipeline'
import { xAmzTargetDatapipelineDeletepipeline } from './modules/xAmzTargetDatapipelineDeletepipeline'
import { xAmzTargetDatapipelineDescribeobjects } from './modules/xAmzTargetDatapipelineDescribeobjects'
import { xAmzTargetDatapipelineDescribepipelines } from './modules/xAmzTargetDatapipelineDescribepipelines'
import { xAmzTargetDatapipelineEvaluateexpression } from './modules/xAmzTargetDatapipelineEvaluateexpression'
import { xAmzTargetDatapipelineGetpipelinedefinition } from './modules/xAmzTargetDatapipelineGetpipelinedefinition'
import { xAmzTargetDatapipelineListpipelines } from './modules/xAmzTargetDatapipelineListpipelines'
import { xAmzTargetDatapipelinePollfortask } from './modules/xAmzTargetDatapipelinePollfortask'
import { xAmzTargetDatapipelinePutpipelinedefinition } from './modules/xAmzTargetDatapipelinePutpipelinedefinition'
import { xAmzTargetDatapipelineQueryobjects } from './modules/xAmzTargetDatapipelineQueryobjects'
import { xAmzTargetDatapipelineRemovetags } from './modules/xAmzTargetDatapipelineRemovetags'
import { xAmzTargetDatapipelineReporttaskprogress } from './modules/xAmzTargetDatapipelineReporttaskprogress'
import { xAmzTargetDatapipelineReporttaskrunnerheartbeat } from './modules/xAmzTargetDatapipelineReporttaskrunnerheartbeat'
import { xAmzTargetDatapipelineSetstatus } from './modules/xAmzTargetDatapipelineSetstatus'
import { xAmzTargetDatapipelineSettaskstatus } from './modules/xAmzTargetDatapipelineSettaskstatus'
import { xAmzTargetDatapipelineValidatepipelinedefinition } from './modules/xAmzTargetDatapipelineValidatepipelinedefinition'

export const app = new Elysia()
  .use(xAmzTargetDatapipelineActivatepipeline)
  .use(xAmzTargetDatapipelineAddtags)
  .use(xAmzTargetDatapipelineCreatepipeline)
  .use(xAmzTargetDatapipelineDeactivatepipeline)
  .use(xAmzTargetDatapipelineDeletepipeline)
  .use(xAmzTargetDatapipelineDescribeobjects)
  .use(xAmzTargetDatapipelineDescribepipelines)
  .use(xAmzTargetDatapipelineEvaluateexpression)
  .use(xAmzTargetDatapipelineGetpipelinedefinition)
  .use(xAmzTargetDatapipelineListpipelines)
  .use(xAmzTargetDatapipelinePollfortask)
  .use(xAmzTargetDatapipelinePutpipelinedefinition)
  .use(xAmzTargetDatapipelineQueryobjects)
  .use(xAmzTargetDatapipelineRemovetags)
  .use(xAmzTargetDatapipelineReporttaskprogress)
  .use(xAmzTargetDatapipelineReporttaskrunnerheartbeat)
  .use(xAmzTargetDatapipelineSetstatus)
  .use(xAmzTargetDatapipelineSettaskstatus)
  .use(xAmzTargetDatapipelineValidatepipelinedefinition)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
