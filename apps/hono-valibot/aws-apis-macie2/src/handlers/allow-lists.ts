import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, StringMin1Max512PatternSSSchema, S3WordsListSchema } from '../components'

export const allowListsHandler = new Hono()
  .get(
    '/allow-lists',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          nextToken: v.string(),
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
    '/allow-lists',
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
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/allow-lists/:id',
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
  .put(
    '/allow-lists/:id',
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
      v.object({
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allow-lists/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ ignoreJobChecks: v.string() }))),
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
