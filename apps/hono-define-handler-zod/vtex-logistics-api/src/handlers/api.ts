import { Hono } from 'hono'
import {
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesHandler,
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTimeHandler,
  postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedHandler,
  getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedHandler,
  postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedHandler,
  getApiLogisticsPvtConfigurationDocksHandler,
  postApiLogisticsPvtConfigurationDocksHandler,
  getApiLogisticsPvtConfigurationDocksDockIdHandler,
  deleteApiLogisticsPvtConfigurationDocksDockIdHandler,
  postApiLogisticsPvtConfigurationDocksDockIdActivationHandler,
  postApiLogisticsPvtConfigurationDocksDockIdDeactivationHandler,
  postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateHandler,
  getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesHandler,
  getApiLogisticsPvtConfigurationGeoshapeHandler,
  putApiLogisticsPvtConfigurationGeoshapeHandler,
  getApiLogisticsPvtConfigurationGeoshapePolygonNameHandler,
  deleteApiLogisticsPvtConfigurationGeoshapePolygonNameHandler,
  getApiLogisticsPvtConfigurationHolidaysHandler,
  getApiLogisticsPvtConfigurationHolidaysHolidayIdHandler,
  putApiLogisticsPvtConfigurationHolidaysHolidayIdHandler,
  deleteApiLogisticsPvtConfigurationHolidaysHolidayIdHandler,
  getApiLogisticsPvtConfigurationPickuppointsHandler,
  getApiLogisticsPvtConfigurationPickuppointsSearchHandler,
  getApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler,
  putApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler,
  deleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler,
  getApiLogisticsPvtConfigurationWarehousesHandler,
  postApiLogisticsPvtConfigurationWarehousesHandler,
  getApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler,
  deleteApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler,
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationHandler,
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationHandler,
  getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedHandler,
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdHandler,
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdHandler,
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdHandler,
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsHandler,
  putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdHandler,
  postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferHandler,
  postApiLogisticsPvtInventoryReservationsHandler,
  getApiLogisticsPvtInventoryReservationsReservationIdHandler,
  postApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeHandler,
  postApiLogisticsPvtInventoryReservationsReservationIdCancelHandler,
  postApiLogisticsPvtInventoryReservationsReservationIdConfirmHandler,
  getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdHandler,
  getApiLogisticsPvtInventorySkusSkuIdHandler,
  putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdHandler,
  getApiLogisticsPvtShippingPoliciesHandler,
  postApiLogisticsPvtShippingPoliciesHandler,
  getApiLogisticsPvtShippingPoliciesIdHandler,
  putApiLogisticsPvtShippingPoliciesIdHandler,
  deleteApiLogisticsPvtShippingPoliciesIdHandler,
  postApiLogisticsPvtShippingCalculateHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTimeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    getApiLogisticsPvtConfigurationDocksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    postApiLogisticsPvtConfigurationDocksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    getApiLogisticsPvtConfigurationDocksDockIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    deleteApiLogisticsPvtConfigurationDocksDockIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    postApiLogisticsPvtConfigurationDocksDockIdActivationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    postApiLogisticsPvtConfigurationDocksDockIdDeactivationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    getApiLogisticsPvtConfigurationGeoshapeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    putApiLogisticsPvtConfigurationGeoshapeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    getApiLogisticsPvtConfigurationGeoshapePolygonNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    deleteApiLogisticsPvtConfigurationGeoshapePolygonNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    getApiLogisticsPvtConfigurationHolidaysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    getApiLogisticsPvtConfigurationHolidaysHolidayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    putApiLogisticsPvtConfigurationHolidaysHolidayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    deleteApiLogisticsPvtConfigurationHolidaysHolidayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    getApiLogisticsPvtConfigurationPickuppointsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    getApiLogisticsPvtConfigurationPickuppointsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    getApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    putApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    deleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    getApiLogisticsPvtConfigurationWarehousesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    postApiLogisticsPvtConfigurationWarehousesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    getApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    deleteApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    postApiLogisticsPvtInventoryReservationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    getApiLogisticsPvtInventoryReservationsReservationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    postApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    postApiLogisticsPvtInventoryReservationsReservationIdCancelHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    postApiLogisticsPvtInventoryReservationsReservationIdConfirmHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    getApiLogisticsPvtInventorySkusSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    getApiLogisticsPvtShippingPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    postApiLogisticsPvtShippingPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    getApiLogisticsPvtShippingPoliciesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    putApiLogisticsPvtShippingPoliciesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    deleteApiLogisticsPvtShippingPoliciesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    postApiLogisticsPvtShippingCalculateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
