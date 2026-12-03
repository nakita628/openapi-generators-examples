import { Hono } from 'hono'
import {
  getApiAddonPvtGiftlistGetListIdHandler,
  getApiAddonPvtReviewGetProductRateProductIdHandler,
  postApiCatalogPvtAttachmentHandler,
  getApiCatalogPvtAttachmentAttachmentidHandler,
  putApiCatalogPvtAttachmentAttachmentidHandler,
  deleteApiCatalogPvtAttachmentAttachmentidHandler,
  getApiCatalogPvtAttachmentsHandler,
  postApiCatalogPvtBrandHandler,
  getApiCatalogPvtBrandBrandIdHandler,
  putApiCatalogPvtBrandBrandIdHandler,
  deleteApiCatalogPvtBrandBrandIdHandler,
  postApiCatalogPvtCategoryHandler,
  getApiCatalogPvtCategoryCategoryIdHandler,
  putApiCatalogPvtCategoryCategoryIdHandler,
  postApiCatalogPvtCollectionHandler,
  postApiCatalogPvtCollectionIndexHandler,
  getApiCatalogPvtCollectionInactiveHandler,
  getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler,
  getApiCatalogPvtCollectionCollectionIdHandler,
  putApiCatalogPvtCollectionCollectionIdHandler,
  deleteApiCatalogPvtCollectionCollectionIdHandler,
  postApiCatalogPvtCollectionCollectionIdPositionHandler,
  getApiCatalogPvtCollectionCollectionIdProductsHandler,
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler,
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler,
  getApiCatalogPvtCollectionCollectionIdSubcollectionHandler,
  postApiCatalogPvtProductHandler,
  getApiCatalogPvtProductProductIdHandler,
  putApiCatalogPvtProductProductIdHandler,
  getApiCatalogPvtProductProductIdSalespolicyHandler,
  postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler,
  deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler,
  getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler,
  postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler,
  deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler,
  getApiCatalogPvtProductProductIdSpecificationHandler,
  postApiCatalogPvtProductProductIdSpecificationHandler,
  deleteApiCatalogPvtProductProductIdSpecificationHandler,
  deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler,
  putApiCatalogPvtProductProductIdSpecificationvalueHandler,
  postApiCatalogPvtSkuattachmentHandler,
  deleteApiCatalogPvtSkuattachmentHandler,
  deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler,
  postApiCatalogPvtSkucomplementHandler,
  getApiCatalogPvtSkucomplementSkuComplementIdHandler,
  deleteApiCatalogPvtSkucomplementSkuComplementIdHandler,
  postApiCatalogPvtSkuserviceHandler,
  getApiCatalogPvtSkuserviceSkuServiceIdHandler,
  putApiCatalogPvtSkuserviceSkuServiceIdHandler,
  deleteApiCatalogPvtSkuserviceSkuServiceIdHandler,
  postApiCatalogPvtSkuservicetypeHandler,
  getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler,
  putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler,
  deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler,
  postApiCatalogPvtSkuservicetypeattachmentHandler,
  deleteApiCatalogPvtSkuservicetypeattachmentHandler,
  deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler,
  postApiCatalogPvtSkuservicevalueHandler,
  getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler,
  putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler,
  deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler,
  postApiCatalogPvtSpecificationHandler,
  getApiCatalogPvtSpecificationNonstructuredHandler,
  deleteApiCatalogPvtSpecificationNonstructuredHandler,
  getApiCatalogPvtSpecificationNonstructuredIdHandler,
  deleteApiCatalogPvtSpecificationNonstructuredIdHandler,
  getApiCatalogPvtSpecificationSpecificationIdHandler,
  putApiCatalogPvtSpecificationSpecificationIdHandler,
  postApiCatalogPvtSpecificationgroupHandler,
  putApiCatalogPvtSpecificationgroupGroupIdHandler,
  postApiCatalogPvtSpecificationvalueHandler,
  getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler,
  putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler,
  getApiCatalogPvtStockkeepingunitHandler,
  postApiCatalogPvtStockkeepingunitHandler,
  putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler,
  deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdHandler,
  getApiCatalogPvtStockkeepingunitSkuIdHandler,
  putApiCatalogPvtStockkeepingunitSkuIdHandler,
  getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler,
  getApiCatalogPvtStockkeepingunitSkuIdComplementHandler,
  getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler,
  getApiCatalogPvtStockkeepingunitSkuIdEanHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler,
  postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler,
  getApiCatalogPvtStockkeepingunitSkuIdFileHandler,
  postApiCatalogPvtStockkeepingunitSkuIdFileHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler,
  putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler,
  getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler,
  putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler,
  postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler,
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler,
  putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler,
  getApiCatalogPvtStockkeepingunitkitHandler,
  postApiCatalogPvtStockkeepingunitkitHandler,
  deleteApiCatalogPvtStockkeepingunitkitHandler,
  getApiCatalogPvtStockkeepingunitkitKitIdHandler,
  deleteApiCatalogPvtStockkeepingunitkitKitIdHandler,
  postApiCatalogPvtSubcollectionHandler,
  getApiCatalogPvtSubcollectionSubCollectionIdHandler,
  putApiCatalogPvtSubcollectionSubCollectionIdHandler,
  deleteApiCatalogPvtSubcollectionSubCollectionIdHandler,
  postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler,
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler,
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler,
  postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler,
  postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler,
  deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler,
  postApiCatalogPvtSupplierHandler,
  putApiCatalogPvtSupplierSupplierIdHandler,
  deleteApiCatalogPvtSupplierSupplierIdHandler,
  getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler,
  getApiCatalogSystemPubProductsVariationsProductIdHandler,
  getApiCatalogSystemPubSaleschannelSalesChannelIdHandler,
  postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler,
  getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler,
  getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler,
  getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler,
  getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler,
  getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler,
  getApiCatalogSystemPvtBrandListHandler,
  getApiCatalogSystemPvtBrandPagedlistHandler,
  getApiCatalogSystemPvtBrandBrandIdHandler,
  getApiCatalogSystemPvtCollectionSearchHandler,
  getApiCatalogSystemPvtCollectionSearchSearchTermsHandler,
  getApiCatalogSystemPvtCommercialconditionListHandler,
  getApiCatalogSystemPvtCommercialconditionCommercialConditionIdHandler,
  getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler,
  getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler,
  getApiCatalogSystemPvtProductsProductgetProductIdHandler,
  getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler,
  getApiCatalogSystemPvtProductsProductIdSpecificationHandler,
  postApiCatalogSystemPvtProductsProductIdSpecificationHandler,
  getApiCatalogSystemPvtSaleschannelListHandler,
  putApiCatalogSystemPvtSellerHandler,
  postApiCatalogSystemPvtSellerHandler,
  getApiCatalogSystemPvtSellerListHandler,
  getApiCatalogSystemPvtSellerSellerIdHandler,
  getApiCatalogSystemPvtSellersSellerIdHandler,
  postApiCatalogSystemPvtSkuAssociateattachmentsHandler,
  getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitidsHandler,
  getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler,
  postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler,
  postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler,
  postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler,
  getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler,
  putApiCatalogSystemPvtSpecificationFieldHandler,
  postApiCatalogSystemPvtSpecificationFieldHandler,
  putApiCatalogSystemPvtSpecificationFieldValueHandler,
  postApiCatalogSystemPvtSpecificationFieldValueHandler,
  getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler,
  getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/addon/pvt/giftlist/get/:listId',
    getApiAddonPvtGiftlistGetListIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/addon/pvt/review/GetProductRate/:productId',
    getApiAddonPvtReviewGetProductRateProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/attachment',
    postApiCatalogPvtAttachmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/attachment/:attachmentid',
    getApiCatalogPvtAttachmentAttachmentidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/attachment/:attachmentid',
    putApiCatalogPvtAttachmentAttachmentidHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/attachment/:attachmentid',
    deleteApiCatalogPvtAttachmentAttachmentidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/attachments',
    getApiCatalogPvtAttachmentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/brand',
    postApiCatalogPvtBrandHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/brand/:brandId',
    getApiCatalogPvtBrandBrandIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/brand/:brandId',
    putApiCatalogPvtBrandBrandIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/brand/:brandId',
    deleteApiCatalogPvtBrandBrandIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/category',
    postApiCatalogPvtCategoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/category/:categoryId',
    getApiCatalogPvtCategoryCategoryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/category/:categoryId',
    putApiCatalogPvtCategoryCategoryIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/collection',
    postApiCatalogPvtCollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/collection/',
    postApiCatalogPvtCollectionIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/collection/inactive',
    getApiCatalogPvtCollectionInactiveHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    getApiCatalogPvtCollectionStockkeepingunitImportfileexampleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId',
    getApiCatalogPvtCollectionCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/collection/:collectionId',
    putApiCatalogPvtCollectionCollectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/collection/:collectionId',
    deleteApiCatalogPvtCollectionCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/position',
    postApiCatalogPvtCollectionCollectionIdPositionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/products',
    getApiCatalogPvtCollectionCollectionIdProductsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importexclude',
    postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/collection/:collectionId/stockkeepingunit/importinsert',
    postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/collection/:collectionId/subcollection',
    getApiCatalogPvtCollectionCollectionIdSubcollectionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/product',
    postApiCatalogPvtProductHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/product/:productId',
    getApiCatalogPvtProductProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/product/:productId',
    putApiCatalogPvtProductProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/product/:productId/salespolicy',
    getApiCatalogPvtProductProductIdSalespolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    postApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/product/:productId/salespolicy/:tradepolicyId',
    deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/product/:productId/similarcategory/',
    getApiCatalogPvtProductProductIdSimilarcategoryIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    postApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/product/:productId/similarcategory/:categoryId',
    deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/product/:productId/specification',
    getApiCatalogPvtProductProductIdSpecificationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/product/:productId/specification',
    postApiCatalogPvtProductProductIdSpecificationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification',
    deleteApiCatalogPvtProductProductIdSpecificationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/product/:productId/specification/:specificationId',
    deleteApiCatalogPvtProductProductIdSpecificationSpecificationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/catalog/pvt/product/:productId/specificationvalue',
    putApiCatalogPvtProductProductIdSpecificationvalueHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/skuattachment',
    postApiCatalogPvtSkuattachmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuattachment',
    deleteApiCatalogPvtSkuattachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuattachment/:skuAttachmentAssociationId',
    deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/skucomplement',
    postApiCatalogPvtSkucomplementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    getApiCatalogPvtSkucomplementSkuComplementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skucomplement/:skuComplementId',
    deleteApiCatalogPvtSkucomplementSkuComplementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/skuservice',
    postApiCatalogPvtSkuserviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    getApiCatalogPvtSkuserviceSkuServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    putApiCatalogPvtSkuserviceSkuServiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuservice/:skuServiceId',
    deleteApiCatalogPvtSkuserviceSkuServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/skuservicetype',
    postApiCatalogPvtSkuservicetypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    getApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    putApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuservicetype/:skuServiceTypeId',
    deleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/skuservicetypeattachment',
    postApiCatalogPvtSkuservicetypeattachmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment',
    deleteApiCatalogPvtSkuservicetypeattachmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/skuservicetypeattachment/:skuServiceTypeAttachmentId',
    deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/skuservicevalue',
    postApiCatalogPvtSkuservicevalueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    getApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    putApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/skuservicevalue/:skuServiceValueId',
    deleteApiCatalogPvtSkuservicevalueSkuServiceValueIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/specification',
    postApiCatalogPvtSpecificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured',
    getApiCatalogPvtSpecificationNonstructuredHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured',
    deleteApiCatalogPvtSpecificationNonstructuredHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    getApiCatalogPvtSpecificationNonstructuredIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/specification/nonstructured/:Id',
    deleteApiCatalogPvtSpecificationNonstructuredIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/specification/:specificationId',
    getApiCatalogPvtSpecificationSpecificationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/specification/:specificationId',
    putApiCatalogPvtSpecificationSpecificationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/specificationgroup',
    postApiCatalogPvtSpecificationgroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/specificationgroup/:groupId',
    putApiCatalogPvtSpecificationgroupGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/specificationvalue',
    postApiCatalogPvtSpecificationvalueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    getApiCatalogPvtSpecificationvalueSpecificationValueIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/catalog/pvt/specificationvalue/:specificationValueId',
    putApiCatalogPvtSpecificationvalueSpecificationValueIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit',
    getApiCatalogPvtStockkeepingunitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit',
    postApiCatalogPvtStockkeepingunitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/copy/:skuIdfrom/:skuIdto/file/',
    putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/disassociate/:skuId/file/:skuFileId',
    deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    getApiCatalogPvtStockkeepingunitSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId',
    putApiCatalogPvtStockkeepingunitSkuIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/attachment',
    getApiCatalogPvtStockkeepingunitSkuIdAttachmentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement',
    getApiCatalogPvtStockkeepingunitSkuIdComplementHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/complement/:complementTypeId',
    getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    getApiCatalogPvtStockkeepingunitSkuIdEanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean',
    deleteApiCatalogPvtStockkeepingunitSkuIdEanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    postApiCatalogPvtStockkeepingunitSkuIdEanEanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/ean/:ean',
    deleteApiCatalogPvtStockkeepingunitSkuIdEanEanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    getApiCatalogPvtStockkeepingunitSkuIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    postApiCatalogPvtStockkeepingunitSkuIdFileHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file',
    deleteApiCatalogPvtStockkeepingunitSkuIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/file/:skuFileId',
    deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    getApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    putApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    postApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification',
    deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specification/:specificationId',
    deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/catalog/pvt/stockkeepingunit/:skuId/specificationvalue',
    putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit',
    getApiCatalogPvtStockkeepingunitkitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/stockkeepingunitkit',
    postApiCatalogPvtStockkeepingunitkitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit',
    deleteApiCatalogPvtStockkeepingunitkitHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    getApiCatalogPvtStockkeepingunitkitKitIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/stockkeepingunitkit/:kitId',
    deleteApiCatalogPvtStockkeepingunitkitKitIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/subcollection',
    postApiCatalogPvtSubcollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    getApiCatalogPvtSubcollectionSubCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    putApiCatalogPvtSubcollectionSubCollectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId',
    deleteApiCatalogPvtSubcollectionSubCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand',
    postApiCatalogPvtSubcollectionSubCollectionIdBrandHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:brandId',
    deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/brand/:categoryId',
    deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/category',
    postApiCatalogPvtSubcollectionSubCollectionIdCategoryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit',
    postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/catalog/pvt/subcollection/:subCollectionId/stockkeepingunit/:skuId',
    deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog/pvt/supplier',
    postApiCatalogPvtSupplierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog/pvt/supplier/:supplierId',
    putApiCatalogPvtSupplierSupplierIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/catalog/pvt/supplier/:supplierId',
    deleteApiCatalogPvtSupplierSupplierIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/category/tree/:categoryLevels',
    getApiCatalogSystemPubCategoryTreeCategoryLevelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/products/variations/:productId',
    getApiCatalogSystemPubProductsVariationsProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/saleschannel/:salesChannelId',
    getApiCatalogSystemPubSaleschannelSalesChannelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
    postApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/specification/field/listByCategoryId/:categoryId',
    getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/:categoryId',
    getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/specification/fieldGet/:fieldId',
    getApiCatalogSystemPubSpecificationFieldGetFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/specification/fieldvalue/:fieldId',
    getApiCatalogSystemPubSpecificationFieldvalueFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/specification/groupGet/:groupId',
    getApiCatalogSystemPubSpecificationGroupGetGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/brand/list',
    getApiCatalogSystemPvtBrandListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/brand/pagedlist',
    getApiCatalogSystemPvtBrandPagedlistHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/brand/:brandId',
    getApiCatalogSystemPvtBrandBrandIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/collection/search',
    getApiCatalogSystemPvtCollectionSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/collection/search/:searchTerms',
    getApiCatalogSystemPvtCollectionSearchSearchTermsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/list',
    getApiCatalogSystemPvtCommercialconditionListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/commercialcondition/:commercialConditionId',
    getApiCatalogSystemPvtCommercialconditionCommercialConditionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/products/GetIndexedInfo/:productId',
    getApiCatalogSystemPvtProductsGetIndexedInfoProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/products/GetProductAndSkuIds',
    getApiCatalogSystemPvtProductsGetProductAndSkuIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/products/productget/:productId',
    getApiCatalogSystemPvtProductsProductgetProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/products/productgetbyrefid/:refId',
    getApiCatalogSystemPvtProductsProductgetbyrefidRefIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/products/:productId/specification',
    getApiCatalogSystemPvtProductsProductIdSpecificationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pvt/products/:productId/specification',
    postApiCatalogSystemPvtProductsProductIdSpecificationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/saleschannel/list',
    getApiCatalogSystemPvtSaleschannelListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog_system/pvt/seller',
    putApiCatalogSystemPvtSellerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pvt/seller',
    postApiCatalogSystemPvtSellerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/seller/list',
    getApiCatalogSystemPvtSellerListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/seller/:sellerId',
    getApiCatalogSystemPvtSellerSellerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/sellers/:sellerId',
    getApiCatalogSystemPvtSellersSellerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pvt/sku/associateattachments',
    postApiCatalogSystemPvtSkuAssociateattachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/sku/complements/:parentSkuId/:type',
    getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/:productId',
    getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/:alternateId',
    getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/:ean',
    getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/:skuId',
    getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/:refId',
    getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitids',
    getApiCatalogSystemPvtSkuStockkeepingunitidsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
    getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:sellerId/:sellerSkuId',
    postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog_system/pvt/skuseller/changenotification/:skuId',
    postApiCatalogSystemPvtSkusellerChangenotificationSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog_system/pvt/skuseller/remove/:sellerId/:sellerSkuId',
    postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/skuseller/:sellerId/:sellerSkuId',
    getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog_system/pvt/specification/field',
    putApiCatalogSystemPvtSpecificationFieldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pvt/specification/field',
    postApiCatalogSystemPvtSpecificationFieldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog_system/pvt/specification/fieldValue',
    putApiCatalogSystemPvtSpecificationFieldValueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog_system/pvt/specification/fieldValue',
    postApiCatalogSystemPvtSpecificationFieldValueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pvt/specification/fieldValue/:fieldValueId',
    getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pvt/specification/groupbycategory/:categoryId',
    getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
