import { Type, type Static } from 'typebox'

export const InventoryFilterCriteriaSchema = Type.Object(
  {
    listingFormat: Type.Optional(
      Type.String({
        description:
          "The type of buying option for the order. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ListingFormatEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'InventoryFilterCriteria',
    description:
      'The container for the filter fields. This container is used to set the filter criteria for the order report. A seller can retrieve listings for a specified format.',
  },
)

export type InventoryFilterCriteria = Static<typeof InventoryFilterCriteriaSchema>

export const CreateInventoryTaskRequestSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The feed type associated with the inventory task you are about to create. Use a <strong>feedType</strong> that is available for your API. Presently, only one feed type is available:<ul><li><code>LMS_ACTIVE_INVENTORY_REPORT</code></li></ul><br/>See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
      }),
    ),
    filterCriteria: Type.Optional(InventoryFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
      }),
    ),
  },
  { ref: 'CreateInventoryTaskRequest' },
)

export type CreateInventoryTaskRequest = Static<typeof CreateInventoryTaskRequestSchema>

export const DateRangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({
        description:
          'The beginning date in the range. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.<br /><br /><b>Format: </b>UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> <b> For example: </b> Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021  <br /><code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>    ',
      }),
    ),
    to: Type.Optional(
      Type.String({
        description:
          'The end date for the date range, which is inclusive. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.  <br /><br /> <b> For example: </b> <br /><br />Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021 <br /> <code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>  ',
      }),
    ),
  },
  { ref: 'DateRange', description: 'The type that defines the fields for a date range.' },
)

export type DateRange = Static<typeof DateRangeSchema>

export const OrderFilterCriteriaSchema = Type.Object(
  {
    creationDateRange: Type.Optional(DateRangeSchema),
    modifiedDateRange: Type.Optional(DateRangeSchema),
    orderStatus: Type.Optional(
      Type.String({
        description:
          "The order status of the orders returned. If the filter is omitted from createOrderTask call, orders that are in both <code>ACTIVE </code>and<code> COMPLETED</code> states are returned. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:OrderStatusEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'OrderFilterCriteria',
    description: 'The type that defines the fields for the order filters.',
  },
)

export type OrderFilterCriteria = Static<typeof OrderFilterCriteriaSchema>

export const CreateOrderTaskRequestSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The feed type associated with the task. The only presently supported value is <code>LMS_ORDER_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
      }),
    ),
    filterCriteria: Type.Optional(OrderFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          "The schema version of the LMS OrderReport. For the <code>LMS_ORDER_REPORT</code> feed type, see the <a href=\"/devzone/merchant-data/CallRef/OrderReport.html#OrderReport\">OrderReport</a> reference page to see the present schema version. The <b> schemaVersion</b> value is the version number shown at the top of the <b> OrderReport</b> page. <br /><br /><b>Restriction: </b> This value must be 1113 or higher. The OrderReport schema version is updated about every two weeks. All version numbers are odd numbers (even numbers are skipped). For example, the next release version after '1113' is '1115'.",
      }),
    ),
  },
  {
    ref: 'CreateOrderTaskRequest',
    description: 'The type that defines the fields for the <b> createOrderTask</b> request.',
  },
)

export type CreateOrderTaskRequest = Static<typeof CreateOrderTaskRequestSchema>

export const CustomerServiceMetricsFilterCriteriaSchema = Type.Object(
  {
    customerServiceMetricType: Type.Optional(
      Type.String({
        description:
          "An enumeration value that specifies the customer service metric that eBay tracks to measure seller performance. See <strong>CustomerServiceMetricTypeEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:CustomerServiceMetricTypeEnum'>eBay API documentation</a>",
      }),
    ),
    evaluationMarketplaceId: Type.Optional(
      Type.String({
        description:
          "An enumeration value that specifies the eBay marketplace where the evaluation occurs. See <strong>MarketplaceIdEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/bas:MarketplaceIdEnum'>eBay API documentation</a>",
      }),
    ),
    listingCategories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of listing category IDs on which the service metric is measured. A seller can use one or more L1 (top-level) eBay categories to get metrics specific to those L1 categories. The Category IDs for each L1 category are required. Category ID values for L1 categories can be retrieved using the Taxonomy API.<p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_AS_DESCRIBED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>',
      }),
    ),
    shippingRegions: Type.Optional(
      Type.Array(
        Type.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ShippingRegionTypeEnum'>eBay API documentation</a>",
        }),
        {
          description:
            'A list of shipping region enumeration values on which the service metric is measured. This comma delimited array allows the seller to customize the report to focus on domestic or international shipping. <p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_RECEIVED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>See <strong>ShippingRegionTypeEnum</strong> for values',
        },
      ),
    ),
  },
  {
    ref: 'CustomerServiceMetricsFilterCriteria',
    description:
      'A complex data type that filters data for report creation. See <strong>CustomerServiceMetricsFilterCriteria</strong> for fields and descriptions.',
  },
)

