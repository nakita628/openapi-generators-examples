import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InventoryFilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      listingFormat: v.pipe(
        v.string(),
        v.description(
          "The type of buying option for the order. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ListingFormatEnum'>eBay API documentation</a>",
        ),
      ),
    }),
  ),
  v.description(
    'The container for the filter fields. This container is used to set the filter criteria for the order report. A seller can retrieve listings for a specified format.',
  ),
)

export type InventoryFilterCriteria = v.InferOutput<typeof InventoryFilterCriteriaSchema>

export const CreateInventoryTaskRequestSchema = v.partial(
  v.object({
    feedType: v.pipe(
      v.string(),
      v.description(
        'The feed type associated with the inventory task you are about to create. Use a <strong>feedType</strong> that is available for your API. Presently, only one feed type is available:<ul><li><code>LMS_ACTIVE_INVENTORY_REPORT</code></li></ul><br/>See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
      ),
    ),
    filterCriteria: v.pipe(
      InventoryFilterCriteriaSchema,
      v.description(
        'The container for the filter fields. This container is used to set the filter criteria for the ActiveInventoryReport. A seller can retrieve listings for a specified format.',
      ),
    ),
    schemaVersion: v.pipe(
      v.string(),
      v.description(
        'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
      ),
    ),
  }),
)

export type CreateInventoryTaskRequest = v.InferOutput<typeof CreateInventoryTaskRequestSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      from: v.pipe(
        v.string(),
        v.description(
          'The beginning date in the range. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.<br /><br /><b>Format: </b>UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> <b> For example: </b> Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021  <br /><code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>    ',
        ),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'The end date for the date range, which is inclusive. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.  <br /><br /> <b> For example: </b> <br /><br />Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021 <br /> <code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>  ',
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for a date range.'),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const OrderFilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      creationDateRange: v.pipe(
        DateRangeSchema,
        v.description(
          'The creation date range of the orders you want returned. Set the date range so it contains less than 10 days (maximum). If you do not specify a <strong>DateRange</strong>, results from the last 10 days will be returned by default.',
        ),
      ),
      modifiedDateRange: v.pipe(
        DateRangeSchema,
        v.description(
          'The modified date range of the orders you want returned. <p> <span class="tablenote"><strong>Note:</strong> This container is for future use. At this time, the <strong>createOrderTask</strong> method only supports order creation date filters and not modified order date filters.</span></p>',
        ),
      ),
      orderStatus: v.pipe(
        v.string(),
        v.description(
          "The order status of the orders returned. If the filter is omitted from createOrderTask call, orders that are in both <code>ACTIVE </code>and<code> COMPLETED</code> states are returned. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:OrderStatusEnum'>eBay API documentation</a>",
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the order filters.'),
)

export type OrderFilterCriteria = v.InferOutput<typeof OrderFilterCriteriaSchema>

export const CreateOrderTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      feedType: v.pipe(
        v.string(),
        v.description(
          'The feed type associated with the task. The only presently supported value is <code>LMS_ORDER_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
        ),
      ),
      filterCriteria: v.pipe(
        OrderFilterCriteriaSchema,
        v.description(
          'The container for the filter fields. This container is used to set the filter criteria for the order report. A seller can set date range filters and/or can retrieve orders in a specific state.',
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          "The schema version of the LMS OrderReport. For the <code>LMS_ORDER_REPORT</code> feed type, see the <a href=\"/devzone/merchant-data/CallRef/OrderReport.html#OrderReport\">OrderReport</a> reference page to see the present schema version. The <b> schemaVersion</b> value is the version number shown at the top of the <b> OrderReport</b> page. <br /><br /><b>Restriction: </b> This value must be 1113 or higher. The OrderReport schema version is updated about every two weeks. All version numbers are odd numbers (even numbers are skipped). For example, the next release version after '1113' is '1115'.",
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the <b> createOrderTask</b> request.'),
)

export type CreateOrderTaskRequest = v.InferOutput<typeof CreateOrderTaskRequestSchema>

export const CustomerServiceMetricsFilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      customerServiceMetricType: v.pipe(
        v.string(),
        v.description(
          "An enumeration value that specifies the customer service metric that eBay tracks to measure seller performance. See <strong>CustomerServiceMetricTypeEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:CustomerServiceMetricTypeEnum'>eBay API documentation</a>",
        ),
      ),
      evaluationMarketplaceId: v.pipe(
        v.string(),
        v.description(
          "An enumeration value that specifies the eBay marketplace where the evaluation occurs. See <strong>MarketplaceIdEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/bas:MarketplaceIdEnum'>eBay API documentation</a>",
        ),
      ),
      listingCategories: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of listing category IDs on which the service metric is measured. A seller can use one or more L1 (top-level) eBay categories to get metrics specific to those L1 categories. The Category IDs for each L1 category are required. Category ID values for L1 categories can be retrieved using the Taxonomy API.<p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_AS_DESCRIBED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>',
        ),
      ),
      shippingRegions: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ShippingRegionTypeEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        v.description(
          'A list of shipping region enumeration values on which the service metric is measured. This comma delimited array allows the seller to customize the report to focus on domestic or international shipping. <p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_RECEIVED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>See <strong>ShippingRegionTypeEnum</strong> for values',
        ),
      ),
    }),
  ),
  v.description(
    'A complex data type that filters data for report creation. See <strong>CustomerServiceMetricsFilterCriteria</strong> for fields and descriptions.',
  ),
)

