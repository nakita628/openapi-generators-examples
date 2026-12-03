import { Hono } from 'hono'
import {
  postRecipeTotpDeviceImportHandler,
  putRecipeMultitenancyConnectionuridomainHandler,
  putRecipeMultitenancyConnectionuridomainV2Handler,
  postRecipeMultitenancyConnectionuridomainRemoveHandler,
  getRecipeMultitenancyConnectionuridomainListHandler,
  getRecipeMultitenancyConnectionuridomainListV2Handler,
  putRecipeMultitenancyAppHandler,
  putRecipeMultitenancyAppV2Handler,
  postRecipeMultitenancyAppRemoveHandler,
  getRecipeMultitenancyAppListHandler,
  getRecipeMultitenancyAppListV2Handler,
} from '../routes'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    postRecipeTotpDeviceImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    putRecipeMultitenancyConnectionuridomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    putRecipeMultitenancyConnectionuridomainV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    postRecipeMultitenancyConnectionuridomainRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    getRecipeMultitenancyConnectionuridomainListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    getRecipeMultitenancyConnectionuridomainListV2Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/multitenancy/app',
    putRecipeMultitenancyAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipe/multitenancy/app/v2',
    putRecipeMultitenancyAppV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recipe/multitenancy/app/remove',
    postRecipeMultitenancyAppRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/multitenancy/app/list',
    getRecipeMultitenancyAppListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    getRecipeMultitenancyAppListV2Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