export type CustomerServiceMetricsFilterCriteria = Static<
  typeof CustomerServiceMetricsFilterCriteriaSchema
>

export const CreateServiceMetricsTaskRequestSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The <strong>feedType</strong> specified for the task. The report lists the transaction details that contribute to the service metrics evaluation. Supported types include:<p><code>CUSTOMER_SERVICE_METRICS_REPORT</code></p>',
      }),
    ),
    filterCriteria: Type.Optional(CustomerServiceMetricsFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The version number of the file format. <p><b>Valid value: </b><code>1.0</code><p>',
      }),
    ),
  },
  {
    ref: 'CreateServiceMetricsTaskRequest',
    description:
      'The type that defines the fields for the Customer Service Metric reports generated with the Feed API.',
  },
)

export type CreateServiceMetricsTaskRequest = Static<typeof CreateServiceMetricsTaskRequestSchema>

export const CreateTaskRequestSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The feed type associated with the task. Only use a <strong>feedType</strong> that is available for your API. Available feed types:<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#trading-upload-feed-types" target="_blank">Inventory upload feed types</a></li><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-upload-feed-types" target="_blank">Fulfillment upload feed types</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#availabl" target="_blank">Seller Hub feed types</a></li></ul>',
      }),
    ),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
      }),
    ),
  },
  {
    ref: 'CreateTaskRequest',
    description: 'The type that defines the fields for the <b> createTask</b> method.',
  },
)

export type CreateTaskRequest = Static<typeof CreateTaskRequestSchema>

export const CreateUserScheduleRequestSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The name of the feed type for the created schedule. Match the <strong>feed_type</strong> from the schedule template associated with this schedule.',
      }),
    ),
    preferredTriggerDayOfMonth: Type.Optional(
      Type.Integer({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Minimum: </b>1<br /><br /><b>Maximum: </b>31',
      }),
    ),
    preferredTriggerDayOfWeek: Type.Optional(
      Type.String({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      }),
    ),
    preferredTriggerHour: Type.Optional(
      Type.String({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code>',
      }),
    ),
    scheduleEndDate: Type.Optional(
      Type.String({
        description:
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code>2021-10-10T10Z</code>',
      }),
    ),
    scheduleName: Type.Optional(
      Type.String({
        description: 'The schedule name assigned by the user for the created schedule.',
      }),
    ),
    scheduleStartDate: Type.Optional(
      Type.String({
        description:
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
      }),
    ),
    scheduleTemplateId: Type.Optional(
      Type.String({
        description:
          'The ID of the template associated with the schedule ID. You can get this ID from the documentation or by calling the <strong>getScheduleTemplates</strong> method. This method requires a schedule template ID that is <code>ACTIVE</code>.',
      }),
    ),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The schema version of the schedule feedType. This field is required if the <strong>feedType</strong> has a schema version.<br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
      }),
    ),
  },
  {
    ref: 'CreateUserScheduleRequest',
    description: 'The type that defines the fields for the <strong>createSchedule</strong> method.',
  },
)

export type CreateUserScheduleRequest = Static<typeof CreateUserScheduleRequestSchema>

