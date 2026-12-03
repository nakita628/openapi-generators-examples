import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  action: v.pipe(
                    v.literal('queueInformation'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({
                      queueMaxSize: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [50] }),
                      ),
                      queueSaturated: v.pipe(
                        v.boolean(),
                        v.description('Is the inventory queue full'),
                        v.metadata({ examples: [false] }),
                      ),
                    }),
                    v.description('Information about the service'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('uploadInventory'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description(
              'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
            ),
          ),
          signature: v.pipe(
            v.file(),
            v.description(
              'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
            ),
          ),
        }),
      ),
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
                v.object({
                  action: v.pipe(
                    v.literal('fileWatcherRestart'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Incoming inventory watcher restarted'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('fileWatcherStart'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Incoming inventory watcher started'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('fileWatcherStop'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Incoming inventory watcher stopped'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
