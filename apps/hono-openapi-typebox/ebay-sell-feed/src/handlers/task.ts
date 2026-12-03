import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTaskRequestSchema,
  StreamingOutputSchema,
  TaskSchema,
  TaskCollectionSchema,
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

export const taskHandler = new Hono()
  .get(
    '/task',
    describeRoute({
      description:
        'This method returns the details and status for an array of tasks based on a specified <strong>feed_type</strong> or <strong>scheduledId</strong>. Specifying both <strong>feed_type</strong> and <strong>scheduledId</strong> results in an error. Since schedules are based on feed types, you can specify a schedule (<strong>schedule_id</strong>) that returns the needed <strong>feed_type</strong>.<br /><br />If specifying the <strong>feed_type</strong>, limit which tasks are returned by specifying filters, such as the creation date range or period of time using <strong>look_back_days</strong>. Also, by specifying the <strong>feed_type</strong>, both on-demand and scheduled reports are returned.<br /><br />If specifying a <strong>scheduledId</strong>, the schedule template (that the schedule ID is based on) determines which tasks are returned (see <strong>schedule_id</strong> for additional information). Each <strong>scheduledId</strong> applies to one <strong>feed_type</strong>. ',
      operationId: 'getTasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskCollectionSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160004': {
                category: 'REQUEST',
                description: "You must submit either a 'feed_type' or 'schedule_id'.",
                domain: 'API_FEED',
              },
              '160005': {
                category: 'REQUEST',
                description:
                  "Both 'feed_type' and 'schedule_id' were provided. Please remove one of them.",
                domain: 'API_FEED',
              },
              '160006': {
                category: 'REQUEST',
                description: "The 'feed_type' {feedTypeValue} is invalid.",
                domain: 'API_FEED',
              },
              '160007': {
                category: 'REQUEST',
                description: "The 'schedule_id' {scheduleID} is invalid.",
                domain: 'API_FEED',
              },
              '160008': {
                category: 'REQUEST',
                description:
                  "Both 'look_back_days' and 'date_range' were provided. Please remove one of them.",
                domain: 'API_FEED',
              },
              '160009': {
                category: 'REQUEST',
                description:
                  "The format of the 'date_range' is invalid. The format for a date range is yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ.",
                domain: 'API_FEED',
              },
              '160010': {
                category: 'REQUEST',
                description: "The 'date_range' must be less than or equal to 90 days.",
                domain: 'API_FEED',
              },
              '160011': {
                category: 'REQUEST',
                description:
                  "The 'look_back_days' value must be greater than zero and less than or equal to 90.",
                domain: 'API_FEED',
              },
              '160012': {
                category: 'REQUEST',
                description:
                  "The 'limit' value must be greater than zero and less than or equal to 500.",
                domain: 'API_FEED',
              },
              '160013': {
                category: 'REQUEST',
                description: "The 'offset' value cannot be less than zero.",
                domain: 'API_FEED',
              },
              '160016': {
                category: 'REQUEST',
                description:
                  "The 'date_range' value is not valid. Ensure that the beginning of the range is before the end of the range.",
                domain: 'API_FEED',
              },
              '160029': {
                category: 'REQUEST',
                description: "The 'offset' value must be a multiple of the 'limit' value.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_range: Type.Optional(Type.String()),
          feed_type: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
          look_back_days: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
          schedule_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task',
    describeRoute({
      description:
        'This method creates an upload task or a download task without filter criteria. When using this method, specify the <b> feedType</b> and the feed file <b> schemaVersion</b>. The feed type specified sets the task as a download or an upload task.  <p>For details about the upload and download flows, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide.</p><p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p><p>The following list contains this method\'s authorization scopes and their corresponding feed types:</p><ul><li>https://api.ebay.com/oauth/api_scope/sell.inventory: See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS FeedTypes</a></li><li>https://api.ebay.com/oauth/api_scope/sell.fulfillment: LMS_ORDER_ACK (specify for upload tasks). Also see <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS FeedTypes</a></li><li>https://api.ebay.com/oauth/api_scope/sell.marketing: None*</li><li>https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly: None*</li></ul><p>* Reserved for future release</p>',
      operationId: 'createTask',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160017': {
                category: 'REQUEST',
                description: "The 'feedType' is missing or invalid.",
                domain: 'API_FEED',
              },
              '160018': {
                category: 'REQUEST',
                description: "The 'schemaVersion' is invalid.",
                domain: 'API_FEED',
              },
              '160027': {
                category: 'REQUEST',
                description: 'The X-EBAY-C-MARKETPLACE-ID header is missing or invalid.',
                domain: 'API_FEED',
              },
              '160030': {
                category: 'REQUEST',
                description:
                  'This resource is not applicable for the feed type {feedTypeValue}. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
              '160022': {
                category: 'REQUEST',
                description:
                  'You are not allowed to access this resource. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '160024': {
                category: 'BUSINESS',
                description:
                  'You have reached the maximum number of feed tasks that can be queued or processed concurrently. Wait for current tasks to complete before adding tasks. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
              '160025': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of records or tasks that can be created or processed in the period (hourly or daily). Wait until the present period ends before trying again. Please reference the API documentation for more information.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id',
    describeRoute({
      description:
        'This method retrieves the details and status of the specified task. The input is <strong>task_id</strong>. <br /><br />For details of how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. ',
      operationId: 'getTask',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_input_file',
    describeRoute({
      description:
        'This method downloads the file previously uploaded using <strong>uploadFile</strong>. Specify the task_id from the <strong>uploadFile</strong> call. <p><span class="tablenote"><strong>Note:</strong> With respect to LMS, this method applies to all feed types except <code>LMS_ORDER_REPORT</code> and <code>LMS_ACTIVE_INVENTORY_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds.html">LMS API Feeds</a> in the Selling Integration Guide.</span></p>',
      operationId: 'getInputFile',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(StreamingOutputSchema)),
            },
          },
          description: 'Success',
          headers: {
            'content-disposition': {
              schema: { description: 'Returns metadata for the downloaded file.', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
              '160014': {
                category: 'REQUEST',
                description: 'No file found for task ID {taskID}.',
                domain: 'API_FEED',
              },
              '160015': {
                category: 'REQUEST',
                description:
                  "The 'task_id' {taskID} is a download task, which in invalid for an input file. ",
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task/:task_id/download_result_file',
    describeRoute({
      description:
        'This method retrieves the generated file that is associated with the specified task ID. The response of this call is a compressed or uncompressed CSV, XML, or JSON file, with the applicable file extension (for example: csv.gz). <p>For details about how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. </p><p><span class="tablenote"><strong>Note:</strong> The status of the task to retrieve must be in the COMPLETED or COMPLETED_WITH_ERROR state before this method can retrieve the file. You can use the getTask or getTasks method to retrieve the status of the task.</span></p>',
      operationId: 'getResultFile',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(StreamingOutputSchema)),
            },
          },
          description: 'Success',
          headers: {
            'content-disposition': {
              schema: { description: 'Returns metadata for the downloaded file.', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
              '160014': {
                category: 'REQUEST',
                description: 'No file found for task ID {taskID}.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/task/:task_id/upload_file',
    describeRoute({
      description:
        'This method associates the specified file with the specified task ID and uploads the input file. After the file has been uploaded, the processing of the file begins. <br /><br />Reports often take time to generate and it\'s common for this method to return an HTTP status of 202, which indicates the report is being generated. Use the <b> getTask</b> with the task ID or <b> getTasks</b> to determine the status of a report. <br /><br />The status flow is <code>QUEUED</code> &gt; <code>IN_PROCESS</code> &gt; <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code>. When the status is <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code>, this indicates the file has been processed and the order report can be downloaded. If there are errors, they will be indicated in the report file. <br /><br />For details of how this method is used in the upload flow, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. <p><span class="tablenote"><strong>Note:</strong> This method applies to all Seller Hub feed types and LMS feed types except <code>LMS_ORDER_REPORT</code> and <code>LMS_ACTIVE_INVENTORY_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS feed types</a> and <a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#availabl" target="_blank">Seller Hub feed types</a>.</span></p><p> <span class="tablenote"><b>Note:</b> You must use a <strong>Content-Type</strong> header with its value set to "<strong>multipart/form-data</strong>". See <a href="/api-docs/sell/feed/resources/task/methods/uploadFile#h2-samples">Samples</a> for information.</span></p>',
      operationId: 'uploadFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160020': {
                category: 'REQUEST',
                description: 'The format of the file to be uploaded is invalid. {additionalInfo}',
                domain: 'API_FEED',
              },
              '160023': {
                category: 'REQUEST',
                description: 'Task {taskID} cannot upload a file.',
                domain: 'API_FEED',
              },
              '160026': {
                category: 'REQUEST',
                description:
                  'This task has expired and you cannot use it to upload a file. You must upload a file within a hour of creating the task.',
                domain: 'API_FEED',
              },
              '160028': {
                category: 'REQUEST',
                description:
                  'The file you tried to upload is too large. Please try using a smaller file. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
              '160100': {
                category: 'REQUEST',
                description:
                  "Payload not found. Make sure your file is uploaded inside the Request Body under the key name 'file'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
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
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: Type.Optional(
              Type.String({
                description:
                  'The file type. The only presently supported type is <code>form-data</code>.',
              }),
            ),
          },
          { description: 'The metadata for the file.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
