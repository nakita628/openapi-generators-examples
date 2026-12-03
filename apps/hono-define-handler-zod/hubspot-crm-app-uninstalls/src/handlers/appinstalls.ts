import { Hono } from 'hono'
import { deleteAppinstalls202609ExternalInstallHandler } from '../routes'

export const appinstallsHandler = new Hono().delete(
  '/appinstalls/2026-09/external-install',
  deleteAppinstalls202609ExternalInstallHandler(async (c) => { throw new Error('Not implemented') }),
)
