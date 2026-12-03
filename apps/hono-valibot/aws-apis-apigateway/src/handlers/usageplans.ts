import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          position: v.string(),
          keyId: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usageplans',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the usage plan.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the usage plan.')),
        ),
        apiStages: v.optional(
          v.pipe(
            v.array(ApiStageSchema),
            v.description('The associated API stages of the usage plan.'),
          ),
        ),
        throttle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                burstLimit: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
                    ),
                  ),
                ]),
                rateLimit: v.intersect([
                  DoubleSchema,
                  v.pipe(v.any(), v.description('The API target request rate limit.')),
                ]),
              }),
            ),
            v.description(' The API request rate limits.'),
          ),
        ),
        quota: v.optional(
          v.pipe(
            v.partial(
              v.object({
                limit: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The target maximum number of requests that can be made in a given time period.',
                    ),
                  ),
                ]),
                offset: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of requests subtracted from the given limit in the initial time period.',
                    ),
                  ),
                ]),
                period: v.intersect([
                  QuotaPeriodTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Quotas configured for a usage plan.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/keys',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          position: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usageplans/:usageplanId/keys',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        keyId: v.pipe(
          v.string(),
          v.description('The identifier of a UsagePlanKey resource for a plan customer.'),
        ),
        keyType: v.pipe(
          v.string(),
          v.description('The type of a UsagePlanKey resource for a plan customer.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usageplans/:usageplanId',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/usageplans/:usageplanId',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/keys/:keyId',
    sValidator('param', v.object({ usageplanId: v.string(), keyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usageplans/:usageplanId/keys/:keyId',
    sValidator('param', v.object({ usageplanId: v.string(), keyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usageplans/:usageplanId/usage#startDate&endDate',
    sValidator('param', v.object({ usageplanId: v.string() })),
    sValidator(
      'query',
      v.object({
        keyId: v.optional(v.string()),
        startDate: v.string(),
        endDate: v.string(),
        position: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/usageplans/:usageplanId/keys/:keyId/usage',
    sValidator('param', v.object({ usageplanId: v.string(), keyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