export const ServiceMetricsTaskSchema = Type.Object(
  {
    completionDate: Type.Optional(
      Type.String({
        description:
          'The timestamp when the customer service metrics task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This field is only returned if the status is one of the two completed values. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({ description: 'The date the customer service metrics task was created.' }),
    ),
    detailHref: Type.Optional(
      Type.String({
        description:
          'The relative <strong>getCustomerServiceMetricTask</strong> call URI path to retrieve the corresponding task.',
      }),
    ),
    feedType: Type.Optional(
      Type.String({ description: 'The feed type associated with the task.' }),
    ),
    filterCriteria: Type.Optional(CustomerServiceMetricsFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The schema version number of the file format. If omitted, the default value is used. <p><b>Default value: </b><code>1.0</code><p>',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "An enumeration value that indicates the state of the task. See <strong>FeedStatusEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      }),
    ),
    taskId: Type.Optional(Type.String({ description: 'The unique eBay-assigned ID of the task.' })),
  },
  { ref: 'ServiceMetricsTask' },
)

export type ServiceMetricsTask = Static<typeof ServiceMetricsTaskSchema>

export const CustomerServiceMetricTaskCollectionSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'The URI of the current page of results.' })),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Even though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the limit value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getCustomerServiceMetricTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The relative path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before returning the first result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The URI for the previous page of results. This parameter is returned if a previous page of results from the result set exists.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(ServiceMetricsTaskSchema, {
        description:
          'An array of the customer service tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of tasks that match the criteria.' }),
    ),
  },
  { ref: 'CustomerServiceMetricTaskCollection' },
)

export type CustomerServiceMetricTaskCollection = Static<
  typeof CustomerServiceMetricTaskCollectionSchema
>

export const ErrorParameterSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The object of the error.' })),
    value: Type.Optional(Type.String({ description: 'The value of the object.' })),
  },
  { ref: 'ErrorParameter' },
)

export type ErrorParameter = Static<typeof ErrorParameterSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'Identifies the type of erro.' })),
    domain: Type.Optional(
      Type.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: Type.Optional(Type.Integer({ description: 'A unique number to identify the error.' })),
    inputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: Type.Optional(
      Type.String({ description: 'A more detailed explanation of the error.' }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { ref: 'Error', description: 'This type defines the fields that can be returned in an error.' },
)

export type Error = Static<typeof ErrorSchema>

export const FormDataContentDispositionSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({
        description:
          'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
      }),
    ),
    fileName: Type.Optional(
      Type.String({
        description:
          'The name of the file including its extension (for example, xml or csv) to be uploaded.',
      }),
    ),
    modificationDate: Type.Optional(
      Type.String({
        description:
          'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A content identifier. The only presently supported name is <code>file</code>.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The parameters you want associated with the file.',
      }),
    ),
    readDate: Type.Optional(
      Type.String({
        description:
          'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'The size of the file.' })),
    type: Type.Optional(
      Type.String({
        description: 'The file type. The only presently supported type is <code>form-data</code>.',
      }),
    ),
  },
  { ref: 'FormDataContentDisposition', description: 'The metadata for the file.' },
)

export type FormDataContentDisposition = Static<typeof FormDataContentDispositionSchema>

export const UploadSummarySchema = Type.Object(
  {
    failureCount: Type.Optional(
      Type.Integer({
        description:
          'The number of records, such as the number of listings created or the number of pictures uploaded to a listing, that failed to process during the upload feed. Check the response file and correct any issues mentioned. If the feed fails before processing, no response file is provided. In this case check the REST output response.',
      }),
    ),
    successCount: Type.Optional(
      Type.Integer({
        description:
          'The number of records that were successfully processed during the upload feed.',
      }),
    ),
  },
  {
    ref: 'UploadSummary',
    description:
      'This container provides summary information on an upload feed (not applicable for download feed types).',
  },
)

export type UploadSummary = Static<typeof UploadSummarySchema>

export const InventoryTaskSchema = Type.Object(
  {
    completionDate: Type.Optional(
      Type.String({
        description:
          'The timestamp when the task <strong>status</strong> went into the <code>COMPLETED</code>, <code>COMPLETED_WITH_ERROR</code>, or <code>PARTIALLY_PROCESSED</code> state. This field is only returned if the status is one of the three completed values.',
      }),
    ),
    creationDate: Type.Optional(Type.String({ description: 'The date the task was created.' })),
    detailHref: Type.Optional(
      Type.String({
        description:
          'The path to the call URI used to retrieve the task. This field points to the <strong>getInventoryTask</strong> URI.',
      }),
    ),
    feedType: Type.Optional(
      Type.String({ description: 'The feed type associated with the inventory task.' }),
    ),
    filterCriteria: Type.Optional(InventoryFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({ description: 'The schema version number associated with the task.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The status of the task. Users must wait until status is complete before moving on to the next step (such as uploading/downloading a file). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      }),
    ),
    taskId: Type.Optional(
      Type.String({
        description:
          'The ID of the task. This ID is generated when the task was created by the <strong>createInventoryTask</strong> method.',
      }),
    ),
    uploadSummary: Type.Optional(UploadSummarySchema),
  },
  { ref: 'InventoryTask' },
)

export type InventoryTask = Static<typeof InventoryTaskSchema>

export const InventoryTaskCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The path to the call URI that produced the current page of results.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of inventory tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method.<br /><br /><span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted. Additionally, if this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value submitted in the request.</span><br /><br />To determine the number of pages in a result set, divide the total value (total number of tasks matching the input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getInventoryTasks</strong> calls to view all tasks matching the input criteria.',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be specified in the request with the <strong>offset</strong> query parameter.<br /><br /><span class="tablenote"><strong>Note:</strong> The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(InventoryTaskSchema, {
        description:
          'An array of the inventory tasks on this page. The tasks are sorted by creation date.<br /><br /><span class="tablenote"><strong>Note:</strong> An empty array is returned if the filter criteria excludes all tasks.</span>',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of inventory tasks that match the input criteria.',
      }),
    ),
  },
  { ref: 'InventoryTaskCollection' },
)

