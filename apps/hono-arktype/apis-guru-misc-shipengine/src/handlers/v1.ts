import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'status?': BatchStatusSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'sort_dir?': SortDirSchema,
        'batch_number?': 'string',
        'sort_by?': BatchesSortBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/batches', sValidator('json', CreateBatchRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    sValidator('param', type({ external_batch_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/batches/:batch_id', sValidator('param', type({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/v1/batches/:batch_id', sValidator('param', type({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/batches/:batch_id', sValidator('param', type({ batch_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/batches/:batch_id/add',
    sValidator('param', type({ batch_id: SeIdSchema })),
    sValidator('json', AddToBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    sValidator('param', type({ batch_id: SeIdSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'pagesize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    sValidator('param', type({ batch_id: SeIdSchema })),
    sValidator('json', ProcessBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    sValidator('param', type({ batch_id: SeIdSchema })),
    sValidator('json', RemoveFromBatchRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/carriers', (c) => { throw new Error('Not implemented') })
  .get('/v1/carriers/:carrier_id', sValidator('param', type({ carrier_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    sValidator('param', type({ carrier_id: SeIdSchema })),
    sValidator('json', AddFundsToCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    sValidator('param', type({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    sValidator('param', type({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    sValidator('param', type({ carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    sValidator('param', type({ carrier_name: CarrierNameSchema })),
    sValidator('json', ConnectCarrierRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    sValidator('param', type({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      type({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      type({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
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
    sValidator('param', type({ subdir: 'string', filename: 'string', dir: 'string' })),
    sValidator(
      'query',
      type({
        'download?': 'string',
        'rotation?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/environment/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/v1/environment/webhooks', sValidator('json', CreateWebhookRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: SeIdSchema })),
    sValidator('json', UpdateWebhookRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: SeIdSchema })),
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
      type({
        'label_status?': LabelStatusSchema,
        'service_code?': ServiceCodeSchema,
        'carrier_id?': SeIdSchema,
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'batch_id?': SeIdSchema,
        'rate_id?': SeIdSchema,
        'shipment_id?': SeIdSchema,
        'warehouse_id?': SeIdSchema,
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'sort_dir?': SortDirSchema,
        'sort_by?': "'modified_at' | 'created_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/labels', sValidator('json', CreateLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    sValidator('param', type({ external_shipment_id: 'string' })),
    sValidator('query', type({ 'label_download_type?': LabelDownloadTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    sValidator('param', type({ rate_id: SeIdSchema })),
    sValidator('json', CreateLabelFromRateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    sValidator('param', type({ shipment_id: SeIdSchema })),
    sValidator('json', CreateLabelFromShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    sValidator('param', type({ label_id: SeIdSchema })),
    sValidator('query', type({ 'label_download_type?': LabelDownloadTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    sValidator('param', type({ label_id: SeIdSchema })),
    sValidator('json', CreateReturnLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/labels/:label_id/track', sValidator('param', type({ label_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/v1/labels/:label_id/void', sValidator('param', type({ label_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/manifests',
    sValidator(
      'query',
      type({
        'warehouse_id?': SeIdSchema,
        'ship_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ship_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'carrier_id?': SeIdSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'label_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^se(-[a-z0-9]+)+$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
                )
                .describe(
                  'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                ),
            ).array(),
          )
          .describe('Array of label ids'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/manifests', sValidator('json', CreateManifestRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    sValidator('param', type({ manifest_request_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    sValidator('param', type({ manifest_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/packages', (c) => { throw new Error('Not implemented') })
  .post('/v1/packages', sValidator('json', CreatePackageTypeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/packages/:package_id', sValidator('param', type({ package_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/packages/:package_id',
    sValidator('param', type({ package_id: SeIdSchema })),
    sValidator('json', UpdatePackageTypeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    sValidator('param', type({ package_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    sValidator(
      'query',
      type({
        'carrier_id?': SeIdSchema,
        'warehouse_id?': SeIdSchema,
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/pickups', sValidator('json', SchedulePickupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/pickups/:pickup_id',
    sValidator('param', type({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    sValidator('param', type({ pickup_id: PickupResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/rates', sValidator('json', CalculateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/bulk', sValidator('json', CompareBulkRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/rates/estimate', sValidator('json', EstimateRatesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/rates/:rate_id', sValidator('param', type({ rate_id: SeIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/v1/service_points/list', sValidator('json', GetServicePointsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    sValidator(
      'param',
      type({
        carrier_code: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        country_code: type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        service_point_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments',
    sValidator(
      'query',
      type({
        'shipment_status?': ShipmentStatusSchema,
        'batch_id?': SeIdSchema,
        'tag?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'modified_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'modified_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'sales_order_id?': 'string',
        'sort_dir?': SortDirSchema,
        'sort_by?': ShipmentsSortBySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipments', sValidator('json', CreateShipmentsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    sValidator('param', type({ external_shipment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/shipments/recognize', sValidator('json', ParseShipmentRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipments/:shipment_id',
    sValidator('param', type({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    sValidator('param', type({ shipment_id: SeIdSchema })),
    sValidator('json', UpdateShipmentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    sValidator('param', type({ shipment_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    sValidator('param', type({ shipment_id: SeIdSchema })),
    sValidator(
      'query',
      type({
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', type({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator('param', type({ shipment_id: SeIdSchema, tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .post('/v1/tags/:tag_name', sValidator('param', type({ tag_name: TagNameSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/tags/:tag_name', sValidator('param', type({ tag_name: TagNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    sValidator('param', type({ tag_name: TagNameSchema, new_tag_name: TagNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    sValidator('query', type({ 'redirect?': RedirectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    sValidator(
      'query',
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/start',
    sValidator(
      'query',
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/stop',
    sValidator(
      'query',
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/warehouses', (c) => { throw new Error('Not implemented') })
  .post('/v1/warehouses', sValidator('json', CreateWarehouseRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', type({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', type({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', type({ warehouse_id: SeIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    sValidator('param', type({ warehouse_id: SeIdSchema })),
    sValidator('json', UpdateWarehouseSettingsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
