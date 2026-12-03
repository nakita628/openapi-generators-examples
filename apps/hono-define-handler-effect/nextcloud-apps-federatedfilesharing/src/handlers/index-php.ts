import { Hono } from 'hono'
import { postIndexPhpAppsFederatedfilesharingCreateFederatedShareHandler } from '../routes'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  postIndexPhpAppsFederatedfilesharingCreateFederatedShareHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
