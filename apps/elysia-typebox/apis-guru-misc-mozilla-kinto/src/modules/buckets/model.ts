import { t, type UnwrapSchema } from 'elysia'

export const BucketsModel = {
  get_bucketsQuery: t.Object({
    _limit: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _sort: t.Optional(t.Array(t.String())),
    _token: t.Optional(t.String()),
    _since: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _to: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _before: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    id: t.Optional(t.String()),
    last_modified: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _fields: t.Optional(t.Array(t.String())),
  }),
  get_bucketsHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_bucketsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              'collection:schema': t.Optional(t.Record(t.String(), t.Unknown())),
              'group:schema': t.Optional(t.Record(t.String(), t.Unknown())),
              'record:schema': t.Optional(t.Record(t.String(), t.Unknown())),
            },
            { additionalProperties: t.Unknown(), title: 'Data' },
          ),
          { default: [] },
        ),
      ),
    },
    { title: 'Schema' },
  ),
  get_bucketsResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketsResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketsResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketsResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketsResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketsResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessQuery: t.Object({
    _limit: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _sort: t.Optional(t.Array(t.String())),
    _token: t.Optional(t.String()),
    _since: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _to: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _before: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    id: t.Optional(t.String()),
    last_modified: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _fields: t.Optional(t.Array(t.String())),
  }),
  get_changessHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_changessResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              bucket: t.String({ title: 'Bucket' }),
              collection: t.String({ title: 'Collection' }),
              host: t.String({ title: 'Host' }),
            },
            { title: 'Data' },
          ),
          { default: [] },
        ),
      ),
    },
    { title: 'Schema' },
  ),
  get_changessResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_changessResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  getCollectionChangesetParams: t.Object({ bucket_id: t.String(), collection_id: t.String() }),
  getCollectionChangesetQuery: t.Object({
    _since: t.Optional(t.String({ pattern: '^"([0-9]+?)"$' })),
    _expected: t.String(),
    _limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    bucket: t.Optional(t.String()),
    collection: t.Optional(t.String()),
  }),
  get_collectionsParams: t.Object({ bucket_id: t.String() }),
  get_collectionsQuery: t.Object({
    _limit: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _sort: t.Optional(t.Array(t.String())),
    _token: t.Optional(t.String()),
    _since: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _to: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _before: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    id: t.Optional(t.String()),
    last_modified: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _fields: t.Optional(t.Array(t.String())),
  }),
  get_collectionsHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_collectionsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              cache_expires: t.Optional(
                t.Integer({ maximum: 9007199254740991, title: 'Cache Expires' }),
              ),
              schema: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Schema' })),
            },
            { additionalProperties: t.Unknown(), title: 'Data' },
          ),
          { default: [] },
        ),
      ),
    },
    { title: 'Schema' },
  ),
  get_collectionsResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionsResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionsResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionsResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionsResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionsResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsParams: t.Object({ bucket_id: t.String(), collection_id: t.String() }),
  get_recordsQuery: t.Object({
    _limit: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _sort: t.Optional(t.Array(t.String())),
    _token: t.Optional(t.String()),
    _since: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _to: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _before: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    id: t.Optional(t.String()),
    last_modified: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _fields: t.Optional(t.Array(t.String())),
  }),
  get_recordsHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_recordsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(t.Record(t.String(), t.Unknown(), { title: 'Data' }), { default: [] }),
      ),
    },
    { title: 'Schema' },
  ),
  get_recordsResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordsResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordParams: t.Object({ bucket_id: t.String(), collection_id: t.String(), id: t.String() }),
  get_recordQuery: t.Object({ _fields: t.Optional(t.Array(t.String())) }),
  get_recordHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_recordResponse200: t.Object(
    {
      data: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Data' })),
      permissions: t.Optional(
        t.Object(
          {
            read: t.Optional(t.Array(t.String(), { title: 'Read' })),
            write: t.Optional(t.Array(t.String(), { title: 'Write' })),
          },
          { title: 'Permissions' },
        ),
      ),
    },
    { title: 'ObjectSchema' },
  ),
  get_recordResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_recordResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  create_attachmentParams: t.Object({
    bucket_id: t.String(),
    collection_id: t.String(),
    id: t.String(),
  }),
  delete_attachmentParams: t.Object({
    bucket_id: t.String(),
    collection_id: t.String(),
    id: t.String(),
  }),
  get_collectionParams: t.Object({ bucket_id: t.String(), collection_id: t.String() }),
  get_collectionQuery: t.Object({ _fields: t.Optional(t.Array(t.String())) }),
  get_collectionHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_collectionResponse200: t.Object(
    {
      data: t.Optional(
        t.Object(
          {
            cache_expires: t.Optional(
              t.Integer({ maximum: 9007199254740991, title: 'Cache Expires' }),
            ),
            schema: t.Optional(t.Record(t.String(), t.Unknown(), { title: 'Schema' })),
          },
          { additionalProperties: t.Unknown(), title: 'Data' },
        ),
      ),
      permissions: t.Optional(
        t.Object(
          {
            read: t.Optional(t.Array(t.String(), { title: 'Read' })),
            'record:create': t.Optional(t.Array(t.String(), { title: 'Record:Create' })),
            write: t.Optional(t.Array(t.String(), { title: 'Write' })),
          },
          { title: 'Permissions' },
        ),
      ),
    },
    { title: 'ObjectSchema' },
  ),
  get_collectionResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_collectionResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsParams: t.Object({ bucket_id: t.String() }),
  get_groupsQuery: t.Object({
    _limit: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _sort: t.Optional(t.Array(t.String())),
    _token: t.Optional(t.String()),
    _since: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _to: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _before: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    id: t.Optional(t.String()),
    last_modified: t.Optional(t.Integer({ minimum: 0, maximum: 9223372036854776000 })),
    _fields: t.Optional(t.Array(t.String())),
  }),
  get_groupsHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_groupsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            { members: t.Optional(t.Array(t.String(), { title: 'Members', default: [] })) },
            { additionalProperties: t.Unknown(), title: 'Data' },
          ),
          { default: [] },
        ),
      ),
    },
    { title: 'Schema' },
  ),
  get_groupsResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupsResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupParams: t.Object({ bucket_id: t.String(), id: t.String() }),
  get_groupQuery: t.Object({ _fields: t.Optional(t.Array(t.String())) }),
  get_groupHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_groupResponse200: t.Object(
    {
      data: t.Optional(
        t.Object(
          { members: t.Optional(t.Array(t.String(), { title: 'Members', default: [] })) },
          { additionalProperties: t.Unknown(), title: 'Data' },
        ),
      ),
      permissions: t.Optional(
        t.Object(
          {
            read: t.Optional(t.Array(t.String(), { title: 'Read' })),
            write: t.Optional(t.Array(t.String(), { title: 'Write' })),
          },
          { title: 'Permissions' },
        ),
      ),
    },
    { title: 'ObjectSchema' },
  ),
  get_groupResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_groupResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketParams: t.Object({ bucket_id: t.String() }),
  get_bucketQuery: t.Object({ _fields: t.Optional(t.Array(t.String())) }),
  get_bucketHeaders: t.Object({
    'if-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
    'if-none-match': t.Optional(t.String({ pattern: '^"([0-9]+?)"$|\\*' })),
  }),
  get_bucketResponse200: t.Object(
    {
      data: t.Optional(
        t.Object(
          {
            'collection:schema': t.Optional(t.Record(t.String(), t.Unknown())),
            'group:schema': t.Optional(t.Record(t.String(), t.Unknown())),
            'record:schema': t.Optional(t.Record(t.String(), t.Unknown())),
          },
          { additionalProperties: t.Unknown(), title: 'Data' },
        ),
      ),
      permissions: t.Optional(
        t.Object(
          {
            'collection:create': t.Optional(t.Array(t.String(), { title: 'Collection:Create' })),
            'group:create': t.Optional(t.Array(t.String(), { title: 'Group:Create' })),
            read: t.Optional(t.Array(t.String(), { title: 'Read' })),
            write: t.Optional(t.Array(t.String(), { title: 'Write' })),
          },
          { title: 'Permissions' },
        ),
      ),
    },
    { title: 'ObjectSchema' },
  ),
  get_bucketResponse400: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponse401: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponse403: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponse406: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponse412: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
  get_bucketResponsedefault: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, title: 'Code' }),
      details: t.Optional(t.Unknown()),
      errno: t.Integer({ maximum: 9007199254740991, title: 'Errno' }),
      error: t.String({ title: 'Error' }),
      info: t.Optional(t.String({ title: 'Info' })),
      message: t.Optional(t.String({ title: 'Message' })),
    },
    { title: 'ErrorSchema' },
  ),
} as const

export type BucketsModel = {
  [k in keyof typeof BucketsModel]: UnwrapSchema<(typeof BucketsModel)[k]>
}
