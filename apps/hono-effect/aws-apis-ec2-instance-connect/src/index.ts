import { Hono } from 'hono'
import {
  xAmzTargetAwsec2InstanceConnectServiceSendSerialConsoleSshPublicKeyHandler,
  xAmzTargetAwsec2InstanceConnectServiceSendSshPublicKeyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsec2InstanceConnectServiceSendSerialConsoleSshPublicKeyHandler)
  .route('/', xAmzTargetAwsec2InstanceConnectServiceSendSshPublicKeyHandler)

export default app
