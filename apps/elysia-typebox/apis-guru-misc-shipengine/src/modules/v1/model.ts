import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  list_batchesQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'open',
          'queued',
          'processing',
          'completed',
          'completed_with_errors',
          'archived',
          'notifying',
          'invalid',
        ],
        {
          title: 'batch_status',
          description: 'The possible batch status values',
          default: undefined,
        },
      ),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 }),
    ),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'sort_dir',
        description:
          'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
        default: undefined,
      }),
    ),
    batch_number: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['ship_date', 'processed_at', 'created_at'], {
        title: 'batches_sort_by',
        description: 'The possible batches sort by values',
        default: undefined,
      }),
    ),
  }),
  get_batch_by_external_idParams: t.Object({ external_batch_id: t.String() }),
  get_batch_by_idParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_batchParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  delete_batchParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  add_to_batchParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_batch_errorsParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_batch_errorsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    pagesize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  }),
  process_batchParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  remove_from_batchParams: t.Object({
    batch_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_carrier_by_idParams: t.Object({
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  add_funds_to_carrierParams: t.Object({
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_carrier_optionsParams: t.Object({
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_carrier_package_typesParams: t.Object({
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_carrier_servicesParams: t.Object({
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  connect_carrierParams: t.Object({
    carrier_name: t.UnionEnum(
      [
        'access_worldwide',
        'amazon_buy_shipping',
        'amazon_shipping_uk',
        'apc',
        'asendia',
        'australia_post',
        'canada_post',
        'dhl_ecommerce',
        'dhl_express',
        'dhl_express_au',
        'dhl_express_ca',
        'dhl_express_uk',
        'dpd',
        'endicia',
        'fedex',
        'fedex_uk',
        'firstmile',
        'imex',
        'newgistics',
        'ontrac',
        'purolator_canada',
        'royal_mail',
        'rr_donnelley',
        'seko',
        'sendle',
        'stamps_com',
        'ups',
      ],
      {
        title: 'carrier_name',
        description: 'The shipping carriers that are supported by ShipEngine',
        default: undefined,
      },
    ),
  }),
  disconnect_carrierParams: t.Object({
    carrier_name: t.UnionEnum(
      [
        'access_worldwide',
        'amazon_buy_shipping',
        'amazon_shipping_uk',
        'apc',
        'asendia',
        'australia_post',
        'canada_post',
        'dhl_ecommerce',
        'dhl_express',
        'dhl_express_au',
        'dhl_express_ca',
        'dhl_express_uk',
        'dpd',
        'endicia',
        'fedex',
        'fedex_uk',
        'firstmile',
        'imex',
        'newgistics',
        'ontrac',
        'purolator_canada',
        'royal_mail',
        'rr_donnelley',
        'seko',
        'sendle',
        'stamps_com',
        'ups',
      ],
      {
        title: 'carrier_name',
        description: 'The shipping carriers that are supported by ShipEngine',
        default: undefined,
      },
    ),
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_carrier_settingsParams: t.Object({
    carrier_name: t.UnionEnum(['dhl_express', 'fedex', 'newgistics', 'ups'], {
      title: 'carrier_name_with_settings',
      description: 'The shipping carriers for which ShipEngine supports carrier settings',
      default: undefined,
    }),
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_carrier_settingsParams: t.Object({
    carrier_name: t.UnionEnum(['dhl_express', 'fedex', 'newgistics', 'ups'], {
      title: 'carrier_name_with_settings',
      description: 'The shipping carriers for which ShipEngine supports carrier settings',
      default: undefined,
    }),
    carrier_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  download_fileParams: t.Object({ subdir: t.String(), filename: t.String(), dir: t.String() }),
  download_fileQuery: t.Object({
    download: t.Optional(t.String()),
    rotation: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  get_webhook_by_idParams: t.Object({
    webhook_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_webhookParams: t.Object({
    webhook_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  delete_webhookParams: t.Object({
    webhook_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_labelsQuery: t.Object({
    label_status: t.Optional(
      t.UnionEnum(['processing', 'completed', 'error', 'voided'], {
        title: 'label_status',
        description:
          'The possible statuses that a [shipping label](https://www.shipengine.com/docs/labels/create-a-label/) can be in.\n\n|Status       |Description\n|:------------|:-----------------------------------------------------\n|`processing` |When labels are created in a [batch](https://www.shipengine.com/docs/labels/bulk/), it may take a few minutes for all of the labels in the batch to be created.  During this period, they will be in `processing` status.\n|`completed`  |The label was successfully created\n|`error`      |The label could not be created due to an error, such as an invalid delivery address\n|`voided`     |The label has been [voided](https://www.shipengine.com/docs/labels/voiding/)\n',
        default: undefined,
      }),
    ),
    service_code: t.Optional(
      t.String({
        pattern: '^[a-z0-9]+(_[a-z0-9-]+)* ?$',
        example: 'usps_first_class_mail',
        title: 'service_code',
        description:
          'A [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/), such as `fedex_ground`, `usps_first_class_mail`, `flat_rate_envelope`, etc.\n',
      }),
    ),
    carrier_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    tracking_number: t.Optional(t.String({ minLength: 1 })),
    batch_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    rate_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    shipment_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    warehouse_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    created_at_start: t.Optional(t.Date()),
    created_at_end: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 }),
    ),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'sort_dir',
        description:
          'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
        default: undefined,
      }),
    ),
    sort_by: t.Optional(t.UnionEnum(['modified_at', 'created_at'], { default: 'created_at' })),
  }),
  get_label_by_external_shipment_idParams: t.Object({ external_shipment_id: t.String() }),
  get_label_by_external_shipment_idQuery: t.Object({
    label_download_type: t.Optional(
      t.UnionEnum(['url', 'inline'], {
        title: 'label_download_type',
        description:
          'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
        default: undefined,
      }),
    ),
  }),
  create_label_from_rateParams: t.Object({
    rate_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  create_label_from_shipmentParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_label_by_idParams: t.Object({
    label_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_label_by_idQuery: t.Object({
    label_download_type: t.Optional(
      t.UnionEnum(['url', 'inline'], {
        title: 'label_download_type',
        description:
          'There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n',
        default: undefined,
      }),
    ),
  }),
  create_return_labelParams: t.Object({
    label_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_tracking_log_from_labelParams: t.Object({
    label_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  void_labelParams: t.Object({
    label_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_manifestsQuery: t.Object({
    warehouse_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    ship_date_start: t.Optional(t.Date()),
    ship_date_end: t.Optional(t.Date()),
    created_at_start: t.Optional(t.Date()),
    created_at_end: t.Optional(t.Date()),
    carrier_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 }),
    ),
    label_ids: t.Optional(
      t.Array(
        t.String({
          pattern: '^se(-[a-z0-9]+)+$',
          minLength: 1,
          maxLength: 25,
          example: 'se-28529731',
          title: 'se_id',
          description:
            'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
        }),
        { description: 'Array of label ids' },
      ),
    ),
  }),
  get_manifest_request_by_idParams: t.Object({
    manifest_request_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_manifest_by_idParams: t.Object({
    manifest_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  get_package_type_by_idParams: t.Object({
    package_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_package_typeParams: t.Object({
    package_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  delete_package_typeParams: t.Object({
    package_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_scheduled_pickupsQuery: t.Object({
    carrier_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    warehouse_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    created_at_start: t.Optional(t.Date()),
    created_at_end: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 }),
    ),
  }),
  get_pickup_by_idParams: t.Object({
    pickup_id: t.String({
      minLength: 4,
      example: 'pik_3YcKU5zdtJuCqoeNwyqqbW',
      title: 'pickup_resource_id',
      description: 'Pickup Resource ID',
    }),
  }),
  delete_scheduled_pickupParams: t.Object({
    pickup_id: t.String({
      minLength: 4,
      example: 'pik_3YcKU5zdtJuCqoeNwyqqbW',
      title: 'pickup_resource_id',
      description: 'Pickup Resource ID',
    }),
  }),
  get_rate_by_idParams: t.Object({
    rate_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  service_points_get_by_idParams: t.Object({
    carrier_code: t.String({ minLength: 1 }),
    country_code: t.String({ minLength: 2, maxLength: 2 }),
    service_point_id: t.String(),
  }),
  list_shipmentsQuery: t.Object({
    shipment_status: t.Optional(
      t.UnionEnum(['pending', 'processing', 'label_purchased', 'cancelled'], {
        title: 'shipment_status',
        description: 'The possible shipment status values',
        default: undefined,
      }),
    ),
    batch_id: t.Optional(
      t.String({
        pattern: '^se(-[a-z0-9]+)+$',
        minLength: 1,
        maxLength: 25,
        example: 'se-28529731',
        title: 'se_id',
        description:
          'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
      }),
    ),
    tag: t.Optional(t.String({ minLength: 1 })),
    created_at_start: t.Optional(t.Date()),
    created_at_end: t.Optional(t.Date()),
    modified_at_start: t.Optional(t.Date()),
    modified_at_end: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 25 }),
    ),
    sales_order_id: t.Optional(t.String()),
    sort_dir: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'sort_dir',
        description:
          'Controls the sort order of queries\n\n|Value     |Description\n|:---------|:-----------------------------------------------------\n|`asc`     |Return results in ascending order\n|`desc`    |Return results in descending order\n',
        default: undefined,
      }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['modified_at', 'created_at'], {
        title: 'shipments_sort_by',
        description: 'The possible shipments sort by values',
        default: undefined,
      }),
    ),
  }),
  get_shipment_by_external_idParams: t.Object({ external_shipment_id: t.String() }),
  get_shipment_by_idParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_shipmentParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  cancel_shipmentsParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_shipment_ratesParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  list_shipment_ratesQuery: t.Object({ created_at_start: t.Optional(t.Date()) }),
  tag_shipmentParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
    tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
  }),
  untag_shipmentParams: t.Object({
    shipment_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
    tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
  }),
  create_tagParams: t.Object({
    tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
  }),
  delete_tagParams: t.Object({
    tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
  }),
  rename_tagParams: t.Object({
    tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
    new_tag_name: t.String({
      minLength: 1,
      example: 'Fragile',
      title: 'tag_name',
      description:
        'Tags are arbitrary strings that you can use to categorize shipments.  For example, you may want to use tags to distinguish between domestic and international shipments, or between insured and uninsured shipments.  Or maybe you want to create a tag for each of your customers so you can easily retrieve every shipment for a customer.\n',
    }),
  }),
  tokens_get_ephemeral_tokenQuery: t.Object({
    redirect: t.Optional(
      t.Literal('shipengine-dashboard', {
        title: 'redirect',
        description: 'The resource to return a redirect URL to.',
      }),
    ),
  }),
  get_tracking_logQuery: t.Object({
    carrier_code: t.Optional(t.String({ minLength: 1 })),
    tracking_number: t.Optional(t.String({ minLength: 1 })),
  }),
  start_trackingQuery: t.Object({
    carrier_code: t.Optional(t.String({ minLength: 1 })),
    tracking_number: t.Optional(t.String({ minLength: 1 })),
  }),
  stop_trackingQuery: t.Object({
    carrier_code: t.Optional(t.String({ minLength: 1 })),
    tracking_number: t.Optional(t.String({ minLength: 1 })),
  }),
  get_warehouse_by_idParams: t.Object({
    warehouse_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_warehouseParams: t.Object({
    warehouse_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  delete_warehouseParams: t.Object({
    warehouse_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
  update_warehouse_settingsParams: t.Object({
    warehouse_id: t.String({
      pattern: '^se(-[a-z0-9]+)+$',
      minLength: 1,
      maxLength: 25,
      example: 'se-28529731',
      title: 'se_id',
      description:
        'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
