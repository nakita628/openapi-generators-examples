import { Elysia, t } from 'elysia'
import {
  CreateInventoryTaskRequestSchema,
  InventoryFilterCriteriaSchema,
  InventoryTaskSchema,
  InventoryTaskCollectionSchema,
  UploadSummarySchema,
} from '../../components/schemas'
import { InventoryTaskModel } from './model'

export const inventoryTask = new Elysia()
  .model({
    CreateInventoryTaskRequest: CreateInventoryTaskRequestSchema,
    InventoryFilterCriteria: InventoryFilterCriteriaSchema,
    InventoryTask: InventoryTaskSchema,
    InventoryTaskCollection: InventoryTaskCollectionSchema,
    UploadSummary: UploadSummarySchema,
  })
  .get('/inventory_task', ({ query }) => { throw new Error('Not implemented') }, {
    query: InventoryTaskModel.getInventoryTasksQuery,
    response: { 200: 'InventoryTaskCollection', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['inventory_task'],
      description:
        'This method searches for multiple tasks of a specific feed type, and includes date filters and pagination.',
      operationId: 'getInventoryTasks',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  })
  .post('/inventory_task', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateInventoryTaskRequest',
    response: { 202: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['inventory_task'],
      description:
        'This method creates an inventory-related download task for a specified feed type with optional filter criteria. When using this method, specify the <strong>feedType</strong>. <br/><br/>This method returns the location response header containing the <strong>getInventoryTask</strong> call URI to retrieve the inventory task you just created. The URL includes the eBay-assigned task ID, which you can use to reference the inventory task.<br/><br/>To retrieve the status of the task, use the <strong>getInventoryTask</strong> method to retrieve a single task ID or the <strong>getInventoryTasks</strong> method to retrieve multiple task IDs.<p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p>Presently, this method supports Active Inventory Report. The <strong>ActiveInventoryReport</strong> returns a report that contains price and quantity information for all of the active listings for a specific seller. A seller can use this information to maintain their inventory on eBay.',
      operationId: 'createInventoryTask',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  })
  .get('/inventory_task/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InventoryTaskModel.getInventoryTaskParams,
    response: { 200: 'InventoryTask', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['inventory_task'],
      description:
        'This method retrieves the task details and status of the specified inventory-related task. The input is <strong>task_id</strong>.',
      operationId: 'getInventoryTask',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  })
