import { Hono } from 'hono'
import {
  accessPreviewHandler,
  accessPreviewAnalyzerArnHandler,
  analyzedResourceHandler,
  analyzedResourceAnalyzerArnResourceArnHandler,
  analyzerHandler,
  archiveRuleHandler,
  findingHandler,
  policyHandler,
  resourceHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accessPreviewHandler)
  .route('/', accessPreviewAnalyzerArnHandler)
  .route('/', analyzedResourceHandler)
  .route('/', analyzedResourceAnalyzerArnResourceArnHandler)
  .route('/', analyzerHandler)
  .route('/', archiveRuleHandler)
  .route('/', findingHandler)
  .route('/', policyHandler)
  .route('/', resourceHandler)
  .route('/', tagsHandler)

export default app
