import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddFundsToCarrierRequestBodySchema,
  AddFundsToInsuranceRequestBodySchema,
  AddToBatchRequestBodySchema,
  BatchStatusSchema,
  BatchesSortBySchema,
  CalculateRatesRequestBodySchema,
  CarrierNameSchema,
  CarrierNameWithSettingsSchema,
  CompareBulkRatesRequestBodySchema,
  ConnectCarrierRequestBodySchema,
  ConnectInsurerRequestBodySchema,
  CreateBatchRequestBodySchema,
  CreateLabelFromRateRequestBodySchema,
  CreateLabelFromShipmentRequestBodySchema,
  CreateLabelRequestBodySchema,
  CreateManifestRequestBodySchema,
  CreatePackageTypeRequestBodySchema,
  CreateReturnLabelRequestBodySchema,
  CreateShipmentsRequestBodySchema,
  CreateWarehouseRequestBodySchema,
  CreateWebhookRequestBodySchema,
  EstimateRatesRequestBodySchema,
  GetServicePointsRequestSchema,
  LabelDownloadTypeSchema,
  LabelStatusSchema,
  ParseAddressRequestBodySchema,
  ParseShipmentRequestBodySchema,
  PickupResourceIdSchema,
  ProcessBatchRequestBodySchema,
  RedirectSchema,
  RemoveFromBatchRequestBodySchema,
  SchedulePickupRequestBodySchema,
  SeIdSchema,
  ServiceCodeSchema,
  ShipmentStatusSchema,
  ShipmentsSortBySchema,
  SortDirSchema,
  TagNameSchema,
  UpdateCarrierSettingsRequestBodySchema,
  UpdatePackageTypeRequestBodySchema,
  UpdateShipmentRequestBodySchema,
  UpdateWarehouseRequestBodySchema,
  UpdateWarehouseSettingsRequestBodySchema,
  UpdateWebhookRequestBodySchema,
  ValidateAddressRequestBodySchema,
} from '../components'

