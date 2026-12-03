import { Elysia, t } from 'elysia'
import {
  CreatedResultSchema,
  CustomFieldSchema,
  ItemSchema,
  ItemCreateBodySchema,
  ItemSummarySchema,
  ItemUpdateBodySchema,
} from '../../components/schemas'
import { ItemModel } from './model'

export const item = new Elysia()
  .model({
    CreatedResult: CreatedResultSchema,
    CustomField: CustomFieldSchema,
    Item: ItemSchema,
    ItemCreateBody: ItemCreateBodySchema,
    ItemSummary: ItemSummarySchema,
    ItemUpdateBody: ItemUpdateBodySchema,
  })
  .get('/item/get', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemGetQuery,
    response: {
      200: ItemModel.itemGetResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get item(s) by id, label or description',
      description:
        "Exactly one of 'id', 'label' or 'description' is required. 'label' and 'description' lookups are searches: they accept 'like', 'limit' and 'offset' and return X-Total-Count. renewal_period contains the stored individual renewal setting, not the effective folder/item deadline.",
      operationId: 'itemGet',
    },
  })
  .get('/item/inFolders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemInFoldersQuery,
    response: {
      200: ItemModel.itemInFoldersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get items contained in a list of folders',
      operationId: 'itemInFolders',
    },
  })
  .get('/item/findByUrl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemFindByUrlQuery,
    response: {
      200: ItemModel.itemFindByUrlResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'Find items whose URL matches', operationId: 'itemFindByUrl' },
  })
  .get('/item/getOtp', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemGetOtpQuery,
    response: {
      200: ItemModel.itemGetOtpResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get the current TOTP code of an item',
      operationId: 'itemGetOtp',
    },
  })
  .get('/item/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemChangesQuery,
    response: {
      200: ItemModel.itemChangesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Changes to apply to a client cache since a revision',
      description:
        'Delta feed for offline clients. Returns the items that changed after the given revision, and the ones the client must drop. Cursor based: store the returned cursor and pass it as `since` on the next call, repeating while `has_more` is true. A `full_sync_required` of true means the cursor cannot be served — read the vault through item/inFolders and adopt the returned cursor. Start there on a first synchronization, with `since=0`.',
      operationId: 'itemChanges',
    },
  })
  .get('/item/allTags', () => { throw new Error('Not implemented') }, {
    response: {
      200: ItemModel.itemAllTagsResponse200,
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get the distinct item tags the caller can read',
      operationId: 'itemAllTags',
    },
  })
  .post('/item/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ItemModel.itemCreateHeaders,
    body: 'ItemCreateBody',
    response: {
      201: 'CreatedResult',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      409: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Create a new item',
      description:
        'All required fields must be present, even if empty. renewal_period is optional and defaults to 0. Idempotency-Key is optional; within the configured offline synchronization window (90 days by default, 0 for no limit) the same user, key and canonical creation intent return the original 201 response without repeating side effects.',
      operationId: 'itemCreate',
    },
  })
  .put('/item/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemUpdateBody',
    response: {
      200: ItemModel.itemUpdateResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Update an existing item',
      description:
        "Requires 'id' plus at least one updatable field (label, password, description, login, email, url, tags, anyone_can_modify, icon, folder_id, totp, fields, renewal_period). Moving an item out of a personal folder into a shared one redistributes its encryption keys synchronously, so it must be requested on its own: combining it with any other updatable field returns 422. It returns 422 as well when a source encryption key cannot be recovered (the item stays personal), and 409 when the item was modified concurrently. Moving a shared item into the caller's personal folder deletes the other users' encryption keys in the same step; it returns 422 when the caller does not hold every key of the item yet. A move requires the delete right on the item's current folder and the edit right on the target folder, like the web interface: it returns 403 on a current folder granted as ND or NDNE, or a target folder granted as NE, NDNE or R. Omitting renewal_period preserves it; 0 disables the individual policy without resetting password age. A change to renewal_period returns 409 for an item linked to LAPR while the module is enabled (managed account or endpoint connection credential); an unchanged value is accepted.",
      operationId: 'itemUpdate',
    },
  })
  .delete('/item/delete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ItemModel.itemDeleteQuery,
    headers: ItemModel.itemDeleteHeaders,
    response: {
      200: ItemModel.itemDeleteResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Soft-delete an item',
      description:
        'The optional revision is an optimistic-concurrency precondition. Idempotency-Key makes a successful deletion replayable for the configured offline synchronization window (90 days by default, 0 for no limit) without allocating another revision or repeating side effects.',
      operationId: 'itemDelete',
    },
  })
