import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  CreateLabelFromShipmentResponseBodySchema,
  CreateLabelRequestBodySchema,
  CreateLabelResponseBodySchema,
  CreateManifestRequestBodySchema,
  CreateManifestResponseBodySchema,
  CreatePackageTypeRequestBodySchema,
  CreatePackageTypeResponseBodySchema,
  CreateReturnLabelResponseBodySchema,
  CreateShipmentsRequestBodySchema,
  CreateShipmentsResponseBodySchema,
  CreateTagResponseBodySchema,
  CreateWarehouseRequestBodySchema,
  CreateWarehouseResponseBodySchema,
  CreateWebhookRequestBodySchema,
  CreateWebhookResponseBodySchema,
  DateTimeSchema,
  DeletePickupByIdResponseBodySchema,
  DisconnectInsurerResponseBodySchema,
  DisplaySchemeSchema,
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
  ImageIdSchema,
  LabelChargeEventSchema,
  LabelDownloadTypeSchema,
  LabelFormatSchema,
  LabelLayoutSchema,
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
  UrlSchema,
  ValidateAddressRequestBodySchema,
  ValidateAddressResponseBodySchema,
  ValidateAddressSchema,
  VoidLabelResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  putV1AddressesRecognize: t.procedure
    .input(ParseAddressRequestBodySchema)
    .output(ParseAddressResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AddressesValidate: t.procedure
    .input(ValidateAddressRequestBodySchema)
    .output(ValidateAddressResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Batches: t.procedure
    .input(
      type({
        'status?': BatchStatusSchema,
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'sort_dir?': SortDirSchema,
        'batch_number?': 'string',
        'sort_by?': BatchesSortBySchema,
      }),
    )
    .output(ListBatchesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Batches: t.procedure
    .input(CreateBatchRequestBodySchema)
    .output(CreateBatchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesExternalBatchIdExternalBatchId: t.procedure
    .input(type({ external_batch_id: 'string' }))
    .output(GetBatchByExternalIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchId: t.procedure
    .input(type({ batch_id: SeIdSchema }))
    .output(GetBatchByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BatchesBatchId: t.procedure
    .input(type({ batch_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchId: t.procedure
    .input(type({ batch_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdAdd: t.procedure
    .input(type({ batch_id: SeIdSchema, body: AddToBatchRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchIdErrors: t.procedure
    .input(
      type({
        batch_id: SeIdSchema,
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pagesize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(ListBatchErrorsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdProcessLabels: t.procedure
    .input(
      type({
        batch_id: SeIdSchema,
        'display_scheme?': DisplaySchemeSchema.describe(
          'The display format that the label should be shown in.',
        ),
        'label_format?': LabelFormatSchema,
        'label_layout?': LabelLayoutSchema,
        'ship_date?': DateTimeSchema.describe('The Ship date the batch is being processed for'),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdRemove: t.procedure
    .input(type({ batch_id: SeIdSchema, body: RemoveFromBatchRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Carriers: t.procedure.output(GetCarriersResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CarriersCarrierId: t.procedure
    .input(type({ carrier_id: SeIdSchema }))
    .output(GetCarrierByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CarriersCarrierIdAddFunds: t.procedure
    .input(type({ carrier_id: SeIdSchema, body: AddFundsToCarrierRequestBodySchema }))
    .output(AddFundsToCarrierResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdOptions: t.procedure
    .input(type({ carrier_id: SeIdSchema }))
    .output(GetCarrierOptionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdPackages: t.procedure
    .input(type({ carrier_id: SeIdSchema }))
    .output(ListCarrierPackageTypesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdServices: t.procedure
    .input(type({ carrier_id: SeIdSchema }))
    .output(ListCarrierServicesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCarriersCarrierName: t.procedure
    .input(type({ carrier_name: CarrierNameSchema, body: ConnectCarrierRequestBodySchema }))
    .output(ConnectCarrierResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsCarriersCarrierNameCarrierId: t.procedure
    .input(type({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(type({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }))
    .output(GetCarrierSettingsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(
      type({
        carrier_name: CarrierNameWithSettingsSchema,
        carrier_id: SeIdSchema,
        body: UpdateCarrierSettingsRequestBodySchema,
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsInsuranceShipsurance: t.procedure
    .input(ConnectInsurerRequestBodySchema)
    .output(ConnectInsurerResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsInsuranceShipsurance: t.procedure
    .output(DisconnectInsurerResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DownloadsDirSubdirFilename: t.procedure
    .input(
      type({
        subdir: 'string',
        filename: 'string',
        dir: 'string',
        'download?': 'string',
        'rotation?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooks: t.procedure.output(ListWebhooksResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EnvironmentWebhooks: t.procedure
    .input(CreateWebhookRequestBodySchema)
    .output(CreateWebhookResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: SeIdSchema }))
    .output(GetWebhookByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: SeIdSchema,
        'url?': UrlSchema.describe('The url that the wehbook sends the request'),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1InsuranceShipsuranceAddFunds: t.procedure
    .input(AddFundsToInsuranceRequestBodySchema)
    .output(AddFundsToInsuranceResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InsuranceShipsuranceBalance: t.procedure
    .output(GetInsuranceBalanceResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Labels: t.procedure
    .input(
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
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'sort_dir?': SortDirSchema,
        'sort_by?': "'modified_at' | 'created_at'",
      }),
    )
    .output(ListLabelsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Labels: t.procedure
    .input(CreateLabelRequestBodySchema)
    .output(CreateLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsExternalShipmentIdExternalShipmentId: t.procedure
    .input(
      type({ external_shipment_id: 'string', 'label_download_type?': LabelDownloadTypeSchema }),
    )
    .output(GetLabelByExternalShipmentIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsRatesRateId: t.procedure
    .input(type({ rate_id: SeIdSchema, body: CreateLabelFromRateRequestBodySchema }))
    .output(CreateLabelFromRateResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsShipmentShipmentId: t.procedure
    .input(
      type({
        shipment_id: SeIdSchema,
        'display_scheme?': DisplaySchemeSchema.describe(
          'The display format that the label should be shown in.',
        ),
        'label_download_type?': LabelDownloadTypeSchema,
        'label_format?': LabelFormatSchema,
        'label_layout?': LabelLayoutSchema,
        'validate_address?': ValidateAddressSchema,
      }),
    )
    .output(CreateLabelFromShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelId: t.procedure
    .input(type({ label_id: SeIdSchema, 'label_download_type?': LabelDownloadTypeSchema }))
    .output(GetLabelByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsLabelIdReturn: t.procedure
    .input(
      type({
        label_id: SeIdSchema,
        'charge_event?': LabelChargeEventSchema.describe('The label charge event.\n'),
        'display_scheme?': DisplaySchemeSchema.describe(
          'The display format that the label should be shown in.',
        ),
        'label_download_type?': LabelDownloadTypeSchema,
        'label_format?': LabelFormatSchema.describe(
          'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
        ),
        'label_image_id?': type(ImageIdSchema)
          .or('null')
          .describe('The label image resource that was used to create a custom label image.'),
        'label_layout?': LabelLayoutSchema.describe(
          'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
        ),
      }),
    )
    .output(CreateReturnLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelIdTrack: t.procedure
    .input(type({ label_id: SeIdSchema }))
    .output(GetTrackingLogFromLabelResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LabelsLabelIdVoid: t.procedure
    .input(type({ label_id: SeIdSchema }))
    .output(VoidLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Manifests: t.procedure
    .input(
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
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'label_ids?': type(
          type('string')
            .and(/^se(-[a-z0-9]+)+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
            .describe(
              'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
            ),
        )
          .array()
          .describe('Array of label ids'),
      }),
    )
    .output(ListManifestsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Manifests: t.procedure
    .input(CreateManifestRequestBodySchema)
    .output(CreateManifestResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsRequestsManifestRequestId: t.procedure
    .input(type({ manifest_request_id: SeIdSchema }))
    .output(CreateManifestResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsManifestId: t.procedure
    .input(type({ manifest_id: SeIdSchema }))
    .output(GetManifestByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Packages: t.procedure.output(ListPackageTypesResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Packages: t.procedure
    .input(CreatePackageTypeRequestBodySchema)
    .output(CreatePackageTypeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackagesPackageId: t.procedure
    .input(type({ package_id: SeIdSchema }))
    .output(GetPackageTypeByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PackagesPackageId: t.procedure
    .input(type({ package_id: SeIdSchema, body: UpdatePackageTypeRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackagesPackageId: t.procedure
    .input(type({ package_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Pickups: t.procedure
    .input(
      type({
        'carrier_id?': SeIdSchema,
        'warehouse_id?': SeIdSchema,
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(GetPickupsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pickups: t.procedure
    .input(SchedulePickupRequestBodySchema)
    .output(SchedulePickupResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PickupsPickupId: t.procedure
    .input(type({ pickup_id: PickupResourceIdSchema }))
    .output(GetPickupByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PickupsPickupId: t.procedure
    .input(type({ pickup_id: PickupResourceIdSchema }))
    .output(DeletePickupByIdResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Rates: t.procedure
    .input(CalculateRatesRequestBodySchema)
    .output(CalculateRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesBulk: t.procedure
    .input(CompareBulkRatesRequestBodySchema)
    .output(CompareBulkRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesEstimate: t.procedure
    .input(EstimateRatesRequestBodySchema)
    .output(EstimateRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RatesRateId: t.procedure
    .input(type({ rate_id: SeIdSchema }))
    .output(GetRateByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicePointsList: t.procedure
    .input(GetServicePointsRequestSchema)
    .output(ListServicePointsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicePointsCarrierCodeCountryCodeServicePointId: t.procedure
    .input(
      type({
        carrier_code: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        country_code: type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        service_point_id: 'string',
      }),
    )
    .output(GetServicePointByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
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
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'sales_order_id?': 'string',
        'sort_dir?': SortDirSchema,
        'sort_by?': ShipmentsSortBySchema,
      }),
    )
    .output(ListShipmentsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipments: t.procedure
    .input(CreateShipmentsRequestBodySchema)
    .output(CreateShipmentsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsExternalShipmentIdExternalShipmentId: t.procedure
    .input(type({ external_shipment_id: 'string' }))
    .output(GetShipmentByExternalIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsRecognize: t.procedure
    .input(ParseShipmentRequestBodySchema)
    .output(ParseShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentId: t.procedure
    .input(type({ shipment_id: SeIdSchema }))
    .output(GetShipmentByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentId: t.procedure
    .input(type({ shipment_id: SeIdSchema, body: UpdateShipmentRequestBodySchema }))
    .output(UpdateShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentIdCancel: t.procedure
    .input(type({ shipment_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentIdRates: t.procedure
    .input(
      type({
        shipment_id: SeIdSchema,
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListShipmentRatesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(type({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
    .output(TagShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(type({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(ListTagsResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TagsTagName: t.procedure
    .input(type({ tag_name: TagNameSchema }))
    .output(CreateTagResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagName: t.procedure
    .input(type({ tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagNameNewTagName: t.procedure
    .input(type({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensEphemeral: t.procedure
    .input(type({ 'redirect?': RedirectSchema }))
    .output(TokensGetEphemeralTokenResponseBodyYamlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tracking: t.procedure
    .input(
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetTrackingLogResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStart: t.procedure
    .input(
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStop: t.procedure
    .input(
      type({
        'carrier_code?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tracking_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure.output(ListWarehousesResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Warehouses: t.procedure
    .input(CreateWarehouseRequestBodySchema)
    .output(CreateWarehouseResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseId: t.procedure
    .input(type({ warehouse_id: SeIdSchema }))
    .output(GetWarehouseByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseId: t.procedure
    .input(type({ warehouse_id: SeIdSchema, body: UpdateWarehouseRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WarehousesWarehouseId: t.procedure
    .input(type({ warehouse_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseIdSettings: t.procedure
    .input(
      type({
        warehouse_id: SeIdSchema,
        'is_default?': type('boolean | null').describe('The default property on the warehouse.'),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