export type CustomerServiceMetricsFilterCriteria = v.InferOutput<
  typeof CustomerServiceMetricsFilterCriteriaSchema
>

export const CreateServiceMetricsTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      feedType: v.pipe(
        v.string(),
        v.description(
          'The <strong>feedType</strong> specified for the task. The report lists the transaction details that contribute to the service metrics evaluation. Supported types include:<p><code>CUSTOMER_SERVICE_METRICS_REPORT</code></p>',
        ),
      ),
      filterCriteria: v.pipe(
        CustomerServiceMetricsFilterCriteriaSchema,
        v.description(
          'This container is used to customize and set criteria for Customer Service Metric report that will be associated with the task.',
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          'The version number of the file format. <p><b>Valid value: </b><code>1.0</code><p>',
        ),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for the Customer Service Metric reports generated with the Feed API.',
  ),
)

export type CreateServiceMetricsTaskRequest = v.InferOutput<
  typeof CreateServiceMetricsTaskRequestSchema
>

export const CreateTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      feedType: v.pipe(
        v.string(),
        v.description(
          'The feed type associated with the task. Only use a <strong>feedType</strong> that is available for your API. Available feed types:<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#trading-upload-feed-types" target="_blank">Inventory upload feed types</a></li><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-upload-feed-types" target="_blank">Fulfillment upload feed types</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#availabl" target="_blank">Seller Hub feed types</a></li></ul>',
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the <b> createTask</b> method.'),
)

export type CreateTaskRequest = v.InferOutput<typeof CreateTaskRequestSchema>

export const CreateUserScheduleRequestSchema = v.pipe(
  v.partial(
    v.object({
      feedType: v.pipe(
        v.string(),
        v.description(
          'The name of the feed type for the created schedule. Match the <strong>feed_type</strong> from the schedule template associated with this schedule.',
        ),
      ),
      preferredTriggerDayOfMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Minimum: </b>1<br /><br /><b>Maximum: </b>31',
        ),
      ),
      preferredTriggerDayOfWeek: v.pipe(
        v.string(),
        v.description(
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
        ),
      ),
      preferredTriggerHour: v.pipe(
        v.string(),
        v.description(
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code>',
        ),
      ),
      scheduleEndDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code>2021-10-10T10Z</code>',
        ),
      ),
      scheduleName: v.pipe(
        v.string(),
        v.description('The schedule name assigned by the user for the created schedule.'),
      ),
      scheduleStartDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
        ),
      ),
      scheduleTemplateId: v.pipe(
        v.string(),
        v.description(
          'The ID of the template associated with the schedule ID. You can get this ID from the documentation or by calling the <strong>getScheduleTemplates</strong> method. This method requires a schedule template ID that is <code>ACTIVE</code>.',
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          'The schema version of the schedule feedType. This field is required if the <strong>feedType</strong> has a schema version.<br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the <strong>createSchedule</strong> method.'),
)

export type CreateUserScheduleRequest = v.InferOutput<typeof CreateUserScheduleRequestSchema>

