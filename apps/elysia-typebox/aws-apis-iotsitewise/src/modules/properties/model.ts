import { t, type UnwrapSchema } from 'elysia'
import {
  BatchGetAssetPropertyAggregatesEntrySchema,
  BatchGetAssetPropertyValueEntrySchema,
  BatchGetAssetPropertyValueHistoryEntrySchema,
  PutAssetPropertyValueEntrySchema,
} from '../../components/schemas'

export const PropertiesModel = {
  BatchGetAssetPropertyAggregatesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  BatchGetAssetPropertyAggregatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetAssetPropertyAggregatesBody: t.Object({
    entries: t.Array(BatchGetAssetPropertyAggregatesEntrySchema, {
      description:
        'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
    }),
    nextToken: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9+/=]+',
        minLength: 1,
        maxLength: 4096,
        description: 'The token to be used for the next set of paginated results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
      }),
    ),
  }),
  BatchGetAssetPropertyValueQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  BatchGetAssetPropertyValueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetAssetPropertyValueBody: t.Object({
    entries: t.Array(BatchGetAssetPropertyValueEntrySchema, {
      description:
        'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
    }),
    nextToken: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9+/=]+',
        minLength: 1,
        maxLength: 4096,
        description: 'The token to be used for the next set of paginated results.',
      }),
    ),
  }),
  BatchGetAssetPropertyValueHistoryQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  BatchGetAssetPropertyValueHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetAssetPropertyValueHistoryBody: t.Object({
    entries: t.Array(BatchGetAssetPropertyValueHistoryEntrySchema, {
      description:
        'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
    }),
    nextToken: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9+/=]+',
        minLength: 1,
        maxLength: 4096,
        description: 'The token to be used for the next set of paginated results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
      }),
    ),
  }),
  BatchPutAssetPropertyValueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchPutAssetPropertyValueBody: t.Object({
    entries: t.Array(PutAssetPropertyValueEntrySchema, {
      description:
        'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
    }),
  }),
  GetAssetPropertyAggregatesQuery: t.Object({
    assetId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyAlias: t.Optional(
      t.String({ pattern: '[^\\u0000-\\u001F\\u007F]+', minLength: 1, maxLength: 2048 }),
    ),
    aggregateTypes: t.Array(
      t.UnionEnum(['AVERAGE', 'COUNT', 'MAXIMUM', 'MINIMUM', 'SUM', 'STANDARD_DEVIATION'], {
        default: undefined,
      }),
      { minItems: 1 },
    ),
    resolution: t.String({ pattern: '1m|1h|1d', minLength: 2, maxLength: 2 }),
    qualities: t.Optional(
      t.Array(t.UnionEnum(['GOOD', 'BAD', 'UNCERTAIN'], { default: undefined }), {
        minItems: 1,
        maxItems: 1,
      }),
    ),
    startDate: t.Date(),
    endDate: t.Date(),
    timeOrdering: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  GetAssetPropertyAggregatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAssetPropertyValueQuery: t.Object({
    assetId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyAlias: t.Optional(
      t.String({ pattern: '[^\\u0000-\\u001F\\u007F]+', minLength: 1, maxLength: 2048 }),
    ),
  }),
  GetAssetPropertyValueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAssetPropertyValueHistoryQuery: t.Object({
    assetId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyAlias: t.Optional(
      t.String({ pattern: '[^\\u0000-\\u001F\\u007F]+', minLength: 1, maxLength: 2048 }),
    ),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    qualities: t.Optional(
      t.Array(t.UnionEnum(['GOOD', 'BAD', 'UNCERTAIN'], { default: undefined }), {
        minItems: 1,
        maxItems: 1,
      }),
    ),
    timeOrdering: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  GetAssetPropertyValueHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetInterpolatedAssetPropertyValuesQuery: t.Object({
    assetId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    propertyAlias: t.Optional(
      t.String({ pattern: '[^\\u0000-\\u001F\\u007F]+', minLength: 1, maxLength: 2048 }),
    ),
    startTimeInSeconds: t.Integer({ minimum: 1, maximum: 9223372036854774 }),
    startTimeOffsetInNanos: t.Optional(t.Integer({ minimum: 0, maximum: 999999999 })),
    endTimeInSeconds: t.Integer({ minimum: 1, maximum: 9223372036854774 }),
    endTimeOffsetInNanos: t.Optional(t.Integer({ minimum: 0, maximum: 999999999 })),
    quality: t.UnionEnum(['GOOD', 'BAD', 'UNCERTAIN'], { default: undefined }),
    intervalInSeconds: t.Integer({ minimum: 1, maximum: 320000000 }),
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    type: t.String({ minLength: 1, maxLength: 256 }),
    intervalWindowInSeconds: t.Optional(t.Integer({ minimum: 1, maximum: 320000000 })),
  }),
  GetInterpolatedAssetPropertyValuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PropertiesModel = {
  [k in keyof typeof PropertiesModel]: UnwrapSchema<(typeof PropertiesModel)[k]>
}
