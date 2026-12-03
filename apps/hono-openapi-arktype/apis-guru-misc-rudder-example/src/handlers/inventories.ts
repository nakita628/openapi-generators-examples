import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const inventoriesHandler = new Hono()
  .get(
    '/inventories/info',
    describeRoute({
      description: 'Provide information about the current state of the inventory processor',
      operationId: 'queueInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'queueInformation'").describe('The id of the action'),
                  data: type({
                    queueMaxSize: 'number.integer',
                    queueSaturated: type('boolean').describe('Is the inventory queue full'),
                  }).describe('Information about the service'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Inventories information',
        },
      },
      summary: 'Get information about inventory processing queue',
      tags: ['Inventories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventories/upload',
    describeRoute({
      description: 'Upload an inventory to the web application',
      operationId: 'uploadInventory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'uploadInventory'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Inventory uploaded',
        },
      },
      summary: 'Upload an inventory for processing',
      tags: ['Inventories'],
    }),
    validator(
      'form',
      type({
        'file?': type('File').describe(
          'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
        ),
        'signature?': type('File').describe(
          'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventories/watcher/restart',
    describeRoute({
      description: 'Restart the inventory watcher if necessary',
      operationId: 'fileWatcherRestart',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'fileWatcherRestart'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Started',
        },
      },
      summary: 'Restart inventory watcher',
      tags: ['Inventories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventories/watcher/start',
    describeRoute({
      description: 'Start the inventory watcher if necessary',
      operationId: 'fileWatcherStart',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'fileWatcherStart'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Started',
        },
      },
      summary: 'Start inventory watcher',
      tags: ['Inventories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventories/watcher/stop',
    describeRoute({
      description: 'Stop the inventory watcher if necessary',
      operationId: 'fileWatcherStop',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'fileWatcherStop'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Stopped',
        },
      },
      summary: 'Stop inventory watcher',
      tags: ['Inventories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