export const ServiceMetricsTaskSchema = v.partial(
  v.object({
    completionDate: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the customer service metrics task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This field is only returned if the status is one of the two completed values. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      ),
    ),
    creationDate: v.pipe(
      v.string(),
      v.description('The date the customer service metrics task was created.'),
    ),
    detailHref: v.pipe(
      v.string(),
      v.description(
        'The relative <strong>getCustomerServiceMetricTask</strong> call URI path to retrieve the corresponding task.',
      ),
    ),
    feedType: v.pipe(v.string(), v.description('The feed type associated with the task.')),
    filterCriteria: v.pipe(
      CustomerServiceMetricsFilterCriteriaSchema,
      v.description('This container shows the criteria set for the report.'),
    ),
    schemaVersion: v.pipe(
      v.string(),
      v.description(
        'The schema version number of the file format. If omitted, the default value is used. <p><b>Default value: </b><code>1.0</code><p>',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        "An enumeration value that indicates the state of the task. See <strong>FeedStatusEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      ),
    ),
    taskId: v.pipe(v.string(), v.description('The unique eBay-assigned ID of the task.')),
  }),
)

export type ServiceMetricsTask = v.InferOutput<typeof ServiceMetricsTaskSchema>

export const CustomerServiceMetricTaskCollectionSchema = v.partial(
  v.object({
    href: v.pipe(v.string(), v.description('The URI of the current page of results.')),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Even though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the limit value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getCustomerServiceMetricTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      ),
    ),
    next: v.pipe(
      v.string(),
      v.description(
        'The relative path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      ),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of results skipped in the result set before returning the first result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      ),
    ),
    prev: v.pipe(
      v.string(),
      v.description(
        'The URI for the previous page of results. This parameter is returned if a previous page of results from the result set exists.',
      ),
    ),
    tasks: v.pipe(
      v.array(ServiceMetricsTaskSchema),
      v.description(
        'An array of the customer service tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of tasks that match the criteria.'),
    ),
  }),
)

export type CustomerServiceMetricTaskCollection = v.InferOutput<
  typeof CustomerServiceMetricTaskCollectionSchema
>

export const ErrorParameterSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The object of the error.')),
    value: v.pipe(v.string(), v.description('The value of the object.')),
  }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(v.string(), v.description('Identifies the type of erro.')),
      domain: v.pipe(
        v.string(),
        v.description(
          'Name for the primary system where the error occurred. This is relevant for application errors.',
        ),
      ),
      errorId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A unique number to identify the error.'),
      ),
      inputRefIds: v.pipe(
        v.array(v.string()),
        v.description('An array of request elements most closely associated to the error.'),
      ),
      longMessage: v.pipe(v.string(), v.description('A more detailed explanation of the error.')),
      message: v.pipe(
        v.string(),
        v.description(
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
        ),
      ),
      outputRefIds: v.pipe(
        v.array(v.string()),
        v.description('An array of request elements most closely associated to the error.'),
      ),
      parameters: v.pipe(
        v.array(ErrorParameterSchema),
        v.description(
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
        ),
      ),
      subdomain: v.pipe(
        v.string(),
        v.description(
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
        ),
      ),
    }),
  ),
  v.description('This type defines the fields that can be returned in an error.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FormDataContentDispositionSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(
          'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
        ),
      ),
      fileName: v.pipe(
        v.string(),
        v.description(
          'The name of the file including its extension (for example, xml or csv) to be uploaded.',
        ),
      ),
      modificationDate: v.pipe(
        v.string(),
        v.description(
          'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A content identifier. The only presently supported name is <code>file</code>.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The parameters you want associated with the file.'),
      ),
      readDate: v.pipe(
        v.string(),
        v.description(
          'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The size of the file.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The file type. The only presently supported type is <code>form-data</code>.',
        ),
      ),
    }),
  ),
  v.description('The metadata for the file.'),
)

export type FormDataContentDisposition = v.InferOutput<typeof FormDataContentDispositionSchema>

export const UploadSummarySchema = v.pipe(
  v.partial(
    v.object({
      failureCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of records, such as the number of listings created or the number of pictures uploaded to a listing, that failed to process during the upload feed. Check the response file and correct any issues mentioned. If the feed fails before processing, no response file is provided. In this case check the REST output response.',
        ),
      ),
      successCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of records that were successfully processed during the upload feed.',
        ),
      ),
    }),
  ),
  v.description(
    'This container provides summary information on an upload feed (not applicable for download feed types).',
  ),
)

export type UploadSummary = v.InferOutput<typeof UploadSummarySchema>

