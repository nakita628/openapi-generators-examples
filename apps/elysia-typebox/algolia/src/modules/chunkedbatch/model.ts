import { t, type UnwrapSchema } from 'elysia'
import { BatchResponseSchema } from '../../components/schemas'

export const ChunkedbatchModel = {
  chunkedBatchQuery: t.Object({
    indexName: t.String(),
    objects: t.Array(t.Object({})),
    action: t.Optional(
      t.UnionEnum(
        [
          'addObject',
          'updateObject',
          'partialUpdateObject',
          'partialUpdateObjectNoCreate',
          'deleteObject',
          'delete',
          'clear',
        ],
        {
          description:
            'Which indexing operation to perform:\n\n- `addObject`: adds records to an index.\n   Equivalent to the "Add a new record (with auto-generated object ID)" operation.\n- `updateObject`: adds or replaces records in an index.\n   Equivalent to the "Add or replace a record" operation.\n- `partialUpdateObject`: adds or updates attributes within records.\n   Equivalent to the "Add or update attributes" operation with the `createIfNoExists` parameter set to true.\n   (If a record with the specified `objectID` doesn\'t exist in the specified index, this action adds the record to the index).\n- `partialUpdateObjectNoCreate`: same as `partialUpdateObject`, but with `createIfNoExists` set to false.\n   (A record isn\'t added to the index if its `objectID` doesn\'t exist).\n- `deleteObject`: delete records from an index.\n  Equivalent to the "Delete a record" operation.\n- `delete`. Delete an index. Equivalent to the "Delete an index" operation.\n- `clear`: delete all records from an index. Equivalent to the "Delete all records from an index operation".\n',
          default: undefined,
        },
      ),
    ),
    waitForTasks: t.Optional(t.Boolean()),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  chunkedBatchResponse200: t.Array(BatchResponseSchema),
} as const

export type ChunkedbatchModel = {
  [k in keyof typeof ChunkedbatchModel]: UnwrapSchema<(typeof ChunkedbatchModel)[k]>
}
