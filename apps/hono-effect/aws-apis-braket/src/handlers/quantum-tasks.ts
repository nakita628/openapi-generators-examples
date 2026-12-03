import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SearchQuantumTasksFilterSchema } from '../components'

export const quantumTasksHandler = new Hono().post(
  '/quantum-tasks',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        filters: Schema.Array(SearchQuantumTasksFilterSchema)
          .check(Schema.isMinLength(0), Schema.isMaxLength(10))
          .annotate({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
        maxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({ description: 'Maximum number of results to return in the response.' }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
