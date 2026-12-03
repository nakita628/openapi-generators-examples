import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3ClassificationScopeExclusionUpdateSchema } from '../components'

export const classificationScopesHandler = new Hono()
  .get(
    '/classification-scopes/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    '/classification-scopes/:id',
    sValidator('param', v.object({ id: v.string() })),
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
          s3: v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  S3ClassificationScopeExclusionUpdateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The names of the S3 buckets to add or remove from the list.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification-scopes',
    sValidator('query', v.partial(v.object({ name: v.string(), nextToken: v.string() }))),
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
