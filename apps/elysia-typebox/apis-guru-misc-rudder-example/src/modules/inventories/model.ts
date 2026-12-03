import { t, type UnwrapSchema } from 'elysia'

export const InventoriesModel = {
  queueInformationResponse200: t.Object({
    action: t.Literal('queueInformation', { description: 'The id of the action' }),
    data: t.Object(
      {
        queueMaxSize: t.Integer({ maximum: 9007199254740991, example: 50 }),
        queueSaturated: t.Boolean({ example: false, description: 'Is the inventory queue full' }),
      },
      { description: 'Information about the service' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  uploadInventoryBody: t.Form({
    file: t.Optional(
      t.File({
        description:
          'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
      }),
    ),
    signature: t.Optional(
      t.File({
        description:
          'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
      }),
    ),
  }),
  uploadInventoryResponse200: t.Object({
    action: t.Literal('uploadInventory', { description: 'The id of the action' }),
    data: t.String({
      example:
        "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  fileWatcherRestartResponse200: t.Object({
    action: t.Literal('fileWatcherRestart', { description: 'The id of the action' }),
    data: t.String({ example: 'Incoming inventory watcher restarted' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  fileWatcherStartResponse200: t.Object({
    action: t.Literal('fileWatcherStart', { description: 'The id of the action' }),
    data: t.String({ example: 'Incoming inventory watcher started' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  fileWatcherStopResponse200: t.Object({
    action: t.Literal('fileWatcherStop', { description: 'The id of the action' }),
    data: t.String({ example: 'Incoming inventory watcher stopped' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type InventoriesModel = {
  [k in keyof typeof InventoriesModel]: UnwrapSchema<(typeof InventoriesModel)[k]>
}
