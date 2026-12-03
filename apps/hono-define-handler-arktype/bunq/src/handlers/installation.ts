import { Hono } from 'hono'
import {
  getInstallationHandler,
  postInstallationHandler,
  getInstallationItemIdHandler,
  getInstallationInstallationIDServerPublicKeyHandler,
} from '../routes'

export const installationHandler = new Hono()
  .get(
    '/installation',
    getInstallationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/installation',
    postInstallationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/installation/:itemId',
    getInstallationItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/installation/:installationID/server-public-key',
    getInstallationInstallationIDServerPublicKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
