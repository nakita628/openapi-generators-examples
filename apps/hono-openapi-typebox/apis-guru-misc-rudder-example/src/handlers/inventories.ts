import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('queueInformation', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      {
                        queueMaxSize: Type.Integer({ examples: [50] }),
                        queueSaturated: Type.Boolean({
                          description: 'Is the inventory queue full',
                          examples: [false],
                        }),
                      },
                      { description: 'Information about the service' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('uploadInventory', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({
                      examples: [
                        "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
                      ],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.String({
              description:
                'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
            }),
          ),
          signature: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('fileWatcherRestart', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({ examples: ['Incoming inventory watcher restarted'] }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('fileWatcherStart', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({ examples: ['Incoming inventory watcher started'] }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('fileWatcherStop', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({ examples: ['Incoming inventory watcher stopped'] }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
