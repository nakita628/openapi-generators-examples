import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ItemSchema))) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          like: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ItemSchema))) },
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
      toStandardSchemaV1(
        Type.Object({
          folders: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ItemSummarySchema))),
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
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    otp_code: Type.Optional(Type.String()),
                    expires_in: Type.Optional(Type.Integer()),
                    item_id: Type.Optional(Type.Integer()),
                    algorithm: Type.Optional(
                      Type.Union([
                        Type.Literal('sha1'),
                        Type.Literal('sha256'),
                        Type.Literal('sha512'),
                      ]),
                    ),
                    digits: Type.Optional(Type.Union([Type.Literal(6), Type.Literal(8)])),
                    period: Type.Optional(Type.Integer({ minimum: 1, maximum: 86400 })),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.Integer({
                        description: 'Cursor to store and send as `since` on the next call.',
                      }),
                    ),
                    has_more: Type.Optional(
                      Type.Boolean({
                        description:
                          'More changes are waiting: call again with the returned cursor.',
                      }),
                    ),
                    full_sync_required: Type.Optional(
                      Type.Boolean({
                        description:
                          'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
                      }),
                    ),
                    changed: Type.Optional(Type.Array(ItemSchema)),
                    removed: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          revision: Type.Optional(Type.Integer()),
                          revision_changed_at: Type.Optional(
                            Type.Integer({
                              description:
                                'Unix UTC timestamp in seconds of the winning journal revision.',
                            }),
                          ),
                          reason: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('deleted'),
                                Type.Literal('purged'),
                                Type.Literal('out_of_scope'),
                              ],
                              {
                                description:
                                  'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          since: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreatedResultSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.String({ pattern: '^[!-~]+$', minLength: 1, maxLength: 128 }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ItemCreateBodySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Boolean()),
                    message: Type.Optional(Type.String()),
                    item_id: Type.Optional(Type.Integer()),
                    revision: Type.Optional(
                      Type.Integer({ description: 'Revision of the item after the update' }),
                    ),
                    revision_changed_at: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description:
                            'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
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
    validator('json', toStandardSchemaV1(ItemUpdateBodySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.Boolean()),
                    message: Type.Optional(Type.String()),
                    item_id: Type.Optional(Type.Integer()),
                    revision: Type.Optional(
                      Type.Integer({ description: 'Deletion revision exposed by item/changes' }),
                    ),
                    revision_changed_at: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'Unix UTC timestamp paired with the deletion revision',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          revision: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 4294967295,
                () => 'must be <= 4294967295',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.String({ pattern: '^[!-~]+$', minLength: 1, maxLength: 128 }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
