import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        status: v.optional(BatchStatusSchema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort_dir: v.optional(SortDirSchema, 'desc'),
        batch_number: v.optional(v.string()),
        sort_by: v.optional(BatchesSortBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batches', sValidator('json', CreateBatchRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    sValidator('param', v.object({ external_batch_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/batches/:batch_id', sValidator('param', v.object({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/v1/batches/:batch_id', sValidator('param', v.object({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/batches/:batch_id',
    sValidator('param', v.object({ batch_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/add',
    sValidator('param', v.object({ batch_id: SeIdSchema })),
    sValidator('json', AddToBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    sValidator('param', v.object({ batch_id: SeIdSchema })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    sValidator('param', v.object({ batch_id: SeIdSchema })),
    sValidator('json', ProcessBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    sValidator('param', v.object({ batch_id: SeIdSchema })),
    sValidator('json', RemoveFromBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/carriers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/carriers/:carrier_id',
    sValidator('param', v.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    sValidator('param', v.object({ carrier_id: SeIdSchema })),
    sValidator('json', AddFundsToCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    sValidator('param', v.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    sValidator('param', v.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    sValidator('param', v.object({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    sValidator('param', v.object({ carrier_name: CarrierNameSchema })),
    sValidator('json', ConnectCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    sValidator('param', v.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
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
    sValidator('param', v.object({ subdir: v.string(), filename: v.string(), dir: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          download: v.string(),
          rotation: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/environment/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/environment/webhooks', sValidator('json', CreateWebhookRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: SeIdSchema })),
    sValidator('json', UpdateWebhookRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: SeIdSchema })),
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
      v.object({
        label_status: v.optional(LabelStatusSchema),
        service_code: v.optional(ServiceCodeSchema),
        carrier_id: v.optional(SeIdSchema),
        tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        batch_id: v.optional(SeIdSchema),
        rate_id: v.optional(SeIdSchema),
        shipment_id: v.optional(SeIdSchema),
        warehouse_id: v.optional(SeIdSchema),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort_dir: v.optional(SortDirSchema, 'desc'),
        sort_by: v.optional(v.picklist(['modified_at', 'created_at']), 'created_at'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/labels', sValidator('json', CreateLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    sValidator('param', v.object({ external_shipment_id: v.string() })),
    sValidator('query', v.partial(v.object({ label_download_type: LabelDownloadTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    sValidator('param', v.object({ rate_id: SeIdSchema })),
    sValidator('json', CreateLabelFromRateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    sValidator('param', v.object({ shipment_id: SeIdSchema })),
    sValidator('json', CreateLabelFromShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    sValidator('param', v.object({ label_id: SeIdSchema })),
    sValidator('query', v.partial(v.object({ label_download_type: LabelDownloadTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    sValidator('param', v.object({ label_id: SeIdSchema })),
    sValidator('json', CreateReturnLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id/track',
    sValidator('param', v.object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/labels/:label_id/void',
    sValidator('param', v.object({ label_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests',
    sValidator(
      'query',
      v.object({
        warehouse_id: v.optional(SeIdSchema),
        ship_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ship_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        carrier_id: v.optional(SeIdSchema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        label_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^se(-[a-z0-9]+)+$/),
                    v.minCodePoints(1),
                    v.maxCodePoints(25),
                  ),
                  v.description(
                    'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                  ),
                  v.metadata({ examples: ['se-28529731'] }),
                ),
              ),
            ),
            v.description('Array of label ids'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/manifests', sValidator('json', CreateManifestRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    sValidator('param', v.object({ manifest_request_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    sValidator('param', v.object({ manifest_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/packages', (c) => { throw new Error('Not implemented') })
  .post('/v1/packages', sValidator('json', CreatePackageTypeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/packages/:package_id',
    sValidator('param', v.object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/packages/:package_id',
    sValidator('param', v.object({ package_id: SeIdSchema })),
    sValidator('json', UpdatePackageTypeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    sValidator('param', v.object({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    sValidator(
      'query',
      v.object({
        carrier_id: v.optional(SeIdSchema),
        warehouse_id: v.optional(SeIdSchema),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/pickups', sValidator('json', SchedulePickupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/pickups/:pickup_id',
    sValidator('param', v.object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    sValidator('param', v.object({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/rates', sValidator('json', CalculateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/bulk', sValidator('json', CompareBulkRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/estimate', sValidator('json', EstimateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/rates/:rate_id', sValidator('param', v.object({ rate_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/v1/service_points/list', sValidator('json', GetServicePointsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    sValidator(
      'param',
      v.object({
        carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
        country_code: v.pipe(v.string(), v.codePoints(2)),
        service_point_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments',
    sValidator(
      'query',
      v.object({
        shipment_status: v.optional(ShipmentStatusSchema),
        batch_id: v.optional(SeIdSchema),
        tag: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        modified_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        modified_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sales_order_id: v.optional(v.string()),
        sort_dir: v.optional(SortDirSchema, 'desc'),
        sort_by: v.optional(ShipmentsSortBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipments', sValidator('json', CreateShipmentsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    sValidator('param', v.object({ external_shipment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/shipments/recognize', sValidator('json', ParseShipmentRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/:shipment_id',
    sValidator('param', v.object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    sValidator('param', v.object({ shipment_id: SeIdSchema })),
    sValidator('json', UpdateShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    sValidator('param', v.object({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    sValidator('param', v.object({ shipment_id: SeIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          created_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/:tag_name', sValidator('param', v.object({ tag_name: TagNameSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/tags/:tag_name',
    sValidator('param', v.object({ tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    sValidator('param', v.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    sValidator('query', v.partial(v.object({ redirect: RedirectSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    sValidator(
      'query',
      v.partial(
        v.object({
          carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
          tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/start',
    sValidator(
      'query',
      v.partial(
        v.object({
          carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
          tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/stop',
    sValidator(
      'query',
      v.partial(
        v.object({
          carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
          tracking_number: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/warehouses', (c) => { throw new Error('Not implemented') })
  .post('/v1/warehouses', sValidator('json', CreateWarehouseRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', v.object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', v.object({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', v.object({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    sValidator('param', v.object({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
