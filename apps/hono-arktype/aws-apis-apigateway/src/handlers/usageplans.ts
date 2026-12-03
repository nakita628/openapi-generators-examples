import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  DoubleSchema,
  ApiStageSchema,
  IntegerSchema,
  QuotaPeriodTypeSchema,
  PatchOperationSchema,
} from '../components'

export const usageplansHandler = new Hono()
  .get(
    '/usageplans',
    sValidator(
      'query',
      type({
        'position?': 'string',
        'keyId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usageplans',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the usage plan.'),
        'description?': type('string').describe('The description of the usage plan.'),
        'apiStages?': type(ApiStageSchema)
          .array()
          .describe('The associated API stages of the usage plan.'),
        'throttle?': type({
          'burstLimit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
            ),
          ),
          'rateLimit?': type(DoubleSchema).and(
            type('unknown').describe('The API target request rate limit.'),
          ),
        }).describe(' The API request rate limits.'),
        'quota?': type({
          'limit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The target maximum number of requests that can be made in a given time period.',
            ),
          ),
          'offset?': type(IntegerSchema).and(
            type('unknown').describe(
              'The number of requests subtracted from the given limit in the initial time period.',
            ),
          ),
          'period?': type(QuotaPeriodTypeSchema).and(
            type('unknown').describe(
              'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
            ),
          ),
        }).describe('Quotas configured for a usage plan.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/keys',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'query',
      type({
        'position?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usageplans/:usageplanId/keys',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        keyId: type('string').describe(
          'The identifier of a UsagePlanKey resource for a plan customer.',
        ),
        keyType: type('string').describe(
          'The type of a UsagePlanKey resource for a plan customer.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usageplans/:usageplanId',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/usageplans/:usageplanId',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/keys/:keyId',
    sValidator('param', type({ usageplanId: 'string', keyId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usageplans/:usageplanId/keys/:keyId',
    sValidator('param', type({ usageplanId: 'string', keyId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/usage#startDate&endDate',
    sValidator('param', type({ usageplanId: 'string' })),
    sValidator(
      'query',
      type({
        'keyId?': 'string',
        startDate: 'string',
        endDate: 'string',
        'position?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/usageplans/:usageplanId/keys/:keyId/usage',
    sValidator('param', type({ usageplanId: 'string', keyId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
