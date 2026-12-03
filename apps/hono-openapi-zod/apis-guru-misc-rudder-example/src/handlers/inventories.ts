import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  action: z
                    .literal('queueInformation')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({
                      queueMaxSize: z.int().meta({ examples: [50] }),
                      queueSaturated: z
                        .boolean()
                        .meta({ description: 'Is the inventory queue full', examples: [false] }),
                    })
                    .meta({ description: 'Information about the service' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('uploadInventory')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
                      ],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
          })
          .exactOptional(),
        signature: z
          .file()
          .meta({
            description:
              'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
          })
          .exactOptional(),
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
                z.object({
                  action: z
                    .literal('fileWatcherRestart')
                    .meta({ description: 'The id of the action' }),
                  data: z.string().meta({ examples: ['Incoming inventory watcher restarted'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('fileWatcherStart')
                    .meta({ description: 'The id of the action' }),
                  data: z.string().meta({ examples: ['Incoming inventory watcher started'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('fileWatcherStop')
                    .meta({ description: 'The id of the action' }),
                  data: z.string().meta({ examples: ['Incoming inventory watcher stopped'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