export const InventoryTaskSchema = v.partial(
  v.object({
    completionDate: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the task <strong>status</strong> went into the <code>COMPLETED</code>, <code>COMPLETED_WITH_ERROR</code>, or <code>PARTIALLY_PROCESSED</code> state. This field is only returned if the status is one of the three completed values.',
      ),
    ),
    creationDate: v.pipe(v.string(), v.description('The date the task was created.')),
    detailHref: v.pipe(
      v.string(),
      v.description(
        'The path to the call URI used to retrieve the task. This field points to the <strong>getInventoryTask</strong> URI.',
      ),
    ),
    feedType: v.pipe(
      v.string(),
      v.description('The feed type associated with the inventory task.'),
    ),
    filterCriteria: v.pipe(
      InventoryFilterCriteriaSchema,
      v.description(
        'This container is used to set the filter criteria for the ActiveInventoryReport. A seller can retrieve listings for a specified format.',
      ),
    ),
    schemaVersion: v.pipe(
      v.string(),
      v.description('The schema version number associated with the task.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        "The status of the task. Users must wait until status is complete before moving on to the next step (such as uploading/downloading a file). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      ),
    ),
    taskId: v.pipe(
      v.string(),
      v.description(
        'The ID of the task. This ID is generated when the task was created by the <strong>createInventoryTask</strong> method.',
      ),
    ),
    uploadSummary: v.pipe(
      UploadSummarySchema,
      v.description(
        'This container provides summary information on an upload feed (not applicable for download feed types).',
      ),
    ),
  }),
)

export type InventoryTask = v.InferOutput<typeof InventoryTaskSchema>

export const InventoryTaskCollectionSchema = v.partial(
  v.object({
    href: v.pipe(
      v.string(),
      v.description('The path to the call URI that produced the current page of results.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of inventory tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method.<br /><br /><span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted. Additionally, if this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value submitted in the request.</span><br /><br />To determine the number of pages in a result set, divide the total value (total number of tasks matching the input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getInventoryTasks</strong> calls to view all tasks matching the input criteria.',
      ),
    ),
    next: v.pipe(
      v.string(),
      v.description(
        'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      ),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of results skipped in the result set before listing the first returned result. This value can be specified in the request with the <strong>offset</strong> query parameter.<br /><br /><span class="tablenote"><strong>Note:</strong> The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
      ),
    ),
    prev: v.pipe(
      v.string(),
      v.description(
        'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      ),
    ),
    tasks: v.pipe(
      v.array(InventoryTaskSchema),
      v.description(
        'An array of the inventory tasks on this page. The tasks are sorted by creation date.<br /><br /><span class="tablenote"><strong>Note:</strong> An empty array is returned if the filter criteria excludes all tasks.</span>',
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of inventory tasks that match the input criteria.'),
    ),
  }),
)

export type InventoryTaskCollection = v.InferOutput<typeof InventoryTaskCollectionSchema>

export const OrderTaskSchema = v.pipe(
  v.partial(
    v.object({
      completionDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
        ),
      ),
      creationDate: v.pipe(v.string(), v.description('The date the task was created.')),
      detailHref: v.pipe(
        v.string(),
        v.description('The path to the call URI used to retrieve the task.'),
      ),
      feedType: v.pipe(v.string(), v.description('The feed type associated with the task.')),
      filterCriteria: v.pipe(
        OrderFilterCriteriaSchema,
        v.description('A container that returns the filter criteria used.'),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description('The schema version number associated with the create task.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
        ),
      ),
      taskId: v.pipe(
        v.string(),
        v.description('The ID of the task that was submitted in the request.'),
      ),
      uploadSummary: v.pipe(
        UploadSummarySchema,
        v.description(
          'This container provides summary information on an upload feed (not applicable for download feed types).',
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the <b> getOrderTask</b> response.'),
)

export type OrderTask = v.InferOutput<typeof OrderTaskSchema>

export const OrderTaskCollectionSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.description('The path to the call URI that produced the current page of results.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of order tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getOrderTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
        ),
      ),
      next: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
        ),
      ),
      prev: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
        ),
      ),
      tasks: v.pipe(
        v.array(OrderTaskSchema),
        v.description(
          'An array of the order tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of order tasks that match the input criteria.'),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of orders. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type OrderTaskCollection = v.InferOutput<typeof OrderTaskCollectionSchema>

export const SupportedConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      defaultValue: v.pipe(
        v.string(),
        v.description(
          'The default value for the property. If a value is omitted from the schedule and a default value is supplied, the default value is used.',
        ),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'Properties supported by the template. Properties can include the following: <ul><li><b>scheduleStartDate:</b> The timestamp that the report generation (subscription) begins. After this timestamp, the schedule status becomes active until either the scheduleEndDate occurs or the scheduleTemplate becomes inactive. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>scheduleEndDate:</b> The timestamp that the report generation (subscription) ends. After this date, the schedule status becomes INACTIVE. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>schemaVersion:</b> The schema version of the schedule templates feedType. This field is required if the feedType has a schema version.</li><li><b>preferredTriggerDayOfMonth:</b> The preferred day of the month to trigger the schedule. </li><li><b>preferredTriggerDayOfWeek:</b> The preferred day of the week to trigger the schedule. </li><li><b>preferredTriggerHour:</b> The preferred two-digit hour of the day to trigger the schedule. Format: UTC <code>hhZ</code></li><ul>',
        ),
      ),
      usage: v.pipe(
        v.string(),
        v.description(
          "Whether the specified property is REQUIRED or OPTIONAL. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ConfigurationsUsageEnum'>eBay API documentation</a>",
        ),
      ),
    }),
  ),
  v.description(
    'An array that defines the configuration supported by this template. This includes specified properties and usage (whether the property is REQUIRED or OPTIONAL), and an optional default value.',
  ),
)