export const v1Handler = new Hono()
  .put('/v1/addresses/recognize', tbValidator('json', ParseAddressRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/addresses/validate', tbValidator('json', ValidateAddressRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(BatchStatusSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_dir: Type.Optional(Type.Intersect([SortDirSchema], { default: 'desc' })),
        batch_number: Type.Optional(Type.String()),
        sort_by: Type.Optional(BatchesSortBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batches', tbValidator('json', CreateBatchRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    tbValidator('param', Type.Object({ external_batch_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batch_id',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batch_id',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/add',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    tbValidator('json', AddToBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    tbValidator('json', ProcessBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    tbValidator('param', Type.Object({ batch_id: SeIdSchema })),
    tbValidator('json', RemoveFromBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/carriers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/carriers/:carrier_id',
    tbValidator('param', Type.Object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    tbValidator('param', Type.Object({ carrier_id: SeIdSchema })),
    tbValidator('json', AddFundsToCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    tbValidator('param', Type.Object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    tbValidator('param', Type.Object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    tbValidator('param', Type.Object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    tbValidator('param', Type.Object({ carrier_name: CarrierNameSchema })),
    tbValidator('json', ConnectCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    tbValidator('param', Type.Object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    tbValidator(
      'param',
      Type.Object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    tbValidator(
      'param',
      Type.Object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    tbValidator('json', UpdateCarrierSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/insurance/shipsurance',
    tbValidator('json', ConnectInsurerRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/connections/insurance/shipsurance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/downloads/:dir/:subdir/:filename',
    tbValidator(
      'param',
      Type.Object({ subdir: Type.String(), filename: Type.String(), dir: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        download: Type.Optional(Type.String()),
        rotation: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/environment/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/environment/webhooks', tbValidator('json', CreateWebhookRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/environment/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: SeIdSchema })),
    tbValidator('json', UpdateWebhookRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/insurance/shipsurance/add_funds',
    tbValidator('json', AddFundsToInsuranceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/insurance/shipsurance/balance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels',
    tbValidator(
      'query',
      Type.Object({
        label_status: Type.Optional(LabelStatusSchema),
        service_code: Type.Optional(ServiceCodeSchema),
        carrier_id: Type.Optional(SeIdSchema),
        tracking_number: Type.Optional(Type.String({ minLength: 1 })),
        batch_id: Type.Optional(SeIdSchema),
        rate_id: Type.Optional(SeIdSchema),
        shipment_id: Type.Optional(SeIdSchema),
        warehouse_id: Type.Optional(SeIdSchema),
        created_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_dir: Type.Optional(Type.Intersect([SortDirSchema], { default: 'desc' })),
        sort_by: Type.Optional(
          Type.Union([Type.Literal('modified_at'), Type.Literal('created_at')], {
            default: 'created_at',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/labels', tbValidator('json', CreateLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    tbValidator('param', Type.Object({ external_shipment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ label_download_type: Type.Optional(LabelDownloadTypeSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    tbValidator('param', Type.Object({ rate_id: SeIdSchema })),
    tbValidator('json', CreateLabelFromRateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema })),
    tbValidator('json', CreateLabelFromShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    tbValidator('param', Type.Object({ label_id: SeIdSchema })),
    tbValidator(
      'query',
      Type.Object({ label_download_type: Type.Optional(LabelDownloadTypeSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    tbValidator('param', Type.Object({ label_id: SeIdSchema })),
    tbValidator('json', CreateReturnLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id/track',
    tbValidator('param', Type.Object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/labels/:label_id/void',
    tbValidator('param', Type.Object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests',
    tbValidator(
      'query',
      Type.Object({
        warehouse_id: Type.Optional(SeIdSchema),
        ship_date_start: Type.Optional(Type.String({ format: 'date-time' })),
        ship_date_end: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        carrier_id: Type.Optional(SeIdSchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        label_ids: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^se(-[a-z0-9]+)+$',
              minLength: 1,
              maxLength: 25,
              description:
                'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
              examples: ['se-28529731'],
            }),
            { description: 'Array of label ids' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/manifests', tbValidator('json', CreateManifestRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    tbValidator('param', Type.Object({ manifest_request_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    tbValidator('param', Type.Object({ manifest_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/packages', (c) => { throw new Error('Not implemented') })
  .post('/v1/packages', tbValidator('json', CreatePackageTypeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/packages/:package_id',
    tbValidator('param', Type.Object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/packages/:package_id',
    tbValidator('param', Type.Object({ package_id: SeIdSchema })),
    tbValidator('json', UpdatePackageTypeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    tbValidator('param', Type.Object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    tbValidator(
      'query',
      Type.Object({
        carrier_id: Type.Optional(SeIdSchema),
        warehouse_id: Type.Optional(SeIdSchema),
        created_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/pickups', tbValidator('json', SchedulePickupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/pickups/:pickup_id',
    tbValidator('param', Type.Object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    tbValidator('param', Type.Object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/rates', tbValidator('json', CalculateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/bulk', tbValidator('json', CompareBulkRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/estimate', tbValidator('json', EstimateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/rates/:rate_id', tbValidator('param', Type.Object({ rate_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/v1/service_points/list', tbValidator('json', GetServicePointsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    tbValidator(
      'param',
      Type.Object({
        carrier_code: Type.String({ minLength: 1 }),
        country_code: Type.String({ minLength: 2, maxLength: 2 }),
        service_point_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments',
    tbValidator(
      'query',
      Type.Object({
        shipment_status: Type.Optional(ShipmentStatusSchema),
        batch_id: Type.Optional(SeIdSchema),
        tag: Type.Optional(Type.String({ minLength: 1 })),
        created_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        modified_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        modified_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sales_order_id: Type.Optional(Type.String()),
        sort_dir: Type.Optional(Type.Intersect([SortDirSchema], { default: 'desc' })),
        sort_by: Type.Optional(ShipmentsSortBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipments', tbValidator('json', CreateShipmentsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    tbValidator('param', Type.Object({ external_shipment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/shipments/recognize', tbValidator('json', ParseShipmentRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/:shipment_id',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema })),
    tbValidator('json', UpdateShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema })),
    tbValidator(
      'query',
      Type.Object({ created_at_start: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    tbValidator('param', Type.Object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tags/:tag_name',
    tbValidator('param', Type.Object({ tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tag_name',
    tbValidator('param', Type.Object({ tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    tbValidator('param', Type.Object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    tbValidator('query', Type.Object({ redirect: Type.Optional(RedirectSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    tbValidator(
      'query',
      Type.Object({
        carrier_code: Type.Optional(Type.String({ minLength: 1 })),
        tracking_number: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/start',
    tbValidator(
      'query',
      Type.Object({
        carrier_code: Type.Optional(Type.String({ minLength: 1 })),
        tracking_number: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/stop',
    tbValidator(
      'query',
      Type.Object({
        carrier_code: Type.Optional(Type.String({ minLength: 1 })),
        tracking_number: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/warehouses', (c) => { throw new Error('Not implemented') })
  .post('/v1/warehouses', tbValidator('json', CreateWarehouseRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses/:warehouse_id',
    tbValidator('param', Type.Object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    tbValidator('param', Type.Object({ warehouse_id: SeIdSchema })),
    tbValidator('json', UpdateWarehouseRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    tbValidator('param', Type.Object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    tbValidator('param', Type.Object({ warehouse_id: SeIdSchema })),
    tbValidator('json', UpdateWarehouseSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
