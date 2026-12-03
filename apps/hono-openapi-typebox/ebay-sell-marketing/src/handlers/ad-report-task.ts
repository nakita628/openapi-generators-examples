import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateReportTaskSchema,
  ReportTaskSchema,
  ReportTaskPagedCollectionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    describeRoute({
      description:
        'This method returns information on all the existing report tasks related to a seller. <p>Use the <b>report_task_statuses</b> query parameter to control which reports to return. You can paginate the result set by specifying a <b>limit</b>, which dictates how many report tasks to return on each page of the response. Use the <b>offset</b> parameter to specify how many reports to skip in the result set before returning the first result.</p><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>For <b>ad_report</b> and <b>ad_report_task</b> methods, the API call limit is subject to a per user quota. These API calls can <b>only</b> be executed a maximum of 200 times per hour for each seller/user. If the number of calls per hour exceeds this limit, any new calls will be blocked for the next hour.</p></div>',
      operationId: 'getReportTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReportTaskPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35029': {
                category: 'REQUEST',
                description:
                  "The 'limit' has to be greater than zero and less than {maxLimitValue}.",
                domain: 'API_MARKETING',
              },
              '35030': {
                category: 'REQUEST',
                description: "The 'offset' cannot be less than zero {offset}.",
                domain: 'API_MARKETING',
              },
              '35109': {
                category: 'REQUEST',
                description:
                  "The 'report_task_statuses' {invalid_report_task_statuses} is invalid. Valid values are: {supportedReportTaskStatuses}.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_report_task'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
          report_task_statuses: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_report_task',
    describeRoute({
      description:
        '<span class="tablenote"><b>Note:</b> Using multiple funding models in one report is deprecated. If multiple funding models are used, a Warning will be returned in a header. This functionality will be decommissioned on April 3, 2023. See <a href="/develop/apis/api-deprecation-status">API Deprecation Status</a> for details.</span><br /><br />This method creates a <i>report task</i>, which generates a Promoted Listings report based on the values specified in the call.<br /><br />The report is generated based on the criteria you specify, including the report type, the report\'s dimensions and metrics, the report\'s start and end dates, the listings to include in the report, and more. <i>Metrics </i>are the quantitative measurements in the report while <i>dimensions</i> specify the attributes of the data included in the reports.<br /><br />When creating a report task, you can specify the items you want included in the report. The items you specify, using either <b>listingId</b> or <b>inventoryReference</b> values, must be in a Promoted Listings campaign for them to be included in the report.<br /><br />For details on the required and optional fields for each report type, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>.<br /><br />This call returns the URL to the report task in the <b>Location</b> response header, and the URL includes the report-task ID.<br /><br />Reports often take time to generate and it\'s common for this call to return an HTTP status of <code>202</code>, which indicates the report is being generated. Call <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks">getReportTasks</a> (or <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTask">getReportTask</a> with the report-task ID) to determine the status of a Promoted Listings report. When a report is complete, eBay sets its status to <b>SUCCESS</b> and you can download it using the URL returned in the <b>reportHref</b> field of the <b>getReportTask</b> call. Report files are tab-separated value gzip files with a file extension of <code>.tsv.gz</code>.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> This call fails if you don\'t submit all the required fields for the specified report type. Fields not supported by the specified report type are ignored. Call <a href="/api-docs/sell/marketing/resources/ad_report_metadata/methods/getReportMetadata">getReportMetadata</a> to retrieve a list of the fields you need to configure for each Promoted Listings report type.</span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>For <b>ad_report</b> and <b>ad_report_task</b> methods, the API call limit is subject to a per user quota. These API calls can <b>only</b> be executed a maximum of 200 times per hour for each seller/user. If the number of calls per hour exceeds this limit, any new calls will be blocked for the next hour.</p></div>',
      operationId: 'createReportTask',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35012': {
                category: 'REQUEST',
                description: "The 'inventoryReferenceId' {inventoryReferenceId} is not valid.",
                domain: 'API_MARKETING',
              },
              '35013': {
                category: 'REQUEST',
                description:
                  "The 'listingId' {listingId} is not valid. Correct the 'listingId' and try the call again.",
                domain: 'API_MARKETING',
              },
              '35040': {
                category: 'REQUEST',
                description:
                  "The 'inventoryReferenceType' {inventoryReferenceType} is not supported.",
                domain: 'API_MARKETING',
              },
              '35041': {
                category: 'REQUEST',
                description:
                  "A 'marketplaceId' is required. Supported marketplaces are: {supportedMarketplaces}",
                domain: 'API_MARKETING',
              },
              '35045': {
                category: 'REQUEST',
                description: 'No campaign found for {campaignId}.',
                domain: 'API_MARKETING',
              },
              '35090': {
                category: 'REQUEST',
                description:
                  'dateFrom and dateTo span exceeds maximum allowed. Only up to {maxDayRange} days are supported.',
                domain: 'API_MARKETING',
              },
              '35100': {
                category: 'REQUEST',
                description: 'Campaign ID is required for this call.',
                domain: 'API_MARKETING',
              },
              '35102': {
                category: 'REQUEST',
                description: 'The {date_key} date is required for this call.',
                domain: 'API_MARKETING',
              },
              '35103': {
                category: 'REQUEST',
                description: 'The date cannot be in future.',
                domain: 'API_MARKETING',
              },
              '35104': {
                category: 'REQUEST',
                description:
                  'The report start date {dateFrom} cannot be after the end date {dateTo}.',
                domain: 'API_MARKETING',
              },
              '35105': {
                category: 'REQUEST',
                description:
                  "The report 'dateFrom' {dateFrom} is out of range. Reports are limited up to {maxDays} days in the past.",
                domain: 'API_MARKETING',
              },
              '35106': {
                category: 'REQUEST',
                description:
                  "The 'dimensionKey' {dimensionKey} is not valid. To see the supported dimension keys for a report, use one of the 'Get Metadata' calls.",
                domain: 'API_MARKETING',
              },
              '35107': {
                category: 'REQUEST',
                description:
                  "The 'dimensionKey' {dimensionKey} is not supported for the 'reportType' {reportType}. To see the supported dimension keys for a report, use one of the 'Get Metadata' calls.",
                domain: 'API_MARKETING',
              },
              '35108': {
                category: 'REQUEST',
                description:
                  "The 'annotationKey' {annotationKey} is not supported for the 'dimensionKey' {dimensionKey}. To see the supported annotation and dimension keys for a report, use one of the 'Get Metadata' calls.",
                domain: 'API_MARKETING',
              },
              '35111': {
                category: 'REQUEST',
                description: "The 'inventoryReferenceId' {inventoryReferenceId} is not valid.",
                domain: 'API_MARKETING',
              },
              '35113': {
                category: 'REQUEST',
                description: 'The listing ID is required for this call.',
                domain: 'API_MARKETING',
              },
              '35114': {
                category: 'REQUEST',
                description:
                  "The 'reportType' is invalid. Valid values are: {supportedReportTypes}.",
                domain: 'API_MARKETING',
              },
              '35115': {
                category: 'REQUEST',
                description:
                  "The 'metricKey' {metricKey} is not supported for the 'reportType' {reportType}. To see the supported metric keys for a report, use one of the 'Get Metadata' calls.",
                domain: 'API_MARKETING',
              },
              '35118': {
                category: 'REQUEST',
                description:
                  "The 'reportFormat' is missing or invalid. Valid values are: {supportedReportFormats}",
                domain: 'API_MARKETING',
              },
              '35119': {
                category: 'REQUEST',
                description:
                  "The minimum set of 'dimensionKey' is not provided for the 'reportType' {reportType}. Minimum required dimensionKeys are: {minimumDimensionKeys}",
                domain: 'API_MARKETING',
              },
              '35120': {
                category: 'REQUEST',
                description:
                  "At least  one 'metricKey' must be provided for 'reportType' {reportType}. Valid metricKeys are: {supportedMetricKeys}",
                domain: 'API_MARKETING',
              },
              '35121': {
                category: 'REQUEST',
                description:
                  "The 'fundingModel' is invalid. Valid values are: {supportedFundingModels}.",
                domain: 'API_MARKETING',
              },
              '35122': {
                category: 'REQUEST',
                description: 'The metric key is not supported for the funding model.',
                domain: 'API_MARKETING',
              },
              '35123': {
                category: 'REQUEST',
                description:
                  "The 'dimensionKey' {dimensionKey} is not valid for the 'fundingModel' {fundingModel}",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'REQUEST',
                description:
                  'You are currently not authorized to access the Promoted Listings Advanced program. Please contact support',
                domain: 'API_MARKETING',
              },
              '35091': {
                category: 'REQUEST',
                description:
                  "'additionalRecords' are supported only with COST_PER_CLICK FundingModel and non-performing data is applicable for account level reports with no Day level dimension. 'additionalRecords' are applicable for reportTypes {supportedReportTypes}",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35051': {
                category: 'BUSINESS',
                description:
                  "The 'marketplaceId' {marketplaceId} is not supported. Supported marketplaces are: {supportedMarketplaces}",
                domain: 'API_MARKETING',
              },
              '35068': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of listing IDs. Only {maxSupportedListings} listings are supported per call.',
                domain: 'API_MARKETING',
              },
              '35101': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of campaign IDs. Only {maxSupportedCampaigns} campaigns are supported per call.',
                domain: 'API_MARKETING',
              },
              '35112': {
                category: 'BUSINESS',
                description:
                  'The maximum number {maxSupportedInventoryReferences} of inventory references has been exceeded.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_report_task'],
    }),
    validator('json', toStandardSchemaV1(CreateReportTaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_task/:report_task_id',
    describeRoute({
      description:
        'This call returns the details of a specific Promoted Listings report task, as specified by the <b>report_task_id</b> path parameter. <p>The report task includes the report criteria (such as the report dimensions, metrics, and included listing) and the report-generation rules (such as starting and ending dates for the specified report task).</p>  <p>Report-task IDs are generated by eBay when you call <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/createReportTask">createReportTask</a>. Get a complete list of a seller\'s report-task IDs by calling <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks">getReportTasks</a>.</p><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>For <b>ad_report</b> and <b>ad_report_task</b> methods, the API call limit is subject to a per user quota. These API calls can <b>only</b> be executed a maximum of 200 times per hour for each seller/user. If the number of calls per hour exceeds this limit, any new calls will be blocked for the next hour.</p></div>',
      operationId: 'getReportTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReportTaskSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35140': {
                category: 'REQUEST',
                description:
                  "No ReportTask found for 'report_task_id' {report_task_id}. Please correct the 'report_task_id' and try again.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_report_task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    describeRoute({
      description:
        'This call deletes the report task specified by the <b>report_task_id</b> path parameter. This method also deletes any reports generated by the report task.  <p>Report task IDs are generated by eBay when you call <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/createReportTask">createReportTask</a>. Get a complete list of a seller\'s report-task IDs by calling <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks">getReportTasks</a>.</p><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>For <b>ad_report</b> and <b>ad_report_task</b> methods, the API call limit is subject to a per user quota. These API calls can <b>only</b> be executed a maximum of 200 times per hour for each seller/user. If the number of calls per hour exceeds this limit, any new calls will be blocked for the next hour.</p></div>',
      operationId: 'deleteReportTask',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35140': {
                category: 'REQUEST',
                description:
                  "No ReportTask found for 'report_task_id' {report_task_id}. Please correct the 'report_task_id' and try again.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '35141': {
                category: 'BUSINESS',
                description:
                  "The Report Task with 'report_task_id' {report_task_id} is being modified. Please wait a few minutes and try the call again.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['ad_report_task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
