import { Hono } from 'hono'
import {
  xAmzTargetAwsMigrationHubMultiAccountServiceCreateHomeRegionControlHandler,
  xAmzTargetAwsMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler,
  xAmzTargetAwsMigrationHubMultiAccountServiceGetHomeRegionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsMigrationHubMultiAccountServiceCreateHomeRegionControlHandler)
  .route('/', xAmzTargetAwsMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler)
  .route('/', xAmzTargetAwsMigrationHubMultiAccountServiceGetHomeRegionHandler)

export default app
