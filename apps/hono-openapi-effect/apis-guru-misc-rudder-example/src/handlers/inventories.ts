import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('queueInformation').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      queueMaxSize: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [50],
                      }),
                      queueSaturated: Schema.Boolean.annotate({
                        description: 'Is the inventory queue full',
                        jsonSchemaExamples: [false],
                      }),
                    }).annotate({ description: 'Information about the service' }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('uploadInventory').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
                      ],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
            }),
          ),
          signature: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('fileWatcherRestart').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: ['Incoming inventory watcher restarted'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('fileWatcherStart').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: ['Incoming inventory watcher started'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('fileWatcherStop').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: ['Incoming inventory watcher stopped'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