export type InventoryTaskCollection = Static<typeof InventoryTaskCollectionSchema>

export const OrderTaskSchema = Type.Object(
  {
    completionDate: Type.Optional(
      Type.String({
        description:
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      }),
    ),
    creationDate: Type.Optional(Type.String({ description: 'The date the task was created.' })),
    detailHref: Type.Optional(
      Type.String({ description: 'The path to the call URI used to retrieve the task.' }),
    ),
    feedType: Type.Optional(
      Type.String({ description: 'The feed type associated with the task.' }),
    ),
    filterCriteria: Type.Optional(OrderFilterCriteriaSchema),
    schemaVersion: Type.Optional(
      Type.String({ description: 'The schema version number associated with the create task.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      }),
    ),
    taskId: Type.Optional(
      Type.String({ description: 'The ID of the task that was submitted in the request.' }),
    ),
    uploadSummary: Type.Optional(UploadSummarySchema),
  },
  {
    ref: 'OrderTask',
    description: 'The type that defines the fields for the <b> getOrderTask</b> response.',
  },
)

export type OrderTask = Static<typeof OrderTaskSchema>

export const OrderTaskCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The path to the call URI that produced the current page of results.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of order tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getOrderTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(OrderTaskSchema, {
        description:
          'An array of the order tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of order tasks that match the input criteria.',
      }),
    ),
  },
  {
    ref: 'OrderTaskCollection',
    description:
      'The type that defines the fields for a paginated result set of orders. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type OrderTaskCollection = Static<typeof OrderTaskCollectionSchema>

export const SupportedConfigurationSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.String({
        description:
          'The default value for the property. If a value is omitted from the schedule and a default value is supplied, the default value is used.',
      }),
    ),
    property: Type.Optional(
      Type.String({
        description:
          'Properties supported by the template. Properties can include the following: <ul><li><b>scheduleStartDate:</b> The timestamp that the report generation (subscription) begins. After this timestamp, the schedule status becomes active until either the scheduleEndDate occurs or the scheduleTemplate becomes inactive. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>scheduleEndDate:</b> The timestamp that the report generation (subscription) ends. After this date, the schedule status becomes INACTIVE. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>schemaVersion:</b> The schema version of the schedule templates feedType. This field is required if the feedType has a schema version.</li><li><b>preferredTriggerDayOfMonth:</b> The preferred day of the month to trigger the schedule. </li><li><b>preferredTriggerDayOfWeek:</b> The preferred day of the week to trigger the schedule. </li><li><b>preferredTriggerHour:</b> The preferred two-digit hour of the day to trigger the schedule. Format: UTC <code>hhZ</code></li><ul>',
      }),
    ),
    usage: Type.Optional(
      Type.String({
        description:
          "Whether the specified property is REQUIRED or OPTIONAL. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ConfigurationsUsageEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'SupportedConfiguration',
    description:
      'An array that defines the configuration supported by this template. This includes specified properties and usage (whether the property is REQUIRED or OPTIONAL), and an optional default value.',
  },
)

export type SupportedConfiguration = Static<typeof SupportedConfigurationSchema>

export const ScheduleTemplateResponseSchema = Type.Object(
  {
    feedType: Type.Optional(
      Type.String({
        description:
          'The feed type of the schedule template. <p> <span class="tablenote"><strong>Note:</strong> When calling <strong>createSchedule</strong> and <strong>updateSchedule</strong> methods you must match the feed type specified by the schedule template (this feedType).</span></p>',
      }),
    ),
    frequency: Type.Optional(
      Type.String({
        description:
          "This field specifies how often the schedule is generated. If set to <code>HALF_HOUR</code> or <code>ONE_HOUR</code>, you cannot set a <strong>preferredTriggerHour</strong> using <strong>createSchedule</strong> or <strong>updateSchedule</strong>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FrequencyEnum'>eBay API documentation</a>",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The template name provided by the template.' }),
    ),
    scheduleTemplateId: Type.Optional(
      Type.String({
        description:
          'The ID of the template. Use this ID to create a schedule based on the properties of this schedule template.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The present status of the template. You cannot create or modify a schedule using a template with an <code>INACTIVE</code> status.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
      }),
    ),
    supportedConfigurations: Type.Optional(
      Type.Array(SupportedConfigurationSchema, {
        description: 'An array of the configuration supported by this template.',
      }),
    ),
  },
  {
    ref: 'ScheduleTemplateResponse',
    description:
      'The type that defines the fields for a paginated result set of available schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type ScheduleTemplateResponse = Static<typeof ScheduleTemplateResponseSchema>

export const ScheduleTemplateCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The path to the call URI that produced the current page of results.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedule templates to return per page, from the result set. A result set is the complete set of schedule templates returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getScheduleTemplates</strong> calls to view all tasks matching the input criteria.</span></p>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      }),
    ),
    scheduleTemplates: Type.Optional(
      Type.Array(ScheduleTemplateResponseSchema, {
        description:
          'An array of the schedule templates on this page. An empty array is returned if the filter criteria excludes all tasks.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of schedule templates that match the input criteria.',
      }),
    ),
  },
  {
    ref: 'ScheduleTemplateCollection',
    description:
      'The type that defines the fields for a paginated result set of schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type ScheduleTemplateCollection = Static<typeof ScheduleTemplateCollectionSchema>

export const StreamingOutputSchema = Type.Object(
  {},
  { ref: 'StreamingOutput', description: 'File stream' },
)

export type StreamingOutput = Static<typeof StreamingOutputSchema>

export const TaskSchema = Type.Object(
  {
    completionDate: Type.Optional(
      Type.String({
        description:
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      }),
    ),
    creationDate: Type.Optional(Type.String({ description: 'The date the task was created.' })),
    detailHref: Type.Optional(
      Type.String({
        description:
          'The path to the call URI used to retrieve the task. This field points to the GetOrderTask URI if the task is for <code>LMS_ORDER_REPORT</code> or will be null if this task is for <code>LMS_ORDER_ACK</code>.',
      }),
    ),
    feedType: Type.Optional(
      Type.String({ description: 'The feed type associated with the task.' }),
    ),
    schemaVersion: Type.Optional(
      Type.String({ description: 'The schema version number associated with the task.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      }),
    ),
    taskId: Type.Optional(
      Type.String({ description: 'The ID of the task that was submitted in the request.' }),
    ),
    uploadSummary: Type.Optional(UploadSummarySchema),
  },
  { ref: 'Task', description: 'The type that defines the fields for the task details.' },
)

export type Task = Static<typeof TaskSchema>

export const TaskCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The path to the call URI that produced the current page of results. ',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(TaskSchema, {
        description:
          'An array of the tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks. ',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of tasks that match the input criteria.' }),
    ),
  },
  {
    ref: 'TaskCollection',
    description:
      'The type that defines the fields for a paginated result set of tasks. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type TaskCollection = Static<typeof TaskCollectionSchema>

export const UpdateUserScheduleRequestSchema = Type.Object(
  {
    preferredTriggerDayOfMonth: Type.Optional(
      Type.Integer({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
      }),
    ),
    preferredTriggerDayOfWeek: Type.Optional(
      Type.String({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      }),
    ),
    preferredTriggerHour: Type.Optional(
      Type.String({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
      }),
    ),
    scheduleEndDate: Type.Optional(
      Type.String({
        description:
          'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
      }),
    ),
    scheduleName: Type.Optional(
      Type.String({
        description: 'The schedule name assigned by the user for the created schedule.',
      }),
    ),
    scheduleStartDate: Type.Optional(
      Type.String({
        description:
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
      }),
    ),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
      }),
    ),
  },
  {
    ref: 'UpdateUserScheduleRequest',
    description:
      'The type that defines the fields for a schedule update to a schedule generated with the Feed API.',
  },
)

