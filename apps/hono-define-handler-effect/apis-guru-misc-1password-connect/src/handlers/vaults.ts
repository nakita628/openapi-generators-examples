import { Hono } from 'hono'
import {
  getVaultsHandler,
  getVaultsVaultUuidHandler,
  getVaultsVaultUuidItemsHandler,
  postVaultsVaultUuidItemsHandler,
  getVaultsVaultUuidItemsItemUuidHandler,
  putVaultsVaultUuidItemsItemUuidHandler,
  deleteVaultsVaultUuidItemsItemUuidHandler,
  patchVaultsVaultUuidItemsItemUuidHandler,
  getVaultsVaultUuidItemsItemUuidFilesHandler,
  getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler,
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler,
} from '../routes'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    getVaultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid',
    getVaultsVaultUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid/items',
    getVaultsVaultUuidItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vaults/:vaultUuid/items',
    postVaultsVaultUuidItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    getVaultsVaultUuidItemsItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    putVaultsVaultUuidItemsItemUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    deleteVaultsVaultUuidItemsItemUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    patchVaultsVaultUuidItemsItemUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    getVaultsVaultUuidItemsItemUuidFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
