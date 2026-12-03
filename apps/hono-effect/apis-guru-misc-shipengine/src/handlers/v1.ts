import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .put(
    '/v1/addresses/recognize',
    sValidator('json', Schema.toStandardSchemaV1(ParseAddressRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/addresses/validate',
    sValidator('json', Schema.toStandardSchemaV1(ValidateAddressRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(BatchStatusSchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
          batch_number: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(BatchesSortBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    sValidator('json', Schema.toStandardSchemaV1(CreateBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_batch_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batch_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batch_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(AddToBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/process/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(ProcessBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(RemoveFromBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/carriers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/carriers/:carrier_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(AddFundsToCarrierRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ carrier_name: CarrierNameSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectCarrierRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCarrierSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/insurance/shipsurance',
    sValidator('json', Schema.toStandardSchemaV1(ConnectInsurerRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/connections/insurance/shipsurance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/downloads/:dir/:subdir/:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subdir: Schema.String, filename: Schema.String, dir: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(Schema.String),
          rotation: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/environment/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/environment/webhooks',
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/insurance/shipsurance/add_funds',
    sValidator('json', Schema.toStandardSchemaV1(AddFundsToInsuranceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/insurance/shipsurance/balance', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/labels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_status: Schema.optionalKey(LabelStatusSchema),
          service_code: Schema.optionalKey(ServiceCodeSchema),
          carrier_id: Schema.optionalKey(SeIdSchema),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          batch_id: Schema.optionalKey(SeIdSchema),
          rate_id: Schema.optionalKey(SeIdSchema),
          shipment_id: Schema.optionalKey(SeIdSchema),
          warehouse_id: Schema.optionalKey(SeIdSchema),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
          sort_by: Schema.Literals(['modified_at', 'created_at']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('created_at')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels',
    sValidator('json', Schema.toStandardSchemaV1(CreateLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateLabelFromRateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateLabelFromShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateReturnLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id/track',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/labels/:label_id/void',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_id: Schema.optionalKey(SeIdSchema),
          ship_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ship_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          carrier_id: Schema.optionalKey(SeIdSchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          label_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^se(-[a-z0-9]+)+$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 25, {
                      expected: 'a string of at most 25 characters',
                    }),
                  ).annotate({
                    description:
                      'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                    jsonSchemaExamples: ['se-28529731'],
                  }),
                ),
              ),
            ).annotate({ description: 'Array of label ids' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/manifests',
    sValidator('json', Schema.toStandardSchemaV1(CreateManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ manifest_request_id: SeIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ manifest_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/packages',
    sValidator('json', Schema.toStandardSchemaV1(CreatePackageTypeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/packages/:package_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/packages/:package_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePackageTypeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_id: Schema.optionalKey(SeIdSchema),
          warehouse_id: Schema.optionalKey(SeIdSchema),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pickups',
    sValidator('json', Schema.toStandardSchemaV1(SchedulePickupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups/:pickup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates',
    sValidator('json', Schema.toStandardSchemaV1(CalculateRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates/bulk',
    sValidator('json', Schema.toStandardSchemaV1(CompareBulkRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates/estimate',
    sValidator('json', Schema.toStandardSchemaV1(EstimateRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rates/:rate_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service_points/list',
    sValidator('json', Schema.toStandardSchemaV1(GetServicePointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          country_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 2, {
              expected: 'a string of 2 characters',
            }),
          ),
          service_point_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipment_status: Schema.optionalKey(ShipmentStatusSchema),
          batch_id: Schema.optionalKey(SeIdSchema),
          tag: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          modified_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          modified_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sales_order_id: Schema.optionalKey(Schema.String),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('desc'))),
          sort_by: Schema.optionalKey(ShipmentsSortBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments',
    sValidator('json', Schema.toStandardSchemaV1(CreateShipmentsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/recognize',
    sValidator('json', Schema.toStandardSchemaV1(ParseShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tags/:tag_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tag_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(RedirectSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/start',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tracking/stop',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/warehouses', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/warehouses',
    sValidator('json', Schema.toStandardSchemaV1(CreateWarehouseRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWarehouseRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWarehouseSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
