import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddFundsToCarrierRequestBodySchema,
  AddFundsToCarrierResponseBodySchema,
  AddFundsToInsuranceRequestBodySchema,
  AddFundsToInsuranceResponseBodySchema,
  AddToBatchRequestBodySchema,
  BatchStatusSchema,
  BatchesSortBySchema,
  CalculateRatesRequestBodySchema,
  CalculateRatesResponseBodySchema,
  CarrierNameSchema,
  CarrierNameWithSettingsSchema,
  CompareBulkRatesRequestBodySchema,
  CompareBulkRatesResponseBodySchema,
  ConnectCarrierRequestBodySchema,
  ConnectCarrierResponseBodySchema,
  ConnectInsurerRequestBodySchema,
  ConnectInsurerResponseBodySchema,
  CreateBatchRequestBodySchema,
  CreateBatchResponseBodySchema,
  CreateLabelFromRateRequestBodySchema,
  CreateLabelFromRateResponseBodySchema,
  CreateLabelFromShipmentRequestBodySchema,
  CreateLabelFromShipmentResponseBodySchema,
  CreateLabelRequestBodySchema,
  CreateLabelResponseBodySchema,
  CreateManifestRequestBodySchema,
  CreateManifestResponseBodySchema,
  CreatePackageTypeRequestBodySchema,
  CreatePackageTypeResponseBodySchema,
  CreateReturnLabelRequestBodySchema,
  CreateReturnLabelResponseBodySchema,
  CreateShipmentsRequestBodySchema,
  CreateShipmentsResponseBodySchema,
  CreateTagResponseBodySchema,
  CreateWarehouseRequestBodySchema,
  CreateWarehouseResponseBodySchema,
  CreateWebhookRequestBodySchema,
  CreateWebhookResponseBodySchema,
  DeletePickupByIdResponseBodySchema,
  DisconnectInsurerResponseBodySchema,
  DownloadFilePdfResponseBodySchema,
  DownloadFilePngResponseBodySchema,
  DownloadFileZplResponseBodySchema,
  EmptyResponseBodySchema,
  EstimateRatesRequestBodySchema,
  EstimateRatesResponseBodySchema,
  GetBatchByExternalIdResponseBodySchema,
  GetBatchByIdResponseBodySchema,
  GetCarrierByIdResponseBodySchema,
  GetCarrierOptionsResponseBodySchema,
  GetCarrierSettingsResponseBodySchema,
  GetCarriersResponseBodySchema,
  GetInsuranceBalanceResponseBodySchema,
  GetLabelByExternalShipmentIdResponseBodySchema,
  GetLabelByIdResponseBodySchema,
  GetManifestByIdResponseBodySchema,
  GetPackageTypeByIdResponseBodySchema,
  GetPickupByIdResponseBodySchema,
  GetPickupsResponseBodySchema,
  GetRateByIdResponseBodySchema,
  GetServicePointByIdResponseBodySchema,
  GetServicePointsRequestSchema,
  GetShipmentByExternalIdResponseBodySchema,
  GetShipmentByIdResponseBodySchema,
  GetTrackingLogFromLabelResponseBodySchema,
  GetTrackingLogResponseBodySchema,
  GetWarehouseByIdResponseBodySchema,
  GetWebhookByIdResponseBodySchema,
  LabelDownloadTypeSchema,
  LabelStatusSchema,
  ListBatchErrorsResponseBodySchema,
  ListBatchesResponseBodySchema,
  ListCarrierPackageTypesResponseBodySchema,
  ListCarrierServicesResponseBodySchema,
  ListLabelsResponseBodySchema,
  ListManifestsResponseBodySchema,
  ListPackageTypesResponseBodySchema,
  ListServicePointsResponseBodySchema,
  ListShipmentRatesResponseBodySchema,
  ListShipmentsResponseBodySchema,
  ListTagsResponseBodySchema,
  ListWarehousesResponseBodySchema,
  ListWebhooksResponseBodySchema,
  ParseAddressRequestBodySchema,
  ParseAddressResponseBodySchema,
  ParseShipmentRequestBodySchema,
  ParseShipmentResponseBodySchema,
  PickupResourceIdSchema,
  ProcessBatchRequestBodySchema,
  RedirectSchema,
  RemoveFromBatchRequestBodySchema,
  SchedulePickupRequestBodySchema,
  SchedulePickupResponseBodySchema,
  SeIdSchema,
  ServiceCodeSchema,
  ShipmentStatusSchema,
  ShipmentsSortBySchema,
  SortDirSchema,
  TagNameSchema,
  TagShipmentResponseBodySchema,
  TokensGetEphemeralTokenResponseBodyYamlSchema,
  UpdateCarrierSettingsRequestBodySchema,
  UpdatePackageTypeRequestBodySchema,
  UpdateShipmentRequestBodySchema,
  UpdateShipmentResponseBodySchema,
  UpdateWarehouseRequestBodySchema,
  UpdateWarehouseSettingsRequestBodySchema,
  UpdateWebhookRequestBodySchema,
  ValidateAddressRequestBodySchema,
  ValidateAddressResponseBodySchema,
  VoidLabelResponseBodySchema,
  _400ErrorResponseResponse,
  _404ErrorResponseResponse,
  _409ErrorResponseResponse,
  _500ErrorResponseResponse,
} from '../components'