export type UpdateUserScheduleRequest = Static<typeof UpdateUserScheduleRequestSchema>

export const UserScheduleResponseSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({
        description:
          'The creation date of the schedule in hours based on the 24-hour Coordinated Universal Time (UTC) clock.',
      }),
    ),
    feedType: Type.Optional(
      Type.String({ description: 'The <strong>feedType</strong> associated with the schedule.' }),
    ),
    lastModifiedDate: Type.Optional(
      Type.String({ description: 'The date the schedule was last modified.' }),
    ),
    preferredTriggerDayOfMonth: Type.Optional(
      Type.Integer({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the number of days in the month.',
      }),
    ),
    preferredTriggerDayOfWeek: Type.Optional(
      Type.String({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      }),
    ),
    preferredTriggerHour: Type.Optional(
      Type.String({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<br /><br /><code>11Z</code><br /><br />',
      }),
    ),
    scheduleEndDate: Type.Optional(
      Type.String({
        description:
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>.',
      }),
    ),
    scheduleId: Type.Optional(
      Type.String({
        description:
          'The ID of the schedule. This ID is generated when the schedule was created by the <strong>createSchedule</strong> method.',
      }),
    ),
    scheduleName: Type.Optional(
      Type.String({
        description:
          'The schedule name assigned by the user for the created schedule. Users assign this name for their reference.',
      }),
    ),
    scheduleStartDate: Type.Optional(
      Type.String({
        description: 'The timestamp that indicates the start of the report generation.',
      }),
    ),
    scheduleTemplateId: Type.Optional(
      Type.String({ description: 'The ID of the template used to create this schedule.' }),
    ),
    schemaVersion: Type.Optional(
      Type.String({ description: 'The schema version of the feedType for the schedule.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The enumeration value that indicates the state of the schedule. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
      }),
    ),
    statusReason: Type.Optional(
      Type.String({
        description:
          "The reason the schedule is inactive. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusReasonEnum'>eBay API documentation</a>",
      }),
    ),
  },
  {
    ref: 'UserScheduleResponse',
    description:
      'The type that defines the fields for a paginated result set of available schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type UserScheduleResponse = Static<typeof UserScheduleResponseSchema>

export const UserScheduleCollectionSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The path to the call URI that produced the current page of results.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedules to return per page, from the result set. A result set is the complete set of schedules returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.<p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getSchedules</strong> calls to view all tasks matching the input criteria.</span></p></span></p>',
      }),
    ),
    next: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      }),
    ),
    schedules: Type.Optional(
      Type.Array(UserScheduleResponseSchema, {
        description:
          'An array of the schedules on this page. An empty array is returned if the filter criteria excludes all tasks.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of schedules that match the input criteria.' }),
    ),
  },
  {
    ref: 'UserScheduleCollection',
    description:
      'The type that defines the fields for a paginated result set of user schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  },
)

export type UserScheduleCollection = Static<typeof UserScheduleCollectionSchema>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly':
          ' This scope would allow signed in user to read catalog data.',
        'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly':
          'View your selling analytics data, such as performance reports',
        'https://api.ebay.com/oauth/api_scope/sell.fulfillment':
          'View and manage your order fulfillments',
        'https://api.ebay.com/oauth/api_scope/sell.inventory':
          'View and manage your inventory and offers',
        'https://api.ebay.com/oauth/api_scope/sell.marketing':
          'View and manage your eBay marketing activities, such as ad campaigns and listing promotions',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}
