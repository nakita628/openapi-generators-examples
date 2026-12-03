import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .put('/v1/addresses/recognize', sValidator('json', ParseAddressRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/addresses/validate', sValidator('json', ValidateAddressRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches',
    sValidator(
      'query',
      z.object({
        status: BatchStatusSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        batch_number: z.string().exactOptional(),
        sort_by: BatchesSortBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batches', sValidator('json', CreateBatchRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    sValidator('param', z.object({ external_batch_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/batches/:batch_id', sValidator('param', z.object({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/v1/batches/:batch_id', sValidator('param', z.object({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/batches/:batch_id',
    sValidator('param', z.object({ batch_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/add',
    sValidator('param', z.object({ batch_id: SeIdSchema })),
    sValidator('json', AddToBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    sValidator('param', z.object({ batch_id: SeIdSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    sValidator('param', z.object({ batch_id: SeIdSchema })),
    sValidator('json', ProcessBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    sValidator('param', z.object({ batch_id: SeIdSchema })),
    sValidator('json', RemoveFromBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/carriers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/carriers/:carrier_id',
    sValidator('param', z.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    sValidator('param', z.object({ carrier_id: SeIdSchema })),
    sValidator('json', AddFundsToCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    sValidator('param', z.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    sValidator('param', z.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    sValidator('param', z.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    sValidator('param', z.object({ carrier_name: CarrierNameSchema })),
    sValidator('json', ConnectCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    sValidator('param', z.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      z.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      z.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    sValidator('json', UpdateCarrierSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/insurance/shipsurance',
    sValidator('json', ConnectInsurerRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/connections/insurance/shipsurance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/downloads/:dir/:subdir/:filename',
    sValidator('param', z.object({ subdir: z.string(), filename: z.string(), dir: z.string() })),
    sValidator(
      'query',
      z.object({
        download: z.string().exactOptional(),
        rotation: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/environment/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/environment/webhooks', sValidator('json', CreateWebhookRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: SeIdSchema })),
    sValidator('json', UpdateWebhookRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/insurance/shipsurance/add_funds',
    sValidator('json', AddFundsToInsuranceRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/insurance/shipsurance/balance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels',
    sValidator(
      'query',
      z.object({
        label_status: LabelStatusSchema.exactOptional(),
        service_code: ServiceCodeSchema.exactOptional(),
        carrier_id: SeIdSchema.exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
        batch_id: SeIdSchema.exactOptional(),
        rate_id: SeIdSchema.exactOptional(),
        shipment_id: SeIdSchema.exactOptional(),
        warehouse_id: SeIdSchema.exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        sort_by: z.enum(['modified_at', 'created_at']).default('created_at').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/labels', sValidator('json', CreateLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    sValidator('param', z.object({ external_shipment_id: z.string() })),
    sValidator('query', z.object({ label_download_type: LabelDownloadTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    sValidator('param', z.object({ rate_id: SeIdSchema })),
    sValidator('json', CreateLabelFromRateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    sValidator('param', z.object({ shipment_id: SeIdSchema })),
    sValidator('json', CreateLabelFromShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    sValidator('param', z.object({ label_id: SeIdSchema })),
    sValidator('query', z.object({ label_download_type: LabelDownloadTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    sValidator('param', z.object({ label_id: SeIdSchema })),
    sValidator('json', CreateReturnLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id/track',
    sValidator('param', z.object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/labels/:label_id/void',
    sValidator('param', z.object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests',
    sValidator(
      'query',
      z.object({
        warehouse_id: SeIdSchema.exactOptional(),
        ship_date_start: z.iso.datetime({ offset: true }).exactOptional(),
        ship_date_end: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        carrier_id: SeIdSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
        label_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^se(-[a-z0-9]+)+$/)
                .min(1)
                .max(25)
                .meta({
                  description:
                    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                  examples: ['se-28529731'],
                }),
            ),
          )
          .meta({ description: 'Array of label ids' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/manifests', sValidator('json', CreateManifestRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    sValidator('param', z.object({ manifest_request_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    sValidator('param', z.object({ manifest_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/packages', (c) => { throw new Error('Not implemented') })
  .post('/v1/packages', sValidator('json', CreatePackageTypeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/packages/:package_id',
    sValidator('param', z.object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/packages/:package_id',
    sValidator('param', z.object({ package_id: SeIdSchema })),
    sValidator('json', UpdatePackageTypeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    sValidator('param', z.object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    sValidator(
      'query',
      z.object({
        carrier_id: SeIdSchema.exactOptional(),
        warehouse_id: SeIdSchema.exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/pickups', sValidator('json', SchedulePickupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/pickups/:pickup_id',
    sValidator('param', z.object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    sValidator('param', z.object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/rates', sValidator('json', CalculateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/bulk', sValidator('json', CompareBulkRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/estimate', sValidator('json', EstimateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/rates/:rate_id', sValidator('param', z.object({ rate_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/v1/service_points/list', sValidator('json', GetServicePointsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    sValidator(
      'param',
      z.object({
        carrier_code: z.string().min(1),
        country_code: z.string().length(2),
        service_point_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments',
    sValidator(
      'query',
      z.object({
        shipment_status: ShipmentStatusSchema.exactOptional(),
        batch_id: SeIdSchema.exactOptional(),
        tag: z.string().min(1).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        modified_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        modified_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(25)
          .exactOptional(),
        sales_order_id: z.string().exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        sort_by: ShipmentsSortBySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipments', sValidator('json', CreateShipmentsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    sValidator('param', z.object({ external_shipment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/shipments/recognize', sValidator('json', ParseShipmentRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/:shipment_id',
    sValidator('param', z.object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    sValidator('param', z.object({ shipment_id: SeIdSchema })),
    sValidator('json', UpdateShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    sValidator('param', z.object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    sValidator('param', z.object({ shipment_id: SeIdSchema })),
    sValidator(
      'query',
      z.object({ created_at_start: z.iso.datetime({ offset: true }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/:tag_name', sValidator('param', z.object({ tag_name: TagNameSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/tags/:tag_name',
    sValidator('param', z.object({ tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    sValidator('param', z.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    sValidator('query', z.object({ redirect: RedirectSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    sValidator(
      'query',
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/start',
    sValidator(
      'query',
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/stop',
    sValidator(
      'query',
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/warehouses', (c) => { throw new Error('Not implemented') })
  .post('/v1/warehouses', sValidator('json', CreateWarehouseRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', z.object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', z.object({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', z.object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    sValidator('param', z.object({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
