import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InventoryFilterCriteriaSchema = z
  .object({
    listingFormat: z
      .string()
      .meta({
        description:
          "The type of buying option for the order. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ListingFormatEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The container for the filter fields. This container is used to set the filter criteria for the order report. A seller can retrieve listings for a specified format.',
  })

export type InventoryFilterCriteria = z.infer<typeof InventoryFilterCriteriaSchema>

export const CreateInventoryTaskRequestSchema = z.object({
  feedType: z
    .string()
    .meta({
      description:
        'The feed type associated with the inventory task you are about to create. Use a <strong>feedType</strong> that is available for your API. Presently, only one feed type is available:<ul><li><code>LMS_ACTIVE_INVENTORY_REPORT</code></li></ul><br/>See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
    })
    .exactOptional(),
  filterCriteria: InventoryFilterCriteriaSchema.meta({
    description:
      'The container for the filter fields. This container is used to set the filter criteria for the ActiveInventoryReport. A seller can retrieve listings for a specified format.',
  }).exactOptional(),
  schemaVersion: z
    .string()
    .meta({
      description:
        'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
    })
    .exactOptional(),
})

export type CreateInventoryTaskRequest = z.infer<typeof CreateInventoryTaskRequestSchema>

export const DateRangeSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          'The beginning date in the range. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.<br /><br /><b>Format: </b>UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> <b> For example: </b> Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021  <br /><code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>    ',
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description:
          'The end date for the date range, which is inclusive. If the parent type is included, both the <strong>from</strong> and/or the <strong>to</strong> fields become conditionally required.  <br /><br /> <b> For example: </b> <br /><br />Tasks within a range  <br /> <code>yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ </code> <br /><br /> Tasks created on March 31, 2021 <br /> <code>2021-03-31T00:00:00.000Z..2021-03-31T00:00:00.000Z</code>  ',
      })
      .exactOptional(),
  })
  .meta({ description: 'The type that defines the fields for a date range.' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const OrderFilterCriteriaSchema = z
  .object({
    creationDateRange: DateRangeSchema.meta({
      description:
        'The creation date range of the orders you want returned. Set the date range so it contains less than 10 days (maximum). If you do not specify a <strong>DateRange</strong>, results from the last 10 days will be returned by default.',
    }).exactOptional(),
    modifiedDateRange: DateRangeSchema.meta({
      description:
        'The modified date range of the orders you want returned. <p> <span class="tablenote"><strong>Note:</strong> This container is for future use. At this time, the <strong>createOrderTask</strong> method only supports order creation date filters and not modified order date filters.</span></p>',
    }).exactOptional(),
    orderStatus: z
      .string()
      .meta({
        description:
          "The order status of the orders returned. If the filter is omitted from createOrderTask call, orders that are in both <code>ACTIVE </code>and<code> COMPLETED</code> states are returned. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:OrderStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'The type that defines the fields for the order filters.' })

export type OrderFilterCriteria = z.infer<typeof OrderFilterCriteriaSchema>

export const CreateOrderTaskRequestSchema = z
  .object({
    feedType: z
      .string()
      .meta({
        description:
          'The feed type associated with the task. The only presently supported value is <code>LMS_ORDER_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-reports-download-feed-types" target="_blank">Report download feed types</a> for more information.',
      })
      .exactOptional(),
    filterCriteria: OrderFilterCriteriaSchema.meta({
      description:
        'The container for the filter fields. This container is used to set the filter criteria for the order report. A seller can set date range filters and/or can retrieve orders in a specific state.',
    }).exactOptional(),
    schemaVersion: z
      .string()
      .meta({
        description:
          "The schema version of the LMS OrderReport. For the <code>LMS_ORDER_REPORT</code> feed type, see the <a href=\"/devzone/merchant-data/CallRef/OrderReport.html#OrderReport\">OrderReport</a> reference page to see the present schema version. The <b> schemaVersion</b> value is the version number shown at the top of the <b> OrderReport</b> page. <br /><br /><b>Restriction: </b> This value must be 1113 or higher. The OrderReport schema version is updated about every two weeks. All version numbers are odd numbers (even numbers are skipped). For example, the next release version after '1113' is '1115'.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'The type that defines the fields for the <b> createOrderTask</b> request.',
  })

export type CreateOrderTaskRequest = z.infer<typeof CreateOrderTaskRequestSchema>

export const CustomerServiceMetricsFilterCriteriaSchema = z
  .object({
    customerServiceMetricType: z
      .string()
      .meta({
        description:
          "An enumeration value that specifies the customer service metric that eBay tracks to measure seller performance. See <strong>CustomerServiceMetricTypeEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:CustomerServiceMetricTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    evaluationMarketplaceId: z
      .string()
      .meta({
        description:
          "An enumeration value that specifies the eBay marketplace where the evaluation occurs. See <strong>MarketplaceIdEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/bas:MarketplaceIdEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    listingCategories: z
      .array(z.string())
      .meta({
        description:
          'A list of listing category IDs on which the service metric is measured. A seller can use one or more L1 (top-level) eBay categories to get metrics specific to those L1 categories. The Category IDs for each L1 category are required. Category ID values for L1 categories can be retrieved using the Taxonomy API.<p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_AS_DESCRIBED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>',
      })
      .exactOptional(),
    shippingRegions: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ShippingRegionTypeEnum'>eBay API documentation</a>",
          }),
      )
      .meta({
        description:
          'A list of shipping region enumeration values on which the service metric is measured. This comma delimited array allows the seller to customize the report to focus on domestic or international shipping. <p> <span class="tablenote"><strong>Note: </strong>Pass this attribute to narrow down your filter results for the <code>ITEM_NOT_RECEIVED</code> customerServiceMetricType.</span></p> <p>Supported categories include:</p><p><code>primary(L1) category Id</code></p>See <strong>ShippingRegionTypeEnum</strong> for values',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex data type that filters data for report creation. See <strong>CustomerServiceMetricsFilterCriteria</strong> for fields and descriptions.',
  })

export type CustomerServiceMetricsFilterCriteria = z.infer<
  typeof CustomerServiceMetricsFilterCriteriaSchema
>

export const CreateServiceMetricsTaskRequestSchema = z
  .object({
    feedType: z
      .string()
      .meta({
        description:
          'The <strong>feedType</strong> specified for the task. The report lists the transaction details that contribute to the service metrics evaluation. Supported types include:<p><code>CUSTOMER_SERVICE_METRICS_REPORT</code></p>',
      })
      .exactOptional(),
    filterCriteria: CustomerServiceMetricsFilterCriteriaSchema.meta({
      description:
        'This container is used to customize and set criteria for Customer Service Metric report that will be associated with the task.',
    }).exactOptional(),
    schemaVersion: z
      .string()
      .meta({
        description:
          'The version number of the file format. <p><b>Valid value: </b><code>1.0</code><p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for the Customer Service Metric reports generated with the Feed API.',
  })

export type CreateServiceMetricsTaskRequest = z.infer<typeof CreateServiceMetricsTaskRequestSchema>

export const CreateTaskRequestSchema = z
  .object({
    feedType: z
      .string()
      .meta({
        description:
          'The feed type associated with the task. Only use a <strong>feedType</strong> that is available for your API. Available feed types:<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#trading-upload-feed-types" target="_blank">Inventory upload feed types</a></li><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#merchant-data-upload-feed-types" target="_blank">Fulfillment upload feed types</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#availabl" target="_blank">Seller Hub feed types</a></li></ul>',
      })
      .exactOptional(),
    schemaVersion: z
      .string()
      .meta({
        description:
          'The schemaVersion/version number of the file format (use the schema version of the API to which you are programming):<ul><li><a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Version" target="_blank">Version Details / Schema Version</a></li><li><a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#schema" target="_blank">Seller Hub feed schema version</a></li></ul>',
      })
      .exactOptional(),
  })
  .meta({ description: 'The type that defines the fields for the <b> createTask</b> method.' })

export type CreateTaskRequest = z.infer<typeof CreateTaskRequestSchema>

export const CreateUserScheduleRequestSchema = z
  .object({
    feedType: z
      .string()
      .meta({
        description:
          'The name of the feed type for the created schedule. Match the <strong>feed_type</strong> from the schedule template associated with this schedule.',
      })
      .exactOptional(),
    preferredTriggerDayOfMonth: z
      .int32()
      .meta({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Minimum: </b>1<br /><br /><b>Maximum: </b>31',
      })
      .exactOptional(),
    preferredTriggerDayOfWeek: z
      .string()
      .meta({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    preferredTriggerHour: z
      .string()
      .meta({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code>',
      })
      .exactOptional(),
    scheduleEndDate: z
      .string()
      .meta({
        description:
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code>2021-10-10T10Z</code>',
      })
      .exactOptional(),
    scheduleName: z
      .string()
      .meta({ description: 'The schedule name assigned by the user for the created schedule.' })
      .exactOptional(),
    scheduleStartDate: z
      .string()
      .meta({
        description:
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
      })
      .exactOptional(),
    scheduleTemplateId: z
      .string()
      .meta({
        description:
          'The ID of the template associated with the schedule ID. You can get this ID from the documentation or by calling the <strong>getScheduleTemplates</strong> method. This method requires a schedule template ID that is <code>ACTIVE</code>.',
      })
      .exactOptional(),
    schemaVersion: z
      .string()
      .meta({
        description:
          'The schema version of the schedule feedType. This field is required if the <strong>feedType</strong> has a schema version.<br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The type that defines the fields for the <strong>createSchedule</strong> method.',
  })

export type CreateUserScheduleRequest = z.infer<typeof CreateUserScheduleRequestSchema>

export const ServiceMetricsTaskSchema = z.object({
  completionDate: z
    .string()
    .meta({
      description:
        'The timestamp when the customer service metrics task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This field is only returned if the status is one of the two completed values. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
    })
    .exactOptional(),
  creationDate: z
    .string()
    .meta({ description: 'The date the customer service metrics task was created.' })
    .exactOptional(),
  detailHref: z
    .string()
    .meta({
      description:
        'The relative <strong>getCustomerServiceMetricTask</strong> call URI path to retrieve the corresponding task.',
    })
    .exactOptional(),
  feedType: z
    .string()
    .meta({ description: 'The feed type associated with the task.' })
    .exactOptional(),
  filterCriteria: CustomerServiceMetricsFilterCriteriaSchema.meta({
    description: 'This container shows the criteria set for the report.',
  }).exactOptional(),
  schemaVersion: z
    .string()
    .meta({
      description:
        'The schema version number of the file format. If omitted, the default value is used. <p><b>Default value: </b><code>1.0</code><p>',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        "An enumeration value that indicates the state of the task. See <strong>FeedStatusEnum</strong> for values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
    })
    .exactOptional(),
  taskId: z
    .string()
    .meta({ description: 'The unique eBay-assigned ID of the task.' })
    .exactOptional(),
})

export type ServiceMetricsTask = z.infer<typeof ServiceMetricsTaskSchema>

export const CustomerServiceMetricTaskCollectionSchema = z.object({
  href: z.string().meta({ description: 'The URI of the current page of results.' }).exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Even though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the limit value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getCustomerServiceMetricTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
    })
    .exactOptional(),
  next: z
    .string()
    .meta({
      description:
        'The relative path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
    })
    .exactOptional(),
  offset: z
    .int32()
    .meta({
      description:
        'The number of results skipped in the result set before returning the first result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
    })
    .exactOptional(),
  prev: z
    .string()
    .meta({
      description:
        'The URI for the previous page of results. This parameter is returned if a previous page of results from the result set exists.',
    })
    .exactOptional(),
  tasks: z
    .array(ServiceMetricsTaskSchema)
    .meta({
      description:
        'An array of the customer service tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({ description: 'The total number of tasks that match the criteria.' })
    .exactOptional(),
})

export type CustomerServiceMetricTaskCollection = z.infer<
  typeof CustomerServiceMetricTaskCollectionSchema
>

export const ErrorParameterSchema = z.object({
  name: z.string().meta({ description: 'The object of the error.' }).exactOptional(),
  value: z.string().meta({ description: 'The value of the object.' }).exactOptional(),
})

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Identifies the type of erro.' }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({ description: 'A unique number to identify the error.' })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({ description: 'A more detailed explanation of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = z.infer<typeof ErrorSchema>

export const FormDataContentDispositionSchema = z
  .object({
    creationDate: z
      .string()
      .meta({
        description:
          'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
      })
      .exactOptional(),
    fileName: z
      .string()
      .meta({
        description:
          'The name of the file including its extension (for example, xml or csv) to be uploaded.',
      })
      .exactOptional(),
    modificationDate: z
      .string()
      .meta({
        description:
          'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A content identifier. The only presently supported name is <code>file</code>.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The parameters you want associated with the file.' })
      .exactOptional(),
    readDate: z
      .string()
      .meta({
        description:
          'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
      })
      .exactOptional(),
    size: z.int32().meta({ description: 'The size of the file.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The file type. The only presently supported type is <code>form-data</code>.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the file.' })

export type FormDataContentDisposition = z.infer<typeof FormDataContentDispositionSchema>

export const UploadSummarySchema = z
  .object({
    failureCount: z
      .int32()
      .meta({
        description:
          'The number of records, such as the number of listings created or the number of pictures uploaded to a listing, that failed to process during the upload feed. Check the response file and correct any issues mentioned. If the feed fails before processing, no response file is provided. In this case check the REST output response.',
      })
      .exactOptional(),
    successCount: z
      .int32()
      .meta({
        description:
          'The number of records that were successfully processed during the upload feed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This container provides summary information on an upload feed (not applicable for download feed types).',
  })

export type UploadSummary = z.infer<typeof UploadSummarySchema>

export const InventoryTaskSchema = z.object({
  completionDate: z
    .string()
    .meta({
      description:
        'The timestamp when the task <strong>status</strong> went into the <code>COMPLETED</code>, <code>COMPLETED_WITH_ERROR</code>, or <code>PARTIALLY_PROCESSED</code> state. This field is only returned if the status is one of the three completed values.',
    })
    .exactOptional(),
  creationDate: z.string().meta({ description: 'The date the task was created.' }).exactOptional(),
  detailHref: z
    .string()
    .meta({
      description:
        'The path to the call URI used to retrieve the task. This field points to the <strong>getInventoryTask</strong> URI.',
    })
    .exactOptional(),
  feedType: z
    .string()
    .meta({ description: 'The feed type associated with the inventory task.' })
    .exactOptional(),
  filterCriteria: InventoryFilterCriteriaSchema.meta({
    description:
      'This container is used to set the filter criteria for the ActiveInventoryReport. A seller can retrieve listings for a specified format.',
  }).exactOptional(),
  schemaVersion: z
    .string()
    .meta({ description: 'The schema version number associated with the task.' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        "The status of the task. Users must wait until status is complete before moving on to the next step (such as uploading/downloading a file). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
    })
    .exactOptional(),
  taskId: z
    .string()
    .meta({
      description:
        'The ID of the task. This ID is generated when the task was created by the <strong>createInventoryTask</strong> method.',
    })
    .exactOptional(),
  uploadSummary: UploadSummarySchema.meta({
    description:
      'This container provides summary information on an upload feed (not applicable for download feed types).',
  }).exactOptional(),
})

export type InventoryTask = z.infer<typeof InventoryTaskSchema>

export const InventoryTaskCollectionSchema = z.object({
  href: z
    .string()
    .meta({ description: 'The path to the call URI that produced the current page of results.' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of inventory tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method.<br /><br /><span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted. Additionally, if this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value submitted in the request.</span><br /><br />To determine the number of pages in a result set, divide the total value (total number of tasks matching the input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getInventoryTasks</strong> calls to view all tasks matching the input criteria.',
    })
    .exactOptional(),
  next: z
    .string()
    .meta({
      description:
        'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
    })
    .exactOptional(),
  offset: z
    .int32()
    .meta({
      description:
        'The number of results skipped in the result set before listing the first returned result. This value can be specified in the request with the <strong>offset</strong> query parameter.<br /><br /><span class="tablenote"><strong>Note:</strong> The items in a paginated result set use a zero-based list, where the first item in the list has an offset of <code>0</code>.</span>',
    })
    .exactOptional(),
  prev: z
    .string()
    .meta({
      description:
        'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
    })
    .exactOptional(),
  tasks: z
    .array(InventoryTaskSchema)
    .meta({
      description:
        'An array of the inventory tasks on this page. The tasks are sorted by creation date.<br /><br /><span class="tablenote"><strong>Note:</strong> An empty array is returned if the filter criteria excludes all tasks.</span>',
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({ description: 'The total number of inventory tasks that match the input criteria.' })
    .exactOptional(),
})

export type InventoryTaskCollection = z.infer<typeof InventoryTaskCollectionSchema>

export const OrderTaskSchema = z
  .object({
    completionDate: z
      .string()
      .meta({
        description:
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({ description: 'The date the task was created.' })
      .exactOptional(),
    detailHref: z
      .string()
      .meta({ description: 'The path to the call URI used to retrieve the task.' })
      .exactOptional(),
    feedType: z
      .string()
      .meta({ description: 'The feed type associated with the task.' })
      .exactOptional(),
    filterCriteria: OrderFilterCriteriaSchema.meta({
      description: 'A container that returns the filter criteria used.',
    }).exactOptional(),
    schemaVersion: z
      .string()
      .meta({ description: 'The schema version number associated with the create task.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    taskId: z
      .string()
      .meta({ description: 'The ID of the task that was submitted in the request.' })
      .exactOptional(),
    uploadSummary: UploadSummarySchema.meta({
      description:
        'This container provides summary information on an upload feed (not applicable for download feed types).',
    }).exactOptional(),
  })
  .meta({ description: 'The type that defines the fields for the <b> getOrderTask</b> response.' })

export type OrderTask = z.infer<typeof OrderTaskSchema>

export const OrderTaskCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The path to the call URI that produced the current page of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of order tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to <code>10</code> if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getOrderTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      })
      .exactOptional(),
    tasks: z
      .array(OrderTaskSchema)
      .meta({
        description:
          'An array of the order tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of order tasks that match the input criteria.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of orders. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type OrderTaskCollection = z.infer<typeof OrderTaskCollectionSchema>

export const SupportedConfigurationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description:
          'The default value for the property. If a value is omitted from the schedule and a default value is supplied, the default value is used.',
      })
      .exactOptional(),
    property: z
      .string()
      .meta({
        description:
          'Properties supported by the template. Properties can include the following: <ul><li><b>scheduleStartDate:</b> The timestamp that the report generation (subscription) begins. After this timestamp, the schedule status becomes active until either the scheduleEndDate occurs or the scheduleTemplate becomes inactive. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>scheduleEndDate:</b> The timestamp that the report generation (subscription) ends. After this date, the schedule status becomes INACTIVE. Format: UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code></li><li><b>schemaVersion:</b> The schema version of the schedule templates feedType. This field is required if the feedType has a schema version.</li><li><b>preferredTriggerDayOfMonth:</b> The preferred day of the month to trigger the schedule. </li><li><b>preferredTriggerDayOfWeek:</b> The preferred day of the week to trigger the schedule. </li><li><b>preferredTriggerHour:</b> The preferred two-digit hour of the day to trigger the schedule. Format: UTC <code>hhZ</code></li><ul>',
      })
      .exactOptional(),
    usage: z
      .string()
      .meta({
        description:
          "Whether the specified property is REQUIRED or OPTIONAL. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:ConfigurationsUsageEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An array that defines the configuration supported by this template. This includes specified properties and usage (whether the property is REQUIRED or OPTIONAL), and an optional default value.',
  })

export type SupportedConfiguration = z.infer<typeof SupportedConfigurationSchema>

export const ScheduleTemplateResponseSchema = z
  .object({
    feedType: z
      .string()
      .meta({
        description:
          'The feed type of the schedule template. <p> <span class="tablenote"><strong>Note:</strong> When calling <strong>createSchedule</strong> and <strong>updateSchedule</strong> methods you must match the feed type specified by the schedule template (this feedType).</span></p>',
      })
      .exactOptional(),
    frequency: z
      .string()
      .meta({
        description:
          "This field specifies how often the schedule is generated. If set to <code>HALF_HOUR</code> or <code>ONE_HOUR</code>, you cannot set a <strong>preferredTriggerHour</strong> using <strong>createSchedule</strong> or <strong>updateSchedule</strong>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FrequencyEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The template name provided by the template.' })
      .exactOptional(),
    scheduleTemplateId: z
      .string()
      .meta({
        description:
          'The ID of the template. Use this ID to create a schedule based on the properties of this schedule template.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "The present status of the template. You cannot create or modify a schedule using a template with an <code>INACTIVE</code> status.  For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    supportedConfigurations: z
      .array(SupportedConfigurationSchema)
      .meta({ description: 'An array of the configuration supported by this template.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of available schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type ScheduleTemplateResponse = z.infer<typeof ScheduleTemplateResponseSchema>

export const ScheduleTemplateCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The path to the call URI that produced the current page of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedule templates to return per page, from the result set. A result set is the complete set of schedule templates returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getScheduleTemplates</strong> calls to view all tasks matching the input criteria.</span></p>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      })
      .exactOptional(),
    scheduleTemplates: z
      .array(ScheduleTemplateResponseSchema)
      .meta({
        description:
          'An array of the schedule templates on this page. An empty array is returned if the filter criteria excludes all tasks.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description: 'The total number of schedule templates that match the input criteria.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of schedule templates. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type ScheduleTemplateCollection = z.infer<typeof ScheduleTemplateCollectionSchema>

export const StreamingOutputSchema = z.object({}).meta({ description: 'File stream' })

export type StreamingOutput = z.infer<typeof StreamingOutputSchema>

export const TaskSchema = z
  .object({
    completionDate: z
      .string()
      .meta({
        description:
          'The timestamp when the task went into the <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code> state. This state means that eBay has compiled the report for the seller based on the seller’s filter criteria, and the seller can run a <strong>getResultFile</strong> call to download the report.',
      })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({ description: 'The date the task was created.' })
      .exactOptional(),
    detailHref: z
      .string()
      .meta({
        description:
          'The path to the call URI used to retrieve the task. This field points to the GetOrderTask URI if the task is for <code>LMS_ORDER_REPORT</code> or will be null if this task is for <code>LMS_ORDER_ACK</code>.',
      })
      .exactOptional(),
    feedType: z
      .string()
      .meta({ description: 'The feed type associated with the task.' })
      .exactOptional(),
    schemaVersion: z
      .string()
      .meta({ description: 'The schema version number associated with the task.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "The enumeration value that indicates the state of the task that was submitted in the request. See <strong>FeedStatusEnum</strong> for information. <p>The values <code>COMPLETED </code>and<code> COMPLETED_WITH_ERROR</code> indicate the Order Report file is ready to download.</p> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:FeedStatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    taskId: z
      .string()
      .meta({ description: 'The ID of the task that was submitted in the request.' })
      .exactOptional(),
    uploadSummary: UploadSummarySchema.meta({
      description:
        'This container provides summary information on an upload feed (not applicable for download feed types).',
    }).exactOptional(),
  })
  .meta({ description: 'The type that defines the fields for the task details.' })

export type Task = z.infer<typeof TaskSchema>

export const TaskCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The path to the call URI that produced the current page of results. ' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of tasks to return per page, from the result set. A result set is the complete set of tasks returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.</span></p><p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getTasks</strong> calls to view all tasks matching the input criteria.</span></p>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      })
      .exactOptional(),
    tasks: z
      .array(TaskSchema)
      .meta({
        description:
          'An array of the tasks on this page. The tasks are sorted by creation date. An empty array is returned if the filter criteria excludes all tasks. ',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of tasks that match the input criteria.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of tasks. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type TaskCollection = z.infer<typeof TaskCollectionSchema>

export const UpdateUserScheduleRequestSchema = z
  .object({
    preferredTriggerDayOfMonth: z
      .int32()
      .meta({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
      })
      .exactOptional(),
    preferredTriggerDayOfWeek: z
      .string()
      .meta({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    preferredTriggerHour: z
      .string()
      .meta({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
      })
      .exactOptional(),
    scheduleEndDate: z
      .string()
      .meta({
        description:
          'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
      })
      .exactOptional(),
    scheduleName: z
      .string()
      .meta({ description: 'The schedule name assigned by the user for the created schedule.' })
      .exactOptional(),
    scheduleStartDate: z
      .string()
      .meta({
        description:
          'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
      })
      .exactOptional(),
    schemaVersion: z
      .string()
      .meta({
        description:
          'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a schedule update to a schedule generated with the Feed API.',
  })

export type UpdateUserScheduleRequest = z.infer<typeof UpdateUserScheduleRequestSchema>

export const UserScheduleResponseSchema = z
  .object({
    creationDate: z
      .string()
      .meta({
        description:
          'The creation date of the schedule in hours based on the 24-hour Coordinated Universal Time (UTC) clock.',
      })
      .exactOptional(),
    feedType: z
      .string()
      .meta({ description: 'The <strong>feedType</strong> associated with the schedule.' })
      .exactOptional(),
    lastModifiedDate: z
      .string()
      .meta({ description: 'The date the schedule was last modified.' })
      .exactOptional(),
    preferredTriggerDayOfMonth: z
      .int32()
      .meta({
        description:
          'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the number of days in the month.',
      })
      .exactOptional(),
    preferredTriggerDayOfWeek: z
      .string()
      .meta({
        description:
          "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    preferredTriggerHour: z
      .string()
      .meta({
        description:
          'The preferred two-digit hour of the day to trigger the schedule. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<br /><br /><code>11Z</code><br /><br />',
      })
      .exactOptional(),
    scheduleEndDate: z
      .string()
      .meta({
        description:
          'The timestamp on which the report generation (subscription) ends. After this date, the schedule status becomes <code>INACTIVE</code>.',
      })
      .exactOptional(),
    scheduleId: z
      .string()
      .meta({
        description:
          'The ID of the schedule. This ID is generated when the schedule was created by the <strong>createSchedule</strong> method.',
      })
      .exactOptional(),
    scheduleName: z
      .string()
      .meta({
        description:
          'The schedule name assigned by the user for the created schedule. Users assign this name for their reference.',
      })
      .exactOptional(),
    scheduleStartDate: z
      .string()
      .meta({ description: 'The timestamp that indicates the start of the report generation.' })
      .exactOptional(),
    scheduleTemplateId: z
      .string()
      .meta({ description: 'The ID of the template used to create this schedule.' })
      .exactOptional(),
    schemaVersion: z
      .string()
      .meta({ description: 'The schema version of the feedType for the schedule.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "The enumeration value that indicates the state of the schedule. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    statusReason: z
      .string()
      .meta({
        description:
          "The reason the schedule is inactive. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:StatusReasonEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of available schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type UserScheduleResponse = z.infer<typeof UserScheduleResponseSchema>

export const UserScheduleCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The path to the call URI that produced the current page of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The value of the <strong>limit</strong> parameter submitted in the request, which is the maximum number of schedules to return per page, from the result set. A result set is the complete set of schedules returned by the method. <p> <span class="tablenote"><strong>Note:</strong> Though this parameter is not required to be submitted in the request, the parameter defaults to 10 if omitted.<p> <span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result set, the page may contain fewer tasks than the <strong>limit</strong> value. To determine the number of pages in a result set, divide the total value (total number of tasks matching input criteria) by this limit value, and then round up to the next integer. For example, if the <strong>total</strong> value was <code>120</code> (120 total tasks) and the <strong>limit</strong> value was <code>50</code> (show 50 tasks per page), the total number of pages in the result set is three, so the seller would have to make three separate <strong>getSchedules</strong> calls to view all tasks matching the input criteria.</span></p></span></p>',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The path to the call URI for the next page of results. This value is returned if there is an additional page of results to return from the result set.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the list has an offset of <code>0</code>.</p>',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The path to the call URI for the previous page of results. This is returned if there is a previous page of results from the result set.',
      })
      .exactOptional(),
    schedules: z
      .array(UserScheduleResponseSchema)
      .meta({
        description:
          'An array of the schedules on this page. An empty array is returned if the filter criteria excludes all tasks.',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of schedules that match the input criteria.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The type that defines the fields for a paginated result set of user schedules. The response consists of 0 or more sequenced <em> pages</em> where each page has 0 or more items.',
  })

export type UserScheduleCollection = z.infer<typeof UserScheduleCollectionSchema>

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
  query: z.object({
    date_range: z.string().exactOptional(),
    feed_type: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    look_back_days: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: CustomerServiceMetricTaskCollectionSchema,
})

export const postCustomerServiceMetricTaskHandler = defineHandler({
  header: z.object({ 'accept-language': z.string() }),
  json: CreateServiceMetricsTaskRequestSchema.meta({
    description: 'Request payload containing version, feedType, and optional filterCriteria.',
  }),
})

export const getCustomerServiceMetricTaskTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: ServiceMetricsTaskSchema,
})

export const getInventoryTaskHandler = defineHandler({
  query: z.object({
    feed_type: z.string().exactOptional(),
    schedule_id: z.string().exactOptional(),
    look_back_days: z.string().exactOptional(),
    date_range: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: InventoryTaskCollectionSchema,
})

export const postInventoryTaskHandler = defineHandler({
  json: CreateInventoryTaskRequestSchema.meta({
    description:
      'The request payload containing the version, feedType, and optional filterCriteria.',
  }),
})

export const getInventoryTaskTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: InventoryTaskSchema,
})

export const getOrderTaskHandler = defineHandler({
  query: z.object({
    date_range: z.string().exactOptional(),
    feed_type: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    look_back_days: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    schedule_id: z.string().exactOptional(),
  }),
  response: OrderTaskCollectionSchema,
})

export const postOrderTaskHandler = defineHandler({
  json: CreateOrderTaskRequestSchema.meta({ description: 'description not needed' }),
})

export const getOrderTaskTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: OrderTaskSchema,
})

export const getScheduleHandler = defineHandler({
  query: z.object({
    feed_type: z.string(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: UserScheduleCollectionSchema,
})

export const postScheduleHandler = defineHandler({
  json: CreateUserScheduleRequestSchema.meta({
    description:
      'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
  }),
  response: z.object({}),
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  response: UserScheduleResponseSchema,
})

export const putScheduleScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
  json: UpdateUserScheduleRequestSchema.meta({
    description:
      'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
  }),
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
})

export const getScheduleScheduleIdDownloadResultFileHandler = defineHandler({
  param: z.object({ schedule_id: z.string() }),
})

export const getScheduleTemplateHandler = defineHandler({
  query: z.object({
    feed_type: z.string(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  response: ScheduleTemplateCollectionSchema,
})

export const getScheduleTemplateScheduleTemplateIdHandler = defineHandler({
  param: z.object({ schedule_template_id: z.string() }),
  response: ScheduleTemplateResponseSchema,
})

export const getTaskHandler = defineHandler({
  query: z.object({
    date_range: z.string().exactOptional(),
    feed_type: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    look_back_days: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    schedule_id: z.string().exactOptional(),
  }),
  response: TaskCollectionSchema,
})

export const postTaskHandler = defineHandler({
  header: z.object({ 'x-ebay-c-marketplace-id': z.string().exactOptional() }),
  json: CreateTaskRequestSchema.meta({ description: 'description not needed' }),
})

export const getTaskTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  response: TaskSchema,
})

export const getTaskTaskIdDownloadInputFileHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
})

export const getTaskTaskIdDownloadResultFileHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
})

export const postTaskTaskIdUploadFileHandler = defineHandler({
  param: z.object({ task_id: z.string() }),
  form: z
    .object({
      creationDate: z
        .string()
        .meta({
          description:
            'The file creation date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 8, 2019</p><p><code>2019-09-08T00:00:00.000Z</code></p>',
        })
        .exactOptional(),
      fileName: z
        .string()
        .meta({
          description:
            'The name of the file including its extension (for example, xml or csv) to be uploaded.',
        })
        .exactOptional(),
      modificationDate: z
        .string()
        .meta({
          description:
            'The file modified date. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 9, 2019</p><p><code>2019-09-09T00:00:00.000Z</code></p>',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'A content identifier. The only presently supported name is <code>file</code>.',
        })
        .exactOptional(),
      parameters: z
        .record(z.string(), z.string())
        .meta({ description: 'The parameters you want associated with the file.' })
        .exactOptional(),
      readDate: z
        .string()
        .meta({
          description:
            'The date you read the file. <br /><br /><b> Format: </b> UTC <code>yyyy-MM-ddThh:mm:ss.SSSZ</code><p><b>For example:</b><p>Created on September 10, 2019</p><p><code>2019-09-10T00:00:00.000Z</code></p>',
        })
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The size of the file.' })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The file type. The only presently supported type is <code>form-data</code>.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The metadata for the file.' }),
  response: z.object({}),
})
