import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AddBlockedDeliveryWindowsParams,
      headers: ApiModel.AddBlockedDeliveryWindowsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Scheduled Delivery'],
        summary: 'Add blocked delivery windows',
        description:
          "Adds blocked delivery windows for your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
        operationId: 'AddBlockedDeliveryWindows',
      },
    },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveBlockedDeliveryWindowsParams,
      headers: ApiModel.RetrieveBlockedDeliveryWindowsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Scheduled Delivery'],
        summary: 'Retrieve blocked delivery windows',
        description:
          "Lists all blocked delivery windows of your store's shipping policies, searching by carrier ID.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.",
        operationId: 'RetrieveBlockedDeliveryWindows',
      },
    },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RemoveBlockedDeliveryWindowsParams,
      headers: ApiModel.RemoveBlockedDeliveryWindowsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Scheduled Delivery'],
        summary: 'Remove blocked delivery windows',
        description:
          "Removes the blocked delivery windows set to your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
        operationId: 'RemoveBlockedDeliveryWindows',
      },
    },
  )
  .get('/api/logistics/pvt/configuration/docks', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.AllDocksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Docks'],
      summary: 'List all  docks',
      description: 'Informs a list of all docks.',
      operationId: 'AllDocks',
    },
  })
  .post('/api/logistics/pvt/configuration/docks', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateUpdateDockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Docks'],
      summary: 'Create/update dock',
      description: 'Creates or updates docks to be used in your logistic operation.',
      operationId: 'Create/UpdateDock',
    },
  })
  .get('/api/logistics/pvt/configuration/docks/:dockId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DockByIdParams,
    headers: ApiModel.DockByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Docks'],
      summary: 'List dock by ID',
      description: "Informs a given dock's information, searching by dock ID.",
      operationId: 'DockById',
    },
  })
  .delete('/api/logistics/pvt/configuration/docks/:dockId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DockParams,
    headers: ApiModel.DockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Docks'],
      summary: 'Delete dock',
      description: 'Deletes dock by dock ID.',
      operationId: 'Dock',
    },
  })
  .post('/api/logistics/pvt/configuration/docks/:dockId/activation', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ActivateDockParams,
    headers: ApiModel.ActivateDockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Docks'],
      summary: 'Activate dock',
      description: 'Activates dock through dock ID.',
      operationId: 'ActivateDock',
    },
  })
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeactivateDockParams,
      headers: ApiModel.DeactivateDockHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Docks'],
        summary: 'Deactivate dock',
        description: 'Deactivate dock by dock ID',
        operationId: 'DeactivateDock',
      },
    },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateUpdateFreightValuesParams,
      headers: ApiModel.CreateUpdateFreightValuesHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Freight Values'],
        summary: 'Create/update freight values',
        description:
          "Creates or updates the freight values of your store's carriers. Learn more in [Shipping rate template](https://help.vtex.com/en/tutorial/planilha-de-frete--tutorials_127#).",
        operationId: 'Create/UpdateFreightValues',
      },
    },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.FreightValuesParams,
      headers: ApiModel.FreightValuesHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Freight Values'],
        summary: 'List freight values',
        description:
          "Lists freight values apointed to your store's carriers, searching by carrier ID and postal code (`cep`).",
        operationId: 'FreightValues',
      },
    },
  )
  .get('/api/logistics/pvt/configuration/geoshape', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PagedPolygonsQuery,
    headers: ApiModel.PagedPolygonsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Polygons'],
      summary: 'List paged polygons',
      description: 'Lists stored polygons.',
      operationId: 'PagedPolygons',
    },
  })
  .put('/api/logistics/pvt/configuration/geoshape', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateUpdatePolygonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Polygons'],
      summary: 'Create/update polygon',
      description:
        "Creates or updates your store's polygons by geoshape coordinates and polygon name.",
      operationId: 'CreateUpdatePolygon',
    },
  })
  .get('/api/logistics/pvt/configuration/geoshape/:polygonName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PolygonbyIdParams,
    headers: ApiModel.PolygonbyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Polygons'],
      summary: 'List polygon by ID',
      description: "Lists your store's polygons by searching through polygon name",
      operationId: 'PolygonbyId',
    },
  })
  .delete('/api/logistics/pvt/configuration/geoshape/:polygonName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeletePolygonParams,
    headers: ApiModel.DeletePolygonHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Polygons'],
      summary: 'Delete polygon',
      description: 'Deletes polygon set up in your store, by polygon name.',
      operationId: 'DeletePolygon',
    },
  })
  .get('/api/logistics/pvt/configuration/holidays', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.AllHolidaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Holidays'],
      summary: 'List all holidays',
      description: 'Lists information of all holidays.',
      operationId: 'AllHolidays',
    },
  })
  .get('/api/logistics/pvt/configuration/holidays/:holidayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.HolidayByIdParams,
    headers: ApiModel.HolidayByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Holidays'],
      summary: 'List holiday by ID',
      description: "Lists holiday's information by holiday ID.",
      operationId: 'HolidayById',
    },
  })
  .put('/api/logistics/pvt/configuration/holidays/:holidayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUpdateHolidayParams,
    headers: ApiModel.CreateUpdateHolidayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Holidays'],
      summary: 'Create/update holiday',
      description: 'Creates or updates holidays through holiday ID.',
      operationId: 'Create/UpdateHoliday',
    },
  })
  .delete('/api/logistics/pvt/configuration/holidays/:holidayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.HolidayParams,
    headers: ApiModel.HolidayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Holidays'],
      summary: 'Delete holiday',
      description: 'Deletes given holidays set up in your store.',
      operationId: 'Holiday',
    },
  })
  .get('/api/logistics/pvt/configuration/pickuppoints', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ListAllPickupPpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pickup points'],
      summary: 'List all pickup points',
      description: "Lists all of your store's pickup points.",
      operationId: 'ListAllPickupPpoints',
    },
  })
  .get('/api/logistics/pvt/configuration/pickuppoints/_search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetpagedQuery,
    headers: ApiModel.GetpagedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Pickup points'],
      summary: 'List paged Pickup Points',
      description: 'Lists paged pickup points in your store.',
      operationId: 'Getpaged',
    },
  })
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetByIdParams,
      headers: ApiModel.GetByIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Pickup points'],
        summary: 'List Pickup Point By ID',
        description: "Lists your store's pickup points while searching by ID.",
        operationId: 'GetById',
      },
    },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateUpdatePickupPointParams,
      headers: ApiModel.CreateUpdatePickupPointHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Pickup points'],
        summary: 'Create/Update Pickup Point',
        description:
          'Creates or updates [pickup points](https://help.vtex.com/en/subcategory/pickup-points--1c5Btie9ou2Gg2iUo0ggqM#) in your store by Pickup Point ID.',
        operationId: 'CreateUpdatePickupPoint',
      },
    },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteParams,
      headers: ApiModel.DeleteHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Pickup points'],
        summary: 'Delete Pickup Point',
        description: 'Deletes a given pickup point for your store, by pickup point ID.',
        operationId: 'Delete',
      },
    },
  )
  .get('/api/logistics/pvt/configuration/warehouses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.AllWarehousesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Warehouses'],
      summary: 'List all warehouses',
      description: 'Lists information about all warehouses set up in your store.',
      operationId: 'AllWarehouses',
    },
  })
  .post('/api/logistics/pvt/configuration/warehouses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateUpdateWarehouseHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Warehouses'],
      summary: 'Create/update warehouse',
      description: "Creates or updates your store's warehouses",
      operationId: 'Create/UpdateWarehouse',
    },
  })
  .get('/api/logistics/pvt/configuration/warehouses/:warehouseId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.WarehouseByIdParams,
    headers: ApiModel.WarehouseByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Warehouses'],
      summary: 'List warehouse by ID',
      description: 'Lists the information of a given warehouse, searching by warehouse ID.',
      operationId: 'WarehouseById',
    },
  })
  .delete('/api/logistics/pvt/configuration/warehouses/:warehouseId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RemoveWarehouseParams,
    headers: ApiModel.RemoveWarehouseHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Warehouses'],
      summary: 'Remove warehouse',
      description: 'Deletes given warehouse by warehouse ID.',
      operationId: 'RemoveWarehouse',
    },
  })
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ActivateWarehouseParams,
      headers: ApiModel.ActivateWarehouseHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Warehouses'],
        summary: 'Activate warehouse',
        description: 'Activates a given warehouse, by warehouse ID.',
        operationId: 'ActivateWarehouse',
      },
    },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeactivateWarehouseParams,
      headers: ApiModel.DeactivateWarehouseHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Warehouses'],
        summary: 'Deactivate warehouse',
        description: 'Deactivates a given warehouse by warehouse ID.',
        operationId: 'DeactivateWarehouse',
      },
    },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetinventorywithdispatchedreservationsParams,
      headers: ApiModel.GetinventorywithdispatchedreservationsHeaders,
      response: { 200: ApiModel.GetinventorywithdispatchedreservationsResponse200 },
      detail: {
        tags: ['Inventory'],
        summary: 'List inventory with dispatched reservations',
        description:
          'Lists inventory with dispatched reservations. When the number of active reservations is more than 2000 the return is an error with status code 400 (BadRequest) and the message: Too many active reservations.',
        operationId: 'Getinventorywithdispatchedreservations',
      },
    },
  )
  .get('/api/logistics/pvt/inventory/items/:itemId/docks/:dockId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.InventoryperdockParams,
    headers: ApiModel.InventoryperdockHeaders,
    response: { 200: ApiModel.InventoryperdockResponse200 },
    detail: {
      tags: ['Inventory'],
      summary: 'List inventory per dock',
      description: 'Lists inventory information per dock set up in your store.',
      operationId: 'Inventoryperdock',
    },
  })
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/docks/:dockId/warehouses/:warehouseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.InventoryperdockandwarehouseParams,
      headers: ApiModel.InventoryperdockandwarehouseHeaders,
      response: { 200: ApiModel.InventoryperdockandwarehouseResponse200 },
      detail: {
        tags: ['Inventory'],
        summary: 'List inventory per dock and warehouse',
        description: 'Lists information of inventory per dock and warehouse.',
        operationId: 'Inventoryperdockandwarehouse',
      },
    },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.InventoryperwarehouseParams,
      headers: ApiModel.InventoryperwarehouseHeaders,
      response: { 200: ApiModel.InventoryperwarehouseResponse200 },
      detail: {
        tags: ['Inventory'],
        summary: 'List inventory per warehouse',
        description: 'Lists inventory information per warehouse on your store.',
        operationId: 'Inventoryperwarehouse',
      },
    },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/supplyLots',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetSupplyLotsParams,
      headers: ApiModel.GetSupplyLotsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Inventory'],
        summary: 'List supply lots',
        description: 'Returns a list of the supply lots of an SKU in a specific warehouse.',
        operationId: 'GetSupplyLots',
      },
    },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SaveSupplyLotParams,
      headers: ApiModel.SaveSupplyLotHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Inventory'],
        summary: 'Save supply lot',
        description:
          'Creates a new Supply Lot. A Supply Lot lets the store sell products that are not currently available in stock but whose arrival is already scheduled.\n\nCheck out our [documentation](https://help.vtex.com/en/tutorial/setting-up-future-inventory--UMSGjooqRfkRbeoh94kS4) about this feature.',
        operationId: 'SaveSupplyLot',
      },
    },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.TransferSupplyLotParams,
      headers: ApiModel.TransferSupplyLotHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Inventory'],
        summary: 'Transfer supply lot',
        description:
          'Transfers an SKU from a Supply Lot to the currently available inventory.\n\nCheck out how this transfer works in further detail by reading our [documentation](https://help.vtex.com/pt/tutorial/configurar-estoque-futuro--UMSGjooqRfkRbeoh94kS4) about this feature.',
        operationId: 'TransferSupplyLot',
      },
    },
  )
  .post('/api/logistics/pvt/inventory/reservations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reservations'],
      summary: 'Create reservation',
      description:
        'Creates [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92).',
      operationId: 'CreateReservation',
    },
  })
  .get('/api/logistics/pvt/inventory/reservations/:reservationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ReservationByIdParams,
    headers: ApiModel.ReservationByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reservations'],
      summary: 'List reservation by ID',
      description: "Lists reservation's information by ID.",
      operationId: 'ReservationById',
    },
  })
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AcknowledgmentReservationParams,
      headers: ApiModel.AcknowledgmentReservationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Reservations'],
        summary: 'Acknowledgment reservation',
        description: 'Acknowledges reservations made by reservation ID.',
        operationId: 'AcknowledgmentReservation',
      },
    },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CancelReservationParams,
      headers: ApiModel.CancelReservationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Reservations'],
        summary: 'Cancel reservation',
        description: 'Cancels reservation by reservation ID.',
        operationId: 'CancelReservation',
      },
    },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ConfirmReservationParams,
      headers: ApiModel.ConfirmReservationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Reservations'],
        summary: 'Confirm reservation',
        description: 'Confirms reservation by reservation ID.',
        operationId: 'ConfirmReservation',
      },
    },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId/:skuId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ReservationbyWarehouseandSkuParams,
      headers: ApiModel.ReservationbyWarehouseandSkuHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Reservations'],
        summary: 'List reservation by warehouse and SKU',
        description: 'Lists reservations in your store, by searching through warehouse and SKU.',
        operationId: 'ReservationbyWarehouseandSku',
      },
    },
  )
  .get('/api/logistics/pvt/inventory/skus/:skuId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.InventoryBySkuParams,
    headers: ApiModel.InventoryBySkuHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Inventory'],
      summary: 'List inventory by SKU',
      description: "Lists your store's inventory by SKU ID",
      operationId: 'InventoryBySku',
    },
  })
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateInventoryBySkuandWarehouseParams,
      headers: ApiModel.UpdateInventoryBySkuandWarehouseHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Inventory'],
        summary: 'Update inventory by SKU and warehouse',
        description: 'Updates inventory for a given SKU and warehouse.',
        operationId: 'UpdateInventoryBySkuandWarehouse',
      },
    },
  )
  .get('/api/logistics/pvt/shipping-policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLogisticsPvtShippingPoliciesQuery,
    headers: ApiModel.getApiLogisticsPvtShippingPoliciesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shipping Policies'],
      summary: 'List shipping policies',
      description:
        'This endpoint lists existing shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      operationId: 'getApiLogisticsPvtShippingPolicies',
    },
  })
  .post('/api/logistics/pvt/shipping-policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiLogisticsPvtShippingPoliciesHeaders,
    body: ApiModel.postApiLogisticsPvtShippingPoliciesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shipping Policies'],
      summary: 'Create shipping policy',
      description:
        'This endpoint creates new shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      operationId: 'postApiLogisticsPvtShippingPolicies',
    },
  })
  .get('/api/logistics/pvt/shipping-policies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLogisticsPvtShippingPoliciesByIdParams,
    headers: ApiModel.getApiLogisticsPvtShippingPoliciesByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shipping Policies'],
      summary: 'Retrieve shipping policy by ID',
      description:
        'This endpoint lists existing [shipping policies](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) from carriers in your store, searching by their IDs.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      operationId: 'getApiLogisticsPvtShippingPoliciesById',
    },
  })
  .put('/api/logistics/pvt/shipping-policies/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiLogisticsPvtShippingPoliciesByIdParams,
    headers: ApiModel.putApiLogisticsPvtShippingPoliciesByIdHeaders,
    body: ApiModel.putApiLogisticsPvtShippingPoliciesByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shipping Policies'],
      summary: 'Update shipping policy',
      description:
        'This endpoint updates information on existing Shipping Policies from carriers.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      operationId: 'putApiLogisticsPvtShippingPoliciesById',
    },
  })
  .delete('/api/logistics/pvt/shipping-policies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiLogisticsPvtShippingPoliciesByIdParams,
    headers: ApiModel.deleteApiLogisticsPvtShippingPoliciesByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shipping Policies'],
      summary: 'Delete shipping policies by ID',
      description:
        'This endpoint deletes existing shipping policies from carriers in your store, searching by their IDs.',
      operationId: 'deleteApiLogisticsPvtShippingPoliciesById',
    },
  })
  .post('/api/logistics/pvt/shipping/calculate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CalculateSLAHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['SLA'],
      summary: 'Calculate SLA',
      description:
        "Endpoint used by the checkout to calculate the Service Level Agreement (SLA), a contract between the store and shoppers on the order's fulfillment conditions, such as the shipping estimated date. \r\n\r\nThe calculation of the estimated date considers the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) and [loading dock](https://help.vtex.com/en/tutorial/loading-dock--5DY8xHEjOLYDVL41Urd5qj) related to the order.",
      operationId: 'CalculateSLA',
    },
  })