export type SupportedConfiguration = v.InferOutput<typeof SupportedConfigurationSchema>

export const ScheduleTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      feedType: v.pipe(
        v.string(),
        v.description(
          'The feed type of the schedule template. <p> <span class="tablenote"><strong>Note:</strong> When calling <strong>createSchedule</strong> and <strong>updateSchedule</strong> methods you must match the feed type specified by the schedule template (this feedType).</span></p>',
        ),
      ),
      frequency: v.pipe(
        v.string(),
        v.description(
          "This field specifies how often the schedule is generated. If set to <code>HALF_HOUR</code> or <code>ONE_HOUR</code>, you cannot set a <strong>preferredTriggerHour</strong> using <strong>createSchedule</strong> or <strong>updateSchedule</strong>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FrequencyEnum'>eBay API documentation</a>",
        ),
      ),
      name: v.pipe(v.string(), v.description('The template name provided by the template.')),
      scheduleTemplateId: v.pipe(
        v.string(),
        v.description(
          'The ID of the template. Use this ID to create a schedule based on the properties of this schedule template.',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          "The present status of the template. You cannot create or modify a schedule using a template with an <code>INACTIVE</code> status.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
        ),
      ),
      supportedConfigurations: v.pipe(
        v.array(SupportedConfigurationSchema),
        v.description('An array of the configuration supported by this template.'),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of available schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type ScheduleTemplateResponse = v.InferOutput<typeof ScheduleTemplateResponseSchema>

export const ScheduleTemplateCollectionSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.description('The path to the call URI that produced the current page of results.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedule templates to return per page, from the result set. A result set is the complete set of schedule templates returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getScheduleTemplates</strong> calls to view all tasks matching the input criteria.</span></p>',
        ),
      ),
      next: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
        ),
      ),
      prev: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
        ),
      ),
      scheduleTemplates: v.pipe(
        v.array(ScheduleTemplateResponseSchema),
        v.description(
          'An array of the schedule templates on this page. An empty array is returned if the filter criteria excludes all tasks.',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of schedule templates that match the input criteria.'),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type ScheduleTemplateCollection = v.InferOutput<typeof ScheduleTemplateCollectionSchema>

export const StreamingOutputSchema = v.pipe(v.object({}), v.description('File stream'))

export type StreamingOutput = v.InferOutput<typeof StreamingOutputSchema>

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      completionDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
        ),
      ),
      creationDate: v.pipe(v.string(), v.description('The date the task was created.')),
      detailHref: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI used to retrieve the task. This field points to the GetOrderTask URI if the task is for <code>LMS_ORDER_REPORT</code> or will be null if this task is for <code>LMS_ORDER_ACK</code>.',
        ),
      ),
      feedType: v.pipe(v.string(), v.description('The feed type associated with the task.')),
      schemaVersion: v.pipe(
        v.string(),
        v.description('The schema version number associated with the task.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
        ),
      ),
      taskId: v.pipe(
        v.string(),
        v.description('The ID of the task that was submitted in the request.'),
      ),
      uploadSummary: v.pipe(
        UploadSummarySchema,
        v.description(
          'This container provides summary information on an upload feed (not applicable for download feed types).',
        ),
      ),
    }),
  ),
  v.description('The type that defines the fields for the task details.'),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskCollectionSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.description('The path to the call URI that produced the current page of results. '),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
        ),
      ),
      next: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
        ),
      ),
      prev: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
        ),
      ),
      tasks: v.pipe(
        v.array(TaskSchema),
        v.description(
          'An array of the tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks. ',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of tasks that match the input criteria.'),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of tasks. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type TaskCollection = v.InferOutput<typeof TaskCollectionSchema>

export const UpdateUserScheduleRequestSchema = v.pipe(
  v.partial(
    v.object({
      preferredTriggerDayOfMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
        ),
      ),
      preferredTriggerDayOfWeek: v.pipe(
        v.string(),
        v.description(
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
        ),
      ),
      preferredTriggerHour: v.pipe(
        v.string(),
        v.description(
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
        ),
      ),
      scheduleEndDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
        ),
      ),
      scheduleName: v.pipe(
        v.string(),
        v.description('The schedule name assigned by the user for the created schedule.'),
      ),
      scheduleStartDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
        ),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a schedule update to a schedule generated with the Feed API.',
  ),
)

