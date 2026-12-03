import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ItemSchema,
  ItemSummarySchema,
  ItemCreateBodySchema,
  ItemUpdateBodySchema,
  CreatedResultSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  MethodNotAllowedResponse,
  ConflictResponse,
  UnprocessableEntityResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

export const itemHandler = new Hono()
  .get(
    '/item/get',
    describeRoute({
      operationId: 'itemGet',
      summary: 'Get item(s) by id, label or description',
      description:
        "Exactly one of 'id', 'label' or 'description' is required. 'label' and 'description' lookups are searches: they accept 'like', 'limit' and 'offset' and return X-Total-Count. renewal_period contains the stored individual renewal setting, not the effective folder/item deadline.",
      responses: {
        '200': {
          description: 'Matching items (empty array when none)',
          headers: { 'X-Total-Count': { $ref: '#/components/headers/X-Total-Count' } },
          content: { 'application/json': { schema: resolver(z.array(ItemSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        like: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/inFolders',
    describeRoute({
      operationId: 'itemInFolders',
      summary: 'Get items contained in a list of folders',
      responses: {
        '200': {
          description: 'Items in the requested folders (empty array when none)',
          headers: { 'X-Total-Count': { $ref: '#/components/headers/X-Total-Count' } },
          content: { 'application/json': { schema: resolver(z.array(ItemSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        folders: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/findByUrl',
    describeRoute({
      operationId: 'itemFindByUrl',
      summary: 'Find items whose URL matches',
      responses: {
        '200': {
          description: 'Matching items (empty array when none)',
          content: { 'application/json': { schema: resolver(z.array(ItemSummarySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('query', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/getOtp',
    describeRoute({
      operationId: 'itemGetOtp',
      summary: 'Get the current TOTP code of an item',
      responses: {
        '200': {
          description: 'Current TOTP code',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  otp_code: z.string().exactOptional(),
                  expires_in: z.int().exactOptional(),
                  item_id: z.int().exactOptional(),
                  algorithm: z.enum(['sha1', 'sha256', 'sha512']).exactOptional(),
                  digits: z.union([z.literal(6), z.literal(8)]).exactOptional(),
                  period: z.int().min(1).max(86400).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/changes',
    describeRoute({
      operationId: 'itemChanges',
      summary: 'Changes to apply to a client cache since a revision',
      description:
        'Delta feed for offline clients. Returns the items that changed after the given revision, and the ones the client must drop. Cursor based: store the returned cursor and pass it as `since` on the next call, repeating while `has_more` is true. A `full_sync_required` of true means the cursor cannot be served — read the vault through item/inFolders and adopt the returned cursor. Start there on a first synchronization, with `since=0`.',
      responses: {
        '200': {
          description: 'Changes since the given revision',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  cursor: z
                    .int()
                    .meta({ description: 'Cursor to store and send as `since` on the next call.' })
                    .exactOptional(),
                  has_more: z
                    .boolean()
                    .meta({
                      description: 'More changes are waiting: call again with the returned cursor.',
                    })
                    .exactOptional(),
                  full_sync_required: z
                    .boolean()
                    .meta({
                      description:
                        'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
                    })
                    .exactOptional(),
                  changed: z.array(ItemSchema).exactOptional(),
                  removed: z
                    .array(
                      z.object({
                        id: z.int().exactOptional(),
                        revision: z.int().exactOptional(),
                        revision_changed_at: z
                          .int()
                          .meta({
                            description:
                              'Unix UTC timestamp in seconds of the winning journal revision.',
                          })
                          .exactOptional(),
                        reason: z
                          .enum(['deleted', 'purged', 'out_of_scope'])
                          .meta({
                            description:
                              'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        since: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item/allTags',
    describeRoute({
      operationId: 'itemAllTags',
      summary: 'Get the distinct item tags the caller can read',
      responses: {
        '200': {
          description: 'Tag list',
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
        },
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/item/create',
    describeRoute({
      operationId: 'itemCreate',
      summary: 'Create a new item',
      description:
        'All required fields must be present, even if empty. renewal_period is optional and defaults to 0. Idempotency-Key is optional; within the configured offline synchronization window (90 days by default, 0 for no limit) the same user, key and canonical creation intent return the original 201 response without repeating side effects.',
      responses: {
        '201': {
          description: 'Item created',
          headers: {
            Location: {
              description: 'Path-absolute reference of the created resource (item/get?id=N)',
              schema: { type: 'string' },
            },
            'Idempotency-Replayed': { $ref: '#/components/headers/Idempotency-Replayed' },
          },
          content: { 'application/json': { schema: resolver(CreatedResultSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
    validator('json', ItemCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item/update',
    describeRoute({
      operationId: 'itemUpdate',
      summary: 'Update an existing item',
      description:
        "Requires 'id' plus at least one updatable field (label, password, description, login, email, url, tags, anyone_can_modify, icon, folder_id, totp, fields, renewal_period). Moving an item out of a personal folder into a shared one redistributes its encryption keys synchronously, so it must be requested on its own: combining it with any other updatable field returns 422. It returns 422 as well when a source encryption key cannot be recovered (the item stays personal), and 409 when the item was modified concurrently. Moving a shared item into the caller's personal folder deletes the other users' encryption keys in the same step; it returns 422 when the caller does not hold every key of the item yet. A move requires the delete right on the item's current folder and the edit right on the target folder, like the web interface: it returns 403 on a current folder granted as ND or NDNE, or a target folder granted as NE, NDNE or R. Omitting renewal_period preserves it; 0 disables the individual policy without resetting password age. A change to renewal_period returns 409 for an item linked to LAPR while the module is enabled (managed account or endpoint connection credential); an unchanged value is accepted.",
      responses: {
        '200': {
          description: 'Item updated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.boolean().exactOptional(),
                  message: z.string().exactOptional(),
                  item_id: z.int().exactOptional(),
                  revision: z
                    .int()
                    .meta({ description: 'Revision of the item after the update' })
                    .exactOptional(),
                  revision_changed_at: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', ItemUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item/delete',
    describeRoute({
      operationId: 'itemDelete',
      summary: 'Soft-delete an item',
      description:
        'The optional revision is an optimistic-concurrency precondition. Idempotency-Key makes a successful deletion replayable for the configured offline synchronization window (90 days by default, 0 for no limit) without allocating another revision or repeating side effects.',
      responses: {
        '200': {
          description: 'Item deleted',
          headers: {
            'Idempotency-Replayed': { $ref: '#/components/headers/Idempotency-Replayed' },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.boolean().exactOptional(),
                  message: z.string().exactOptional(),
                  item_id: z.int().exactOptional(),
                  revision: z
                    .int()
                    .meta({ description: 'Deletion revision exposed by item/changes' })
                    .exactOptional(),
                  revision_changed_at: z
                    .int()
                    .nullable()
                    .meta({ description: 'Unix UTC timestamp paired with the deletion revision' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        revision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(4294967295),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
