import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    describeRoute({
      summary: 'Clear an index and restart the indexer.',
      operationId: 'clearIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'idx to be deleted and indexer restarting',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idx_name: Schema.Literals(['JobIndex', 'ServiceLogIndex']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexer/storage',
    describeRoute({
      summary: 'Get index storage sizes (disk and S3).',
      operationId: 'getIndexStorageSizes',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'storage sizes for each index',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    job_index: Schema.optionalKey(
                      Schema.Struct({
                        disk_size_bytes: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                        s3_size_bytes: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                      }),
                    ),
                    service_log_index: Schema.optionalKey(
                      Schema.Struct({
                        disk_size_bytes: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                        s3_size_bytes: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexer/status',
    describeRoute({
      summary: 'Get indexer status including liveness and storage sizes.',
      operationId: 'getIndexerStatus',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'indexer status for each index',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    job_indexer: Schema.optionalKey(
                      Schema.Struct({
                        is_alive: Schema.optionalKey(Schema.Boolean),
                        state: Schema.optionalKey(
                          Schema.Literals(['running', 'stale', 'never_started']),
                        ),
                        last_locked_at: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                        ),
                        owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        storage: Schema.optionalKey(
                          Schema.Struct({
                            disk_size_bytes: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                            s3_size_bytes: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                          }),
                        ),
                      }),
                    ),
                    log_indexer: Schema.optionalKey(
                      Schema.Struct({
                        is_alive: Schema.optionalKey(Schema.Boolean),
                        state: Schema.optionalKey(
                          Schema.Literals(['running', 'stale', 'never_started']),
                        ),
                        last_locked_at: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                        ),
                        owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        storage: Schema.optionalKey(
                          Schema.Struct({
                            disk_size_bytes: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                            s3_size_bytes: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