export type UpdateUserScheduleRequest = v.InferOutput<typeof UpdateUserScheduleRequestSchema>

export const UserScheduleResponseSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(
          'The creation date of the schedule in hours based on the 24-hour Coordinated Universal Time (UTC) clock.',
        ),
      ),
      feedType: v.pipe(
        v.string(),
        v.description('The <strong>feedType</strong> associated with the schedule.'),
      ),
      lastModifiedDate: v.pipe(
        v.string(),
        v.description('The date the schedule was last modified.'),
      ),
      preferredTriggerDayOfMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the number of days in the month.',
        ),
      ),
      preferredTriggerDayOfWeek: v.pipe(
        v.string(),
        v.description(
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
        ),
      ),
      preferredTriggerHour: v.pipe(
        v.string(),
        v.description(
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<br /><br /><code>11Z</code><br /><br />',
        ),
      ),
      scheduleEndDate: v.pipe(
        v.string(),
        v.description(
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>.',
        ),
      ),
      scheduleId: v.pipe(
        v.string(),
        v.description(
          'The ID of the schedule. This ID is generated when the schedule was created by the <strong>createSchedule</strong> method.',
        ),
      ),
      scheduleName: v.pipe(
        v.string(),
        v.description(
          'The schedule name assigned by the user for the created schedule. Users assign this name for their reference.',
        ),
      ),
      scheduleStartDate: v.pipe(
        v.string(),
        v.description('The timestamp that indicates the start of the report generation.'),
      ),
      scheduleTemplateId: v.pipe(
        v.string(),
        v.description('The ID of the template used to create this schedule.'),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description('The schema version of the feedType for the schedule.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          "The enumeration value that indicates the state of the schedule. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
        ),
      ),
      statusReason: v.pipe(
        v.string(),
        v.description(
          "The reason the schedule is inactive. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusReasonEnum'>eBay API documentation</a>",
        ),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of available schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type UserScheduleResponse = v.InferOutput<typeof UserScheduleResponseSchema>

export const UserScheduleCollectionSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.description('The path to the call URI that produced the current page of results.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedules to return per page, from the result set. A result set is the complete set of schedules returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.<p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getSchedules</strong> calls to view all tasks matching the input criteria.</span></p></span></p>',
        ),
      ),
      next: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
        ),
      ),
      prev: v.pipe(
        v.string(),
        v.description(
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
        ),
      ),
      schedules: v.pipe(
        v.array(UserScheduleResponseSchema),
        v.description(
          'An array of the schedules on this page. An empty array is returned if the filter criteria excludes all tasks.',
        ),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of schedules that match the input criteria.'),
      ),
    }),
  ),
  v.description(
    'The type that defines the fields for a paginated result set of user schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  ),
)

export type UserScheduleCollection = v.InferOutput<typeof UserScheduleCollectionSchema>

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

export const getCustomerServiceMetricTaskHandler = defineHandler({
  query: v.partial(
    v.object({
      date_range: v.string(),
      feed_type: v.string(),
      limit: v.string(),
      look_back_days: v.string(),
      offset: v.string(),
    }),
  ),
  response: CustomerServiceMetricTaskCollectionSchema,
})

