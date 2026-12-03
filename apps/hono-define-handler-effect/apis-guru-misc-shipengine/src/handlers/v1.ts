import { Hono } from 'hono'
import {
  putV1AddressesRecognizeHandler,
  postV1AddressesValidateHandler,
  getV1BatchesHandler,
  postV1BatchesHandler,
  getV1BatchesExternalBatchIdExternalBatchIdHandler,
  getV1BatchesBatchIdHandler,
  putV1BatchesBatchIdHandler,
  deleteV1BatchesBatchIdHandler,
  postV1BatchesBatchIdAddHandler,
  getV1BatchesBatchIdErrorsHandler,
  postV1BatchesBatchIdProcessLabelsHandler,
  postV1BatchesBatchIdRemoveHandler,
  getV1CarriersHandler,
  getV1CarriersCarrierIdHandler,
  putV1CarriersCarrierIdAddFundsHandler,
  getV1CarriersCarrierIdOptionsHandler,
  getV1CarriersCarrierIdPackagesHandler,
  getV1CarriersCarrierIdServicesHandler,
  postV1ConnectionsCarriersCarrierNameHandler,
  deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler,
  getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler,
  putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler,
  postV1ConnectionsInsuranceShipsuranceHandler,
  deleteV1ConnectionsInsuranceShipsuranceHandler,
  getV1DownloadsDirSubdirFilenameHandler,
  getV1EnvironmentWebhooksHandler,
  postV1EnvironmentWebhooksHandler,
  getV1EnvironmentWebhooksWebhookIdHandler,
  putV1EnvironmentWebhooksWebhookIdHandler,
  deleteV1EnvironmentWebhooksWebhookIdHandler,
  patchV1InsuranceShipsuranceAddFundsHandler,
  getV1InsuranceShipsuranceBalanceHandler,
  getV1LabelsHandler,
  postV1LabelsHandler,
  getV1LabelsExternalShipmentIdExternalShipmentIdHandler,
  postV1LabelsRatesRateIdHandler,
  postV1LabelsShipmentShipmentIdHandler,
  getV1LabelsLabelIdHandler,
  postV1LabelsLabelIdReturnHandler,
  getV1LabelsLabelIdTrackHandler,
  putV1LabelsLabelIdVoidHandler,
  getV1ManifestsHandler,
  postV1ManifestsHandler,
  getV1ManifestsRequestsManifestRequestIdHandler,
  getV1ManifestsManifestIdHandler,
  getV1PackagesHandler,
  postV1PackagesHandler,
  getV1PackagesPackageIdHandler,
  putV1PackagesPackageIdHandler,
  deleteV1PackagesPackageIdHandler,
  getV1PickupsHandler,
  postV1PickupsHandler,
  getV1PickupsPickupIdHandler,
  deleteV1PickupsPickupIdHandler,
  postV1RatesHandler,
  postV1RatesBulkHandler,
  postV1RatesEstimateHandler,
  getV1RatesRateIdHandler,
  postV1ServicePointsListHandler,
  getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler,
  getV1ShipmentsHandler,
  postV1ShipmentsHandler,
  getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler,
  putV1ShipmentsRecognizeHandler,
  getV1ShipmentsShipmentIdHandler,
  putV1ShipmentsShipmentIdHandler,
  putV1ShipmentsShipmentIdCancelHandler,
  getV1ShipmentsShipmentIdRatesHandler,
  postV1ShipmentsShipmentIdTagsTagNameHandler,
  deleteV1ShipmentsShipmentIdTagsTagNameHandler,
  getV1TagsHandler,
  postV1TagsTagNameHandler,
  deleteV1TagsTagNameHandler,
  putV1TagsTagNameNewTagNameHandler,
  postV1TokensEphemeralHandler,
  getV1TrackingHandler,
  postV1TrackingStartHandler,
  postV1TrackingStopHandler,
  getV1WarehousesHandler,
  postV1WarehousesHandler,
  getV1WarehousesWarehouseIdHandler,
  putV1WarehousesWarehouseIdHandler,
  deleteV1WarehousesWarehouseIdHandler,
  putV1WarehousesWarehouseIdSettingsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .put(
    '/v1/addresses/recognize',
    putV1AddressesRecognizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/addresses/validate',
    postV1AddressesValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches',
    getV1BatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches',
    postV1BatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    getV1BatchesExternalBatchIdExternalBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batch_id',
    getV1BatchesBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/batches/:batch_id',
    putV1BatchesBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/batches/:batch_id',
    deleteV1BatchesBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batch_id/add',
    postV1BatchesBatchIdAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/batches/:batch_id/errors',
    getV1BatchesBatchIdErrorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    postV1BatchesBatchIdProcessLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/batches/:batch_id/remove',
    postV1BatchesBatchIdRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/carriers',
    getV1CarriersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/carriers/:carrier_id',
    getV1CarriersCarrierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    putV1CarriersCarrierIdAddFundsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    getV1CarriersCarrierIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    getV1CarriersCarrierIdPackagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    getV1CarriersCarrierIdServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    postV1ConnectionsCarriersCarrierNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    deleteV1ConnectionsCarriersCarrierNameCarrierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    getV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    putV1ConnectionsCarriersCarrierNameCarrierIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections/insurance/shipsurance',
    postV1ConnectionsInsuranceShipsuranceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connections/insurance/shipsurance',
    deleteV1ConnectionsInsuranceShipsuranceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/downloads/:dir/:subdir/:filename',
    getV1DownloadsDirSubdirFilenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environment/webhooks',
    getV1EnvironmentWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/environment/webhooks',
    postV1EnvironmentWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environment/webhooks/:webhook_id',
    getV1EnvironmentWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    putV1EnvironmentWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    deleteV1EnvironmentWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/insurance/shipsurance/add_funds',
    patchV1InsuranceShipsuranceAddFundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/insurance/shipsurance/balance',
    getV1InsuranceShipsuranceBalanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/labels',
    getV1LabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/labels',
    postV1LabelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    getV1LabelsExternalShipmentIdExternalShipmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/labels/rates/:rate_id',
    postV1LabelsRatesRateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    postV1LabelsShipmentShipmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/labels/:label_id',
    getV1LabelsLabelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/labels/:label_id/return',
    postV1LabelsLabelIdReturnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/labels/:label_id/track',
    getV1LabelsLabelIdTrackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/labels/:label_id/void',
    putV1LabelsLabelIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/manifests',
    getV1ManifestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/manifests',
    postV1ManifestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    getV1ManifestsRequestsManifestRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/manifests/:manifest_id',
    getV1ManifestsManifestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/packages',
    getV1PackagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/packages',
    postV1PackagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/packages/:package_id',
    getV1PackagesPackageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/packages/:package_id',
    putV1PackagesPackageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/packages/:package_id',
    deleteV1PackagesPackageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pickups',
    getV1PickupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/pickups',
    postV1PickupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pickups/:pickup_id',
    getV1PickupsPickupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/pickups/:pickup_id',
    deleteV1PickupsPickupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rates',
    postV1RatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rates/bulk',
    postV1RatesBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rates/estimate',
    postV1RatesEstimateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rates/:rate_id',
    getV1RatesRateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/service_points/list',
    postV1ServicePointsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    getV1ServicePointsCarrierCodeCountryCodeServicePointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipments',
    getV1ShipmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/shipments',
    postV1ShipmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    getV1ShipmentsExternalShipmentIdExternalShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/shipments/recognize',
    putV1ShipmentsRecognizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipments/:shipment_id',
    getV1ShipmentsShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/shipments/:shipment_id',
    putV1ShipmentsShipmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    putV1ShipmentsShipmentIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    getV1ShipmentsShipmentIdRatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    postV1ShipmentsShipmentIdTagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    deleteV1ShipmentsShipmentIdTagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags',
    getV1TagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:tag_name',
    postV1TagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:tag_name',
    deleteV1TagsTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    putV1TagsTagNameNewTagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tokens/ephemeral',
    postV1TokensEphemeralHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tracking',
    getV1TrackingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tracking/start',
    postV1TrackingStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tracking/stop',
    postV1TrackingStopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouses',
    getV1WarehousesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/warehouses',
    postV1WarehousesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/warehouses/:warehouse_id',
    getV1WarehousesWarehouseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    putV1WarehousesWarehouseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    deleteV1WarehousesWarehouseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    putV1WarehousesWarehouseIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
