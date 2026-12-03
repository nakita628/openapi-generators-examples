import { Elysia } from 'elysia'
import { InventoriesModel } from './model'

export const inventories = new Elysia()
  .get('/inventories/info', () => { throw new Error('Not implemented') }, {
    response: { 200: InventoriesModel.queueInformationResponse200 },
    detail: {
      tags: ['Inventories'],
      summary: 'Get information about inventory processing queue',
      description: 'Provide information about the current state of the inventory processor',
      operationId: 'queueInformation',
    },
  })
  .post('/inventories/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: InventoriesModel.uploadInventoryBody,
    response: { 200: InventoriesModel.uploadInventoryResponse200 },
    detail: {
      tags: ['Inventories'],
      summary: 'Upload an inventory for processing',
      description: 'Upload an inventory to the web application',
      operationId: 'uploadInventory',
    },
  })
  .post('/inventories/watcher/restart', () => { throw new Error('Not implemented') }, {
    response: { 200: InventoriesModel.fileWatcherRestartResponse200 },
    detail: {
      tags: ['Inventories'],
      summary: 'Restart inventory watcher',
      description: 'Restart the inventory watcher if necessary',
      operationId: 'fileWatcherRestart',
    },
  })
  .post('/inventories/watcher/start', () => { throw new Error('Not implemented') }, {
    response: { 200: InventoriesModel.fileWatcherStartResponse200 },
    detail: {
      tags: ['Inventories'],
      summary: 'Start inventory watcher',
      description: 'Start the inventory watcher if necessary',
      operationId: 'fileWatcherStart',
    },
  })
  .post('/inventories/watcher/stop', () => { throw new Error('Not implemented') }, {
    response: { 200: InventoriesModel.fileWatcherStopResponse200 },
    detail: {
      tags: ['Inventories'],
      summary: 'Stop inventory watcher',
      description: 'Stop the inventory watcher if necessary',
      operationId: 'fileWatcherStop',
    },
  })
