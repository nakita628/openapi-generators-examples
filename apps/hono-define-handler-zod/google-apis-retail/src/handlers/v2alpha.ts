import { Hono } from 'hono'
import {
  postV2alphaAttributesConfigAddCatalogAttributeHandler,
  postV2alphaAttributesConfigBatchRemoveCatalogAttributesHandler,
  postV2alphaAttributesConfigRemoveCatalogAttributeHandler,
  postV2alphaAttributesConfigReplaceCatalogAttributeHandler,
  getV2alphaCatalogCompleteQueryHandler,
  getV2alphaCatalogGetDefaultBranchHandler,
  postV2alphaCatalogSetDefaultBranchHandler,
  getV2alphaNameHandler,
  postV2alphaNameHandler,
  deleteV2alphaNameHandler,
  patchV2alphaNameHandler,
  getV2alphaNameOperationsHandler,
  postV2alphaNamePauseHandler,
  postV2alphaNameResumeHandler,
  postV2alphaNameSetInventoryHandler,
  postV2alphaNameTuneHandler,
  getV2alphaParentCatalogsHandler,
  postV2alphaParentCompletionDataImportHandler,
  getV2alphaParentControlsHandler,
  postV2alphaParentControlsHandler,
  getV2alphaParentMerchantCenterAccountLinksHandler,
  getV2alphaParentModelsHandler,
  postV2alphaParentModelsHandler,
  getV2alphaParentProductsHandler,
  postV2alphaParentProductsHandler,
  postV2alphaParentProductsImportHandler,
  postV2alphaParentProductsPurgeHandler,
  getV2alphaParentServingConfigsHandler,
  postV2alphaParentServingConfigsHandler,
  getV2alphaParentUserEventsCollectHandler,
  postV2alphaParentUserEventsImportHandler,
  postV2alphaParentUserEventsPurgeHandler,
  postV2alphaParentUserEventsRejoinHandler,
  postV2alphaParentUserEventsWriteHandler,
  postV2alphaPlacementPredictHandler,
  postV2alphaPlacementSearchHandler,
  postV2alphaProductAddFulfillmentPlacesHandler,
  postV2alphaProductAddLocalInventoriesHandler,
  postV2alphaProductRemoveFulfillmentPlacesHandler,
  postV2alphaProductRemoveLocalInventoriesHandler,
  postV2alphaServingConfigAddControlHandler,
  postV2alphaServingConfigRemoveControlHandler,
} from '../routes'

export const v2alphaHandler = new Hono()
  .post(
    '/v2alpha/:attributesConfig:addCatalogAttribute',
    postV2alphaAttributesConfigAddCatalogAttributeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:attributesConfig:batchRemoveCatalogAttributes',
    postV2alphaAttributesConfigBatchRemoveCatalogAttributesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2alpha/:attributesConfig:removeCatalogAttribute',
    postV2alphaAttributesConfigRemoveCatalogAttributeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2alpha/:attributesConfig:replaceCatalogAttribute',
    postV2alphaAttributesConfigReplaceCatalogAttributeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2alpha/:catalog:completeQuery',
    getV2alphaCatalogCompleteQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:catalog:getDefaultBranch',
    getV2alphaCatalogGetDefaultBranchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:catalog:setDefaultBranch',
    postV2alphaCatalogSetDefaultBranchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:name',
    getV2alphaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:name',
    postV2alphaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2alpha/:name',
    deleteV2alphaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2alpha/:name',
    patchV2alphaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:name/operations',
    getV2alphaNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:name:pause',
    postV2alphaNamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:name:resume',
    postV2alphaNameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:name:setInventory',
    postV2alphaNameSetInventoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:name:tune',
    postV2alphaNameTuneHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/catalogs',
    getV2alphaParentCatalogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/completionData:import',
    postV2alphaParentCompletionDataImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/controls',
    getV2alphaParentControlsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/controls',
    postV2alphaParentControlsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/merchantCenterAccountLinks',
    getV2alphaParentMerchantCenterAccountLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/models',
    getV2alphaParentModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/models',
    postV2alphaParentModelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/products',
    getV2alphaParentProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/products',
    postV2alphaParentProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/products:import',
    postV2alphaParentProductsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/products:purge',
    postV2alphaParentProductsPurgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/servingConfigs',
    getV2alphaParentServingConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/servingConfigs',
    postV2alphaParentServingConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha/:parent/userEvents:collect',
    getV2alphaParentUserEventsCollectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/userEvents:import',
    postV2alphaParentUserEventsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/userEvents:purge',
    postV2alphaParentUserEventsPurgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/userEvents:rejoin',
    postV2alphaParentUserEventsRejoinHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:parent/userEvents:write',
    postV2alphaParentUserEventsWriteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:placement:predict',
    postV2alphaPlacementPredictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:placement:search',
    postV2alphaPlacementSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:product:addFulfillmentPlaces',
    postV2alphaProductAddFulfillmentPlacesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:product:addLocalInventories',
    postV2alphaProductAddLocalInventoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:product:removeFulfillmentPlaces',
    postV2alphaProductRemoveFulfillmentPlacesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:product:removeLocalInventories',
    postV2alphaProductRemoveLocalInventoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:servingConfig:addControl',
    postV2alphaServingConfigAddControlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha/:servingConfig:removeControl',
    postV2alphaServingConfigRemoveControlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