export const v1Handler = new Hono()
  .put(
    '/v1/addresses/recognize',
    describeRoute({
      description:
        "The address-recognition API makes it easy for you to extract address data from unstructured text, including the recipient name, line 1, line 2, city, postal code, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's address-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed address data is returned in the same structure that's used for other ShipEngine APIs, such as address validation, rate quotes, and shipping labels.\n\n> **Note:** Address recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
      operationId: 'parse_address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                some_known_fields: {
                  description:
                    'This response is shows that the address-recognition API was able to recognize all the address entities in the text.  Notice that the `country_code` and `address_residential_indicator` fields are populated with the values that were provided in the request.\n',
                  value: {
                    address: {
                      address_line1: '3800 North Lamar',
                      address_line2: 'Suite 200',
                      address_residential_indicator: 'yes',
                      city_locality: 'Austin',
                      country_code: 'US',
                      name: 'Margie McMiller',
                      postal_code: 78652,
                      state_province: 'TX',
                    },
                    entities: [
                      {
                        end_index: 14,
                        result: { value: 'Margie McMiller' },
                        score: 0.9519646137063122,
                        start_index: 0,
                        text: 'Margie McMiller',
                        type: 'person',
                      },
                      {
                        end_index: 34,
                        result: { line: 1, value: '3800 North Lamar' },
                        score: 0.9805313966503588,
                        start_index: 19,
                        text: '3800 North Lamar',
                        type: 'address_line',
                      },
                      {
                        end_index: 22,
                        result: { type: 'cardinal', value: 3800 },
                        score: 0.9805313966503588,
                        start_index: 19,
                        text: 3800,
                        type: 'number',
                      },
                      {
                        end_index: 44,
                        result: { line: 2, value: 'Suite 200' },
                        score: 1,
                        start_index: 36,
                        text: 'suite 200',
                        type: 'address_line',
                      },
                      {
                        end_index: 44,
                        result: { type: 'cardinal', value: 200 },
                        score: 0.9805313966503588,
                        start_index: 42,
                        text: 200,
                        type: 'number',
                      },
                      {
                        end_index: 54,
                        result: { value: 'Austin' },
                        score: 0.9805313966503588,
                        start_index: 49,
                        text: 'austin',
                        type: 'city_locality',
                      },
                      {
                        end_index: 58,
                        result: { name: 'Texas', value: 'TX' },
                        score: 0.6082904353940255,
                        start_index: 57,
                        text: 'tx',
                        type: 'state_province',
                      },
                      {
                        end_index: 88,
                        result: { value: 78652 },
                        score: 0.9519646137063122,
                        start_index: 84,
                        text: 78652,
                        type: 'postal_code',
                      },
                    ],
                    score: 0.9122137426845613,
                  },
                },
                text_only: {
                  description:
                    'This response shows that the address-recognition API was able to recognize all the address entities in the text.  Notice that the `country_code` is not populated and the `address_residential_indicator` is "unknown", since neither of these fields was included in the text.\n',
                  value: {
                    address: {
                      address_line1: '3800 North Lamar',
                      address_line2: 'Suite 200',
                      address_residential_indicator: 'unknown',
                      city_locality: 'Austin',
                      name: 'Margie McMiller',
                      postal_code: 78652,
                      state_province: 'TX',
                    },
                    entities: [
                      {
                        end_index: 14,
                        result: { value: 'Margie McMiller' },
                        score: 0.9519646137063122,
                        start_index: 0,
                        text: 'Margie McMiller',
                        type: 'person',
                      },
                      {
                        end_index: 34,
                        result: { line: 1, value: '3800 North Lamar' },
                        score: 0.9805313966503588,
                        start_index: 19,
                        text: '3800 North Lamar',
                        type: 'address_line',
                      },
                      {
                        end_index: 22,
                        result: { type: 'cardinal', value: 3800 },
                        score: 0.9805313966503588,
                        start_index: 19,
                        text: 3800,
                        type: 'number',
                      },
                      {
                        end_index: 44,
                        result: { line: 2, value: 'Suite 200' },
                        score: 1,
                        start_index: 36,
                        text: 'suite 200',
                        type: 'address_line',
                      },
                      {
                        end_index: 44,
                        result: { type: 'cardinal', value: 200 },
                        score: 0.9805313966503588,
                        start_index: 42,
                        text: 200,
                        type: 'number',
                      },
                      {
                        end_index: 54,
                        result: { value: 'Austin' },
                        score: 0.9805313966503588,
                        start_index: 49,
                        text: 'austin',
                        type: 'city_locality',
                      },
                      {
                        end_index: 58,
                        result: { name: 'Texas', value: 'TX' },
                        score: 0.6082904353940255,
                        start_index: 57,
                        text: 'tx',
                        type: 'state_province',
                      },
                      {
                        end_index: 88,
                        result: { value: 78652 },
                        score: 0.9519646137063122,
                        start_index: 84,
                        text: 78652,
                        type: 'postal_code',
                      },
                    ],
                    score: 0.9122137426845613,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ParseAddressResponseBodySchema)),
            },
          },
          description:
            'Returns the parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Parse an address',
      tags: ['addresses'],
    }),
    validator('json', Schema.toStandardSchemaV1(ParseAddressRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/addresses/validate',
    describeRoute({
      description:
        'Address validation ensures accurate addresses and can lead to reduced shipping costs by preventing address correction surcharges.\nShipEngine cross references multiple databases to validate addresses and identify potential deliverability issues.\n',
      operationId: 'validate_address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                all_known_fields: {
                  description: 'A response for a `verified` status call.',
                  summary: 'All Known Fields',
                  value: [
                    {
                      matched_address: {
                        address_line1: '500 S BUENA VISTA ST',
                        address_line2: null,
                        address_line3: null,
                        address_residential_indicator: 'no',
                        city_locality: 'BURBANK',
                        company_name: 'THE WALT DISNEY COMPANY',
                        country_code: 'US',
                        name: 'MICKEY AND MINNIE MOUSE',
                        phone: '714-781-4565',
                        postal_code: '91521-0007',
                        state_province: 'CA',
                      },
                      messages: [],
                      original_address: {
                        address_line1: '500 South Buena Vista Street',
                        address_line2: null,
                        address_line3: null,
                        address_residential_indicator: 'unknown',
                        city_locality: 'Burbank',
                        company_name: 'The Walt Disney Company',
                        country_code: 'US',
                        name: 'Mickey and Minnie Mouse',
                        phone: '714-781-4565',
                        postal_code: 91521,
                        state_province: 'CA',
                      },
                      status: 'verified',
                    },
                  ],
                },
                empty_fields: {
                  description: 'A response for an `unverified` API Call with error message',
                  summary: 'Empty Fields',
                  value: [
                    {
                      matched_address: null,
                      messages: [
                        {
                          code: 'a1001',
                          detail_code: 'unsupported_country',
                          message:
                            'country_code is not currently a supported country please check the documentation for acceptable 2-letter country codes.',
                          type: 'error',
                        },
                      ],
                      original_address: {
                        address_line1: null,
                        address_line2: null,
                        address_line3: null,
                        address_residential_indicator: 'unknown',
                        city_locality: null,
                        company_name: null,
                        country_code: null,
                        name: null,
                        phone: null,
                        postal_code: null,
                        state_province: null,
                      },
                      status: 'unverified',
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidateAddressResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Validate An Address',
      tags: ['addresses'],
    }),
    validator('json', Schema.toStandardSchemaV1(ValidateAddressRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    describeRoute({
      description: 'List Batches associated with your Shipengine account',
      operationId: 'list_batches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBatchesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Batches',
      tags: ['batches'],
    }),
    validator(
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
    describeRoute({
      description: 'Create a Batch',
      operationId: 'create_batch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBatchResponseBodySchema)),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create A Batch',
      tags: ['batches'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/external_batch_id/:external_batch_id',
    describeRoute({
      description: 'Get Batch By External ID',
      operationId: 'get_batch_by_external_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBatchByExternalIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Batch By External ID',
      tags: ['batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_batch_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id',
    describeRoute({
      description: 'Get Batch By ID',
      operationId: 'get_batch_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBatchByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Batch By ID',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batch_id',
    describeRoute({
      description: 'Update Batch By Id',
      operationId: 'update_batch',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Batch By Id',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batch_id',
    describeRoute({
      description: 'Delete Batch By Id',
      operationId: 'delete_batch',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete Batch By Id',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/add',
    describeRoute({
      description: 'Add a Shipment or Rate to a Batch',
      operationId: 'add_to_batch',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Add to a Batch',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(AddToBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batch_id/errors',
    describeRoute({
      description:
        'Error handling in batches are handled differently than in a single synchronous request.\nYou must retrieve the status of your batch by [getting a batch](https://www.shipengine.com/docs/reference/get-batch-by-id/) and getting an overview of the statuses or you can list errors directly here below to get detailed information about the errors.\n',
      operationId: 'list_batch_errors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBatchErrorsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Batch Errors',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    validator(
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
    describeRoute({
      description: 'Process Batch ID Labels',
      operationId: 'process_batch',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Process Batch ID Labels',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(ProcessBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batch_id/remove',
    describeRoute({
      description: 'Remove a shipment or rate from a batch',
      operationId: 'remove_from_batch',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Remove From Batch',
      tags: ['batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(RemoveFromBatchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers',
    describeRoute({
      description: 'List all carriers that have been added to this account',
      operationId: 'list_carriers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCarriersResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '207': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCarriersResponseBodySchema)),
            },
          },
          description: 'The request was a partial success. It contains results, as well as errors.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Carriers',
      tags: ['carriers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id',
    describeRoute({
      description: 'Retrive carrier info by ID',
      operationId: 'get_carrier_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCarrierByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Carrier By ID',
      tags: ['carriers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/carriers/:carrier_id/add_funds',
    describeRoute({
      description: 'Add Funds To A Carrier',
      operationId: 'add_funds_to_carrier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddFundsToCarrierResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Add Funds To Carrier',
      tags: ['carriers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(AddFundsToCarrierRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/options',
    describeRoute({
      description: 'Get a list of the options available for the carrier',
      operationId: 'get_carrier_options',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCarrierOptionsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Carrier Options',
      tags: ['carriers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/packages',
    describeRoute({
      description: 'List the package types associated with the carrier',
      operationId: 'list_carrier_package_types',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListCarrierPackageTypesResponseBodySchema),
              ),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Carrier Package Types',
      tags: ['carriers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/carriers/:carrier_id/services',
    describeRoute({
      description: 'List the services associated with the carrier ID',
      operationId: 'list_carrier_services',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCarrierServicesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Carrier Services',
      tags: ['carriers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/carriers/:carrier_name',
    describeRoute({
      description: 'Connect a carrier account',
      operationId: 'connect_carrier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectCarrierResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Connect a carrier account',
      tags: ['carrier_accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ carrier_name: CarrierNameSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(ConnectCarrierRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/carriers/:carrier_name/:carrier_id',
    describeRoute({
      description: 'Disconnect a carrier',
      operationId: 'disconnect_carrier',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Disconnect a carrier',
      tags: ['carrier_accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    describeRoute({
      description: 'Get carrier settings',
      operationId: 'get_carrier_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCarrierSettingsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get carrier settings',
      tags: ['carrier_accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/connections/carriers/:carrier_name/:carrier_id/settings',
    describeRoute({
      description: 'Update carrier settings',
      operationId: 'update_carrier_settings',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update carrier settings',
      tags: ['carrier_accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCarrierSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connections/insurance/shipsurance',
    describeRoute({
      description: 'Connect a Shipsurance Account',
      operationId: 'connect_insurer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectInsurerResponseBodySchema)),
            },
          },
          description: 'The request was a success',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Connect a Shipsurance Account',
      tags: ['insurance'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectInsurerRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connections/insurance/shipsurance',
    describeRoute({
      description: 'Disconnect a Shipsurance Account',
      operationId: 'disconnect_insurer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisconnectInsurerResponseBodySchema)),
            },
          },
          description: 'The request was a success',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Disconnect a Shipsurance Account',
      tags: ['insurance'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/downloads/:dir/:subdir/:filename',
    describeRoute({
      description: 'Get File',
      operationId: 'download_file',
      responses: {
        '200': {
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(DownloadFilePdfResponseBodySchema)),
            },
            'application/zpl': {
              schema: resolver(Schema.toStandardSchemaV1(DownloadFileZplResponseBodySchema)),
            },
            'image/png': {
              schema: resolver(Schema.toStandardSchemaV1(DownloadFilePngResponseBodySchema)),
            },
          },
          description: 'The request was a success',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Download File',
      tags: ['downloads'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subdir: Schema.String, filename: Schema.String, dir: Schema.String }),
      ),
    ),
    validator(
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
  .get(
    '/v1/environment/webhooks',
    describeRoute({
      description: 'List all webhooks currently enabled for the account.',
      operationId: 'list_webhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebhooksResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Webhooks',
      tags: ['webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environment/webhooks',
    describeRoute({
      description: 'Create a webook for specific events in the environment.',
      operationId: 'create_webhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateWebhookResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '409': _409ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create a Webhook',
      tags: ['webhooks'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environment/webhooks/:webhook_id',
    describeRoute({
      description: 'Retrieve individual webhook by an ID',
      operationId: 'get_webhook_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetWebhookByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Webhook By ID',
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environment/webhooks/:webhook_id',
    describeRoute({
      description: 'Update the webhook url property',
      operationId: 'update_webhook',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update a Webhook',
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environment/webhooks/:webhook_id',
    describeRoute({
      description: 'Delete a webhook',
      operationId: 'delete_webhook',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete Webhook By ID',
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/insurance/shipsurance/add_funds',
    describeRoute({
      description:
        "You may need to auto fund your account from time to time. For example, if you don't normally ship items over $100,\nand may want to add funds to insurance rather than keeping the account funded.\n",
      operationId: 'add_funds_to_insurance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddFundsToInsuranceResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Add Funds To Insurance',
      tags: ['insurance'],
    }),
    validator('json', Schema.toStandardSchemaV1(AddFundsToInsuranceRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/insurance/shipsurance/balance',
    describeRoute({
      description: 'Retrieve the balance of your Shipsurance account.',
      operationId: 'get_insurance_balance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetInsuranceBalanceResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Insurance Funds Balance',
      tags: ['insurance'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels',
    describeRoute({
      description:
        "This endpoint returns a list of labels that you've [created](https://www.shipengine.com/docs/labels/create-a-label/). You can optionally filter the results as well as control their sort order and the number of results returned at a time.\n\nBy default, all labels are returned, 25 at a time, starting with the most recently created ones.  You can combine multiple filter options to narrow-down the results.  For example, if you only want to get your UPS labels for your east coast warehouse you could query by both `warehouse_id` and `carrier_id`\n",
      operationId: 'list_labels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLabelsResponseBodySchema)),
            },
          },
          description:
            'The response includes a `labels` array containing a page of results (as determined by the `page_size` query parameter).  It also includes other useful information, such as the total number of labels that match the query criteria, the number of pages of results, and the URLs of the first, last, next, and previous pages of results.\n',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List labels',
      tags: ['labels'],
    }),
    validator(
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
    describeRoute({
      description: 'Purchase and print a label for shipment',
      operationId: 'create_label',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLabelResponseBodySchema)),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Purchase Label',
      tags: ['labels'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/external_shipment_id/:external_shipment_id',
    describeRoute({
      description:
        'Find a label by using the external shipment id that was used during label creation\n',
      operationId: 'get_label_by_external_shipment_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetLabelByExternalShipmentIdResponseBodySchema),
              ),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Label By External Shipment ID',
      tags: ['labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/rates/:rate_id',
    describeRoute({
      description:
        'When retrieving rates for shipments using the `/rates` endpoint, the returned information contains a `rate_id` property that can be used\nto generate a label without having to refill in the shipment information repeatedly.\n',
      operationId: 'create_label_from_rate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLabelFromRateResponseBodySchema)),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Purchase Label with Rate ID',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateLabelFromRateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/shipment/:shipment_id',
    describeRoute({
      description:
        'Purchase a label using a shipment ID that has already been created with the desired address and\npackage info.\n',
      operationId: 'create_label_from_shipment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateLabelFromShipmentResponseBodySchema),
              ),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Purchase Label with Shipment ID',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateLabelFromShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id',
    describeRoute({
      description: 'Retrieve information for individual labels.',
      operationId: 'get_label_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetLabelByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Label By ID',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ label_download_type: Schema.optionalKey(LabelDownloadTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/labels/:label_id/return',
    describeRoute({
      description: 'Create a return label',
      operationId: 'create_return_label',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReturnLabelResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create a return label',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CreateReturnLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/labels/:label_id/track',
    describeRoute({
      description: "Retrieve the label's tracking information",
      operationId: 'get_tracking_log_from_label',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetTrackingLogFromLabelResponseBodySchema),
              ),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Label Tracking Information',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/labels/:label_id/void',
    describeRoute({
      description: 'Void a label by ID to get a refund.',
      operationId: 'void_label',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoidLabelResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Void a Label By ID',
      tags: ['labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests',
    describeRoute({
      description:
        'Similar to querying shipments, we allow you to query manifests since there will likely be a large number over a long period of time.',
      operationId: 'list_manifests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListManifestsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Manifests',
      tags: ['manifests'],
    }),
    validator(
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
    describeRoute({
      description:
        "Each ShipEngine manifest is created for a specific warehouse, so you'll need to provide the warehouse_id\nrather than the ship_from address. You can create a warehouse for each location that you want to create manifests for.\n",
      operationId: 'create_manifest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateManifestResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create Manifest',
      tags: ['manifests'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateManifestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/requests/:manifest_request_id',
    describeRoute({
      description: 'Get Manifest Request By Id',
      operationId: 'get_manifest_request_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateManifestResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Manifest Request By Id',
      tags: ['manifests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ manifest_request_id: SeIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/manifests/:manifest_id',
    describeRoute({
      description: 'Get Manifest By Id',
      operationId: 'get_manifest_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetManifestByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Manifest By Id',
      tags: ['manifests'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ manifest_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/packages',
    describeRoute({
      description: 'List the custom package types associated with the account',
      operationId: 'list_package_types',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListPackageTypesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Custom Package Types',
      tags: ['package_types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/packages',
    describeRoute({
      description:
        'Create a custom package type to better assist in getting accurate rate estimates',
      operationId: 'create_package_type',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePackageTypeResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create Custom Package Type',
      tags: ['package_types'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePackageTypeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/packages/:package_id',
    describeRoute({
      description: 'Get Custom Package Type by ID',
      operationId: 'get_package_type_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPackageTypeByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Custom Package Type By ID',
      tags: ['package_types'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/packages/:package_id',
    describeRoute({
      description: 'Update the custom package type object by ID',
      operationId: 'update_package_type',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Custom Package Type By ID',
      tags: ['package_types'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdatePackageTypeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/packages/:package_id',
    describeRoute({
      description: 'Delete a custom package using the ID',
      operationId: 'delete_package_type',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete A Custom Package By ID',
      tags: ['package_types'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups',
    describeRoute({
      description: 'List all pickups that have been scheduled for this carrier',
      operationId: 'list_scheduled_pickups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPickupsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Scheduled Pickups',
      tags: ['package_pickups'],
    }),
    validator(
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
    describeRoute({
      description: 'Schedule a package pickup with a carrier',
      operationId: 'schedule_pickup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchedulePickupResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Schedule a Pickup',
      tags: ['package_pickups'],
    }),
    validator('json', Schema.toStandardSchemaV1(SchedulePickupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pickups/:pickup_id',
    describeRoute({
      description: 'Get Pickup By ID',
      operationId: 'get_pickup_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPickupByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Pickup By ID',
      tags: ['package_pickups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/pickups/:pickup_id',
    describeRoute({
      description: 'Delete a previously-scheduled pickup by ID',
      operationId: 'delete_scheduled_pickup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePickupByIdResponseBodySchema)),
            },
          },
          description:
            'Return the `pickup_id` of the scheduled pickup that was successfully deleted\n',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete a Scheduled Pickup',
      tags: ['package_pickups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates',
    describeRoute({
      description:
        "It's not uncommon that you want to give your customer the choice between whether they want to ship the fastest, cheapest, or the most trusted route. Most companies don't solely ship things using a single shipping option;\nso we provide functionality to show you all your options!\n",
      operationId: 'calculate_rates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CalculateRatesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Shipping Rates',
      tags: ['rates'],
    }),
    validator('json', Schema.toStandardSchemaV1(CalculateRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates/bulk',
    describeRoute({
      description: 'Get Bulk Shipment Rates',
      operationId: 'compare_bulk_rates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompareBulkRatesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Bulk Rates',
      tags: ['rates'],
    }),
    validator('json', Schema.toStandardSchemaV1(CompareBulkRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rates/estimate',
    describeRoute({
      description: 'Get Rate Estimates',
      operationId: 'estimate_rates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateRatesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Estimate Rates',
      tags: ['rates'],
    }),
    validator('json', Schema.toStandardSchemaV1(EstimateRatesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/rates/:rate_id',
    describeRoute({
      description: 'Retrieve a previously queried rate by its ID',
      operationId: 'get_rate_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetRateByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Rate By ID',
      tags: ['rates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/service_points/list',
    describeRoute({
      description: 'List carrier service points by location',
      operationId: 'service_points_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListServicePointsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Service Points',
      tags: ['service_points'],
    }),
    validator('json', Schema.toStandardSchemaV1(GetServicePointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/service_points/:carrier_code/:country_code/:service_point_id',
    describeRoute({
      description: 'Returns a carrier service point by using the service_point_id',
      operationId: 'service_points_get_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetServicePointByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Service Point By ID',
      tags: ['service_points'],
    }),
    validator(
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
    describeRoute({
      description: 'Get list of Shipments',
      operationId: 'list_shipments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListShipmentsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Shipments',
      tags: ['shipments'],
    }),
    validator(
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
    describeRoute({
      description: 'Create one or multiple shipments.',
      operationId: 'create_shipments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateShipmentsResponseBodySchema)),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create Shipments',
      tags: ['shipments'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateShipmentsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/external_shipment_id/:external_shipment_id',
    describeRoute({
      description: 'Query Shipments created using your own custom ID convention using this endpint',
      operationId: 'get_shipment_by_external_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetShipmentByExternalIdResponseBodySchema),
              ),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Shipment By External ID',
      tags: ['shipments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/recognize',
    describeRoute({
      description:
        "The shipment-recognition API makes it easy for you to extract shipping data from unstructured text, including people's names, addresses, package weights and dimensions, insurance and delivery requirements, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's shipment-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed shipment data is returned in the same structure that's used for other ShipEngine APIs, so you can easily use the parsed data to create a shipping label.\n\n> **Note:** Shipment recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
      operationId: 'parse_shipment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                some_known_fields: {
                  description:
                    'This response is shows that the shipment-recognition API was able to recognize all the shipping entities in the text.  Notice that the `ship_from` and `service_code` fields are populated with the values that were provided in the request.\n',
                  value: {
                    entities: [
                      {
                        end_index: 11,
                        result: { unit: 'ounce', value: 4 },
                        score: 0.9805313966503588,
                        start_index: 9,
                        text: '4oz',
                        type: 'weight',
                      },
                      {
                        end_index: 36,
                        result: { height: 14, length: 5, unit: 'inch', width: 10 },
                        score: 1,
                        start_index: 28,
                        text: '5x10x14in',
                        type: 'dimensions',
                      },
                      {
                        end_index: 36,
                        result: { unit: 'inch', value: 14 },
                        score: 0.9805313966503588,
                        start_index: 33,
                        text: '14in',
                        type: 'dimension',
                      },
                      {
                        end_index: 196,
                        result: {
                          address_line1: '3800 North Lamar',
                          address_line2: 'Suite 200',
                          city_locality: 'Austin',
                          company_name: 'Adult Signature',
                          direction: 'to',
                          name: 'Margie McMiller',
                          postal_code: 78652,
                          state_province: 'TX',
                        },
                        score: 0.9281558837267101,
                        start_index: 61,
                        text: 'to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature',
                        type: 'address',
                      },
                      {
                        end_index: 78,
                        result: { value: 'Margie McMiller' },
                        score: 0.9519646137063122,
                        start_index: 64,
                        text: 'Margie McMiller',
                        type: 'person',
                      },
                      {
                        end_index: 98,
                        result: { line: 1, value: '3800 North Lamar' },
                        score: 0.9805313966503588,
                        start_index: 83,
                        text: '3800 North Lamar',
                        type: 'address_line',
                      },
                      {
                        end_index: 86,
                        result: { type: 'cardinal', value: 3800 },
                        score: 0.9805313966503588,
                        start_index: 83,
                        text: 3800,
                        type: 'number',
                      },
                      {
                        end_index: 108,
                        result: { line: 2, value: 'Suite 200' },
                        score: 1,
                        start_index: 100,
                        text: 'suite 200',
                        type: 'address_line',
                      },
                      {
                        end_index: 111,
                        result: { unit: 'inch', value: 200 },
                        score: 0.4792571878834418,
                        start_index: 106,
                        text: '200 in',
                        type: 'dimension',
                      },
                      {
                        end_index: 118,
                        result: { value: 'Austin' },
                        score: 0.9805313966503588,
                        start_index: 113,
                        text: 'austin',
                        type: 'city_locality',
                      },
                      {
                        end_index: 122,
                        result: { name: 'Texas', value: 'TX' },
                        score: 0.6082904353940255,
                        start_index: 121,
                        text: 'tx',
                        type: 'state_province',
                      },
                      {
                        end_index: 128,
                        result: { value: 78652 },
                        score: 0.9519646137063122,
                        start_index: 124,
                        text: 78652,
                        type: 'postal_code',
                      },
                      {
                        end_index: 153,
                        result: { name: 'Stamps.com', value: 'se-118608' },
                        score: 0.9519646137063122,
                        start_index: 150,
                        text: 'USPS',
                        type: 'carrier',
                      },
                      {
                        end_index: 165,
                        result: { name: 'USPS First Class Mail', value: 'usps_first_class_mail' },
                        score: 0.6082904353940255,
                        start_index: 155,
                        text: 'first class',
                        type: 'service',
                      },
                      {
                        end_index: 159,
                        result: { type: 'ordinal', value: 1 },
                        score: 0.9805313966503588,
                        start_index: 155,
                        text: 'first',
                        type: 'number',
                      },
                      {
                        end_index: 196,
                        result: { value: 'Adult Signature' },
                        score: 0.9519646137063122,
                        start_index: 182,
                        text: 'adult signature',
                        type: 'company',
                      },
                      {
                        end_index: 196,
                        result: { name: 'Adult Signature', value: 'adult_signature' },
                        score: 0.8530163983409642,
                        start_index: 182,
                        text: 'adult signature',
                        type: 'delivery_confirmation',
                      },
                      {
                        end_index: 234,
                        result: { unit: 'USD', value: 400 },
                        score: 0.8530163983409642,
                        start_index: 219,
                        text: 'insured for $400',
                        type: 'insurance',
                      },
                      {
                        end_index: 234,
                        result: { unit: 'USD', value: 400 },
                        score: 1,
                        start_index: 231,
                        text: '$400',
                        type: 'insured_value',
                      },
                    ],
                    score: 0.9031369611169101,
                    shipment: {
                      carrier_id: 'se-118608',
                      confirmation: 'adult_signature',
                      packages: [
                        {
                          dimensions: { height: 14, length: 5, unit: 'inch', width: 10 },
                          insured_value: { amount: 400, currency: 'USD' },
                          weight: { unit: 'ounce', value: 4 },
                        },
                      ],
                      service_code: 'usps_first_class_mail',
                      ship_from: {
                        address_line1: '587 Shotwell St.',
                        address_line2: 'Suite 201',
                        address_residential_indicator: 'yes',
                        city_locality: 'San Francisco',
                        company_name: 'My Awesome Store',
                        country_code: 'US',
                        phone: '555-555-5555',
                        postal_code: 94110,
                        state_province: 'CA',
                      },
                      ship_to: {
                        address_line1: '3800 North Lamar',
                        address_line2: 'Suite 200',
                        address_residential_indicator: 'unknown',
                        city_locality: 'Austin',
                        company_name: 'Adult Signature',
                        name: 'Margie McMiller',
                        postal_code: 78652,
                        state_province: 'TX',
                      },
                    },
                  },
                },
                text_only: {
                  description:
                    "This response shows that the shipment-recognition API was able to recognize all the shipping entities in the text.  Notice that the `ship_from` field is not populated, since it wasn't included in the request or in the parsed text.\n",
                  value: {
                    entities: [
                      {
                        end_index: 11,
                        result: { unit: 'ounce', value: 4 },
                        score: 0.9805313966503588,
                        start_index: 9,
                        text: '4oz',
                        type: 'weight',
                      },
                      {
                        end_index: 36,
                        result: { height: 14, length: 5, unit: 'inch', width: 10 },
                        score: 1,
                        start_index: 28,
                        text: '5x10x14in',
                        type: 'dimensions',
                      },
                      {
                        end_index: 36,
                        result: { unit: 'inch', value: 14 },
                        score: 0.9805313966503588,
                        start_index: 33,
                        text: '14in',
                        type: 'dimension',
                      },
                      {
                        end_index: 196,
                        result: {
                          address_line1: '3800 North Lamar',
                          address_line2: 'Suite 200',
                          city_locality: 'Austin',
                          company_name: 'Adult Signature',
                          direction: 'to',
                          name: 'Margie McMiller',
                          postal_code: 78652,
                          state_province: 'TX',
                        },
                        score: 0.9281558837267101,
                        start_index: 61,
                        text: 'to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature',
                        type: 'address',
                      },
                      {
                        end_index: 78,
                        result: { value: 'Margie McMiller' },
                        score: 0.9519646137063122,
                        start_index: 64,
                        text: 'Margie McMiller',
                        type: 'person',
                      },
                      {
                        end_index: 98,
                        result: { line: 1, value: '3800 North Lamar' },
                        score: 0.9805313966503588,
                        start_index: 83,
                        text: '3800 North Lamar',
                        type: 'address_line',
                      },
                      {
                        end_index: 86,
                        result: { type: 'cardinal', value: 3800 },
                        score: 0.9805313966503588,
                        start_index: 83,
                        text: 3800,
                        type: 'number',
                      },
                      {
                        end_index: 108,
                        result: { line: 2, value: 'Suite 200' },
                        score: 1,
                        start_index: 100,
                        text: 'suite 200',
                        type: 'address_line',
                      },
                      {
                        end_index: 111,
                        result: { unit: 'inch', value: 200 },
                        score: 0.4792571878834418,
                        start_index: 106,
                        text: '200 in',
                        type: 'dimension',
                      },
                      {
                        end_index: 118,
                        result: { value: 'Austin' },
                        score: 0.9805313966503588,
                        start_index: 113,
                        text: 'austin',
                        type: 'city_locality',
                      },
                      {
                        end_index: 122,
                        result: { name: 'Texas', value: 'TX' },
                        score: 0.6082904353940255,
                        start_index: 121,
                        text: 'tx',
                        type: 'state_province',
                      },
                      {
                        end_index: 128,
                        result: { value: 78652 },
                        score: 0.9519646137063122,
                        start_index: 124,
                        text: 78652,
                        type: 'postal_code',
                      },
                      {
                        end_index: 153,
                        result: { name: 'Stamps.com', value: 'se-118608' },
                        score: 0.9519646137063122,
                        start_index: 150,
                        text: 'USPS',
                        type: 'carrier',
                      },
                      {
                        end_index: 165,
                        result: { name: 'USPS First Class Mail', value: 'usps_first_class_mail' },
                        score: 0.6082904353940255,
                        start_index: 155,
                        text: 'first class',
                        type: 'service',
                      },
                      {
                        end_index: 159,
                        result: { type: 'ordinal', value: 1 },
                        score: 0.9805313966503588,
                        start_index: 155,
                        text: 'first',
                        type: 'number',
                      },
                      {
                        end_index: 196,
                        result: { value: 'Adult Signature' },
                        score: 0.9519646137063122,
                        start_index: 182,
                        text: 'adult signature',
                        type: 'company',
                      },
                      {
                        end_index: 196,
                        result: { name: 'Adult Signature', value: 'adult_signature' },
                        score: 0.8530163983409642,
                        start_index: 182,
                        text: 'adult signature',
                        type: 'delivery_confirmation',
                      },
                      {
                        end_index: 234,
                        result: { unit: 'USD', value: 400 },
                        score: 0.8530163983409642,
                        start_index: 219,
                        text: 'insured for $400',
                        type: 'insurance',
                      },
                      {
                        end_index: 234,
                        result: { unit: 'USD', value: 400 },
                        score: 1,
                        start_index: 231,
                        text: '$400',
                        type: 'insured_value',
                      },
                    ],
                    score: 0.9031369611169101,
                    shipment: {
                      carrier_id: 'se-118608',
                      confirmation: 'adult_signature',
                      packages: [
                        {
                          dimensions: { height: 14, length: 5, unit: 'inch', width: 10 },
                          insured_value: { amount: 400, currency: 'USD' },
                          weight: { unit: 'ounce', value: 4 },
                        },
                      ],
                      service_code: 'usps_first_class_mail',
                      ship_to: {
                        address_line1: '3800 North Lamar',
                        address_line2: 'Suite 200',
                        address_residential_indicator: 'unknown',
                        city_locality: 'Austin',
                        company_name: 'Adult Signature',
                        name: 'Margie McMiller',
                        postal_code: 78652,
                        state_province: 'TX',
                      },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ParseShipmentResponseBodySchema)),
            },
          },
          description:
            'Returns the parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
        },
        '400': _400ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Parse shipping info',
      tags: ['shipments'],
    }),
    validator('json', Schema.toStandardSchemaV1(ParseShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id',
    describeRoute({
      description: 'Get an individual shipment based on its ID',
      operationId: 'get_shipment_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetShipmentByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Shipment By ID',
      tags: ['shipments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id',
    describeRoute({
      description: 'Update a shipment object based on its ID',
      operationId: 'update_shipment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateShipmentResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Shipment By ID',
      tags: ['shipments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdateShipmentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipments/:shipment_id/cancel',
    describeRoute({
      description:
        'Mark a shipment cancelled, if it is no longer needed or being used by your organized. Any label associated with the shipment needs to be voided first\nAn example use case would be if a batch label creation job is going to run at a set time and only queries `pending` shipments. Marking a shipment as cancelled\nwould remove it from this process\n',
      operationId: 'cancel_shipments',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Cancel a Shipment',
      tags: ['shipments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipments/:shipment_id/rates',
    describeRoute({
      description: 'Get Rates for the shipment information associated with the shipment ID',
      operationId: 'list_shipment_rates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListShipmentRatesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Shipment Rates',
      tags: ['shipments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema }))),
    validator(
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
    describeRoute({
      description: 'Add a tag to the shipment object',
      operationId: 'tag_shipment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagShipmentResponseBodySchema)),
            },
          },
          description: 'The requested object creation was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Add Tag to Shipment',
      tags: ['shipments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shipments/:shipment_id/tags/:tag_name',
    describeRoute({
      description: 'Remove an existing tag from the Shipment object',
      operationId: 'untag_shipment',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Remove Tag from Shipment',
      tags: ['shipments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags',
    describeRoute({
      description: 'Get a list of all tags associated with an account.',
      operationId: 'list_tags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTagsResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Tags',
      tags: ['tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:tag_name',
    describeRoute({
      description: 'Create a new Tag for customizing how you track your shipments',
      operationId: 'create_tag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTagResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create a New Tag',
      tags: ['tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:tag_name',
    describeRoute({
      description: 'Delete a tag that is no longer needed',
      operationId: 'delete_tag',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete Tag',
      tags: ['tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:tag_name/:new_tag_name',
    describeRoute({
      description: 'Change a tag name while still keeping the relevant shipments attached to it',
      operationId: 'rename_tag',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Tag Name',
      tags: ['tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/ephemeral',
    describeRoute({
      description:
        'This endpoint returns a token that can be passed to an application for authorized access.  The lifetime of this token is 10 seconds.',
      operationId: 'tokens_get_ephemeral_token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TokensGetEphemeralTokenResponseBodyYamlSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Ephemeral Token',
      tags: ['tokens'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(RedirectSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tracking',
    describeRoute({
      description: 'Retrieve package tracking information',
      operationId: 'get_tracking_log',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTrackingLogResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Tracking Information',
      tags: ['tracking'],
    }),
    validator(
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
    describeRoute({
      description:
        'Allows you to subscribe to tracking updates for a package. You specify the carrier_code and tracking_number of the package,\nand receive notifications via webhooks whenever the shipping status changes.\n',
      operationId: 'start_tracking',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Start Tracking a Package',
      tags: ['tracking'],
    }),
    validator(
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
    describeRoute({
      description: 'Unsubscribe from tracking updates for a package.',
      operationId: 'stop_tracking',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Stop Tracking a Package',
      tags: ['tracking'],
    }),
    validator(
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
  .get(
    '/v1/warehouses',
    describeRoute({
      description: 'Retrieve a list of warehouses associated with this account.',
      operationId: 'list_warehouses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWarehousesResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'List Warehouses',
      tags: ['warehouses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/warehouses',
    describeRoute({
      description:
        'Create a warehouse location that you can use to create shipping items by simply passing in the generated warehouse id.\nIf the return address is not supplied in the request body then it is assumed that the origin address is the return address as well\n',
      operationId: 'create_warehouse',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateWarehouseResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create Warehouse',
      tags: ['warehouses'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWarehouseRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_id',
    describeRoute({
      description: 'Retrieve warehouse data based on the warehouse ID',
      operationId: 'get_warehouse_by_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetWarehouseByIdResponseBodySchema)),
            },
          },
          description: 'The request was a success.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get Warehouse By Id',
      tags: ['warehouses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id',
    describeRoute({
      description: 'Update Warehouse object information',
      operationId: 'update_warehouse',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Warehouse By Id',
      tags: ['warehouses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWarehouseRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/warehouses/:warehouse_id',
    describeRoute({
      description: 'Delete a warehouse by ID',
      operationId: 'delete_warehouse',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Delete Warehouse By ID',
      tags: ['warehouses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouses/:warehouse_id/settings',
    describeRoute({
      description: 'Update Warehouse settings object information',
      operationId: 'update_warehouse_settings',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)),
            },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(EmptyResponseBodySchema)) },
          },
          description: 'The request was successful.',
        },
        '400': _400ErrorResponseResponse,
        '404': _404ErrorResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update Warehouse Settings',
      tags: ['warehouses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWarehouseSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
