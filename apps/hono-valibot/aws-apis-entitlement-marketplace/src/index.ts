import { Hono } from 'hono'
import { xAmzTargetAwsmpEntitlementServiceGetEntitlementsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', xAmzTargetAwsmpEntitlementServiceGetEntitlementsHandler)

export default app
