import { Elysia } from 'elysia'
import { xAmzTargetTextractAnalyzedocument } from './modules/xAmzTargetTextractAnalyzedocument'
import { xAmzTargetTextractAnalyzeexpense } from './modules/xAmzTargetTextractAnalyzeexpense'
import { xAmzTargetTextractAnalyzeid } from './modules/xAmzTargetTextractAnalyzeid'
import { xAmzTargetTextractDetectdocumenttext } from './modules/xAmzTargetTextractDetectdocumenttext'
import { xAmzTargetTextractGetdocumentanalysis } from './modules/xAmzTargetTextractGetdocumentanalysis'
import { xAmzTargetTextractGetdocumenttextdetection } from './modules/xAmzTargetTextractGetdocumenttextdetection'
import { xAmzTargetTextractGetexpenseanalysis } from './modules/xAmzTargetTextractGetexpenseanalysis'
import { xAmzTargetTextractGetlendinganalysis } from './modules/xAmzTargetTextractGetlendinganalysis'
import { xAmzTargetTextractGetlendinganalysissummary } from './modules/xAmzTargetTextractGetlendinganalysissummary'
import { xAmzTargetTextractStartdocumentanalysis } from './modules/xAmzTargetTextractStartdocumentanalysis'
import { xAmzTargetTextractStartdocumenttextdetection } from './modules/xAmzTargetTextractStartdocumenttextdetection'
import { xAmzTargetTextractStartexpenseanalysis } from './modules/xAmzTargetTextractStartexpenseanalysis'
import { xAmzTargetTextractStartlendinganalysis } from './modules/xAmzTargetTextractStartlendinganalysis'

export const app = new Elysia()
  .use(xAmzTargetTextractAnalyzedocument)
  .use(xAmzTargetTextractAnalyzeexpense)
  .use(xAmzTargetTextractAnalyzeid)
  .use(xAmzTargetTextractDetectdocumenttext)
  .use(xAmzTargetTextractGetdocumentanalysis)
  .use(xAmzTargetTextractGetdocumenttextdetection)
  .use(xAmzTargetTextractGetexpenseanalysis)
  .use(xAmzTargetTextractGetlendinganalysis)
  .use(xAmzTargetTextractGetlendinganalysissummary)
  .use(xAmzTargetTextractStartdocumentanalysis)
  .use(xAmzTargetTextractStartdocumenttextdetection)
  .use(xAmzTargetTextractStartexpenseanalysis)
  .use(xAmzTargetTextractStartlendinganalysis)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