export const postCustomerServiceMetricTaskHandler = defineHandler({
  header: v.object({ 'accept-language': v.string() }),
  json: v.pipe(
    CreateServiceMetricsTaskRequestSchema,
    v.description('Request payload containing version, feedType, and optional filterCriteria.'),
  ),
})

export const getCustomerServiceMetricTaskTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: ServiceMetricsTaskSchema,
})

export const getInventoryTaskHandler = defineHandler({
  query: v.partial(
    v.object({
      feed_type: v.string(),
      schedule_id: v.string(),
      look_back_days: v.string(),
      date_range: v.string(),
      limit: v.string(),
      offset: v.string(),
    }),
  ),
  response: InventoryTaskCollectionSchema,
})

export const postInventoryTaskHandler = defineHandler({
  json: v.pipe(
    CreateInventoryTaskRequestSchema,
    v.description(
      'The request payload containing the version, feedType, and optional filterCriteria.',
    ),
  ),
})

export const getInventoryTaskTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: InventoryTaskSchema,
})

export const getOrderTaskHandler = defineHandler({
  query: v.partial(
    v.object({
      date_range: v.string(),
      feed_type: v.string(),
      limit: v.string(),
      look_back_days: v.string(),
      offset: v.string(),
      schedule_id: v.string(),
    }),
  ),
  response: OrderTaskCollectionSchema,
})

export const postOrderTaskHandler = defineHandler({
  json: v.pipe(CreateOrderTaskRequestSchema, v.description('description not needed')),
})

export const getOrderTaskTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: OrderTaskSchema,
})

export const getScheduleHandler = defineHandler({
  query: v.object({
    feed_type: v.string(),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  response: UserScheduleCollectionSchema,
})

export const postScheduleHandler = defineHandler({
  json: v.pipe(
    CreateUserScheduleRequestSchema,
    v.description(
      'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
    ),
  ),
  response: v.object({}),
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: v.object({ schedule_id: v.string() }),
  response: UserScheduleResponseSchema,
})

export const putScheduleScheduleIdHandler = defineHandler({
  param: v.object({ schedule_id: v.string() }),
  json: v.pipe(
    UpdateUserScheduleRequestSchema,
    v.description(
      'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
    ),
  ),
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: v.object({ schedule_id: v.string() }),
})

export const getScheduleScheduleIdDownloadResultFileHandler = defineHandler({
  param: v.object({ schedule_id: v.string() }),
})

export const getScheduleTemplateHandler = defineHandler({
  query: v.object({
    feed_type: v.string(),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  response: ScheduleTemplateCollectionSchema,
})

export const getScheduleTemplateScheduleTemplateIdHandler = defineHandler({
  param: v.object({ schedule_template_id: v.string() }),
  response: ScheduleTemplateResponseSchema,
})

export const getTaskHandler = defineHandler({
  query: v.partial(
    v.object({
      date_range: v.string(),
      feed_type: v.string(),
      limit: v.string(),
      look_back_days: v.string(),
      offset: v.string(),
      schedule_id: v.string(),
    }),
  ),
  response: TaskCollectionSchema,
})

export const postTaskHandler = defineHandler({
  header: v.partial(v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  json: v.pipe(CreateTaskRequestSchema, v.description('description not needed')),
})

export const getTaskTaskIdHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  response: TaskSchema,
})

export const getTaskTaskIdDownloadInputFileHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
})

export const getTaskTaskIdDownloadResultFileHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
})

export const postTaskTaskIdUploadFileHandler = defineHandler({
  param: v.object({ task_id: v.string() }),
  form: v.pipe(
    v.partial(
      v.object({
        creationDate: v.pipe(
          v.string(),
          v.description(
            'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
          ),
        ),
        fileName: v.pipe(
          v.string(),
          v.description(
            'The name of the file including its extension (for example, xml or csv) to be uploaded.',
          ),
        ),
        modificationDate: v.pipe(
          v.string(),
          v.description(
            'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A content identifier. The only presently supported name is <code>file</code>.',
          ),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.string()),
          v.description('The parameters you want associated with the file.'),
        ),
        readDate: v.pipe(
          v.string(),
          v.description(
            'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
          ),
        ),
        size: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The size of the file.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The file type. The only presently supported type is <code>form-data</code>.',
          ),
        ),
      }),
    ),
    v.description('The metadata for the file.'),
  ),
  response: v.object({}),
})
