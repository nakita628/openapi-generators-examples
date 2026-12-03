import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, StringMin1Max512PatternSSSchema, S3WordsListSchema } from '../components'

export const allowListsHandler = new Hono()
  .get(
    '/allow-lists',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allow-lists',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          }),
        criteria: z
          .object({
            regex: z
              .intersection(
                StringMin1Max512PatternSSSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  }),
              )
              .exactOptional(),
            s3WordsList: z
              .intersection(
                S3WordsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The location and name of the S3 object that lists specific text to ignore.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          }),
        description: z
          .string()
          .regex(/^[\s\S]+$/)
          .min(1)
          .max(512)
          .meta({
            description:
              'A custom description of the allow list. The description can contain as many as 512 characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^.+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'A custom name for the allow list. The name can contain as many as 128 characters.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/allow-lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/allow-lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        criteria: z
          .object({
            regex: z
              .intersection(
                StringMin1Max512PatternSSSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  }),
              )
              .exactOptional(),
            s3WordsList: z
              .intersection(
                S3WordsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The location and name of the S3 object that lists specific text to ignore.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          }),
        description: z
          .string()
          .regex(/^[\s\S]+$/)
          .min(1)
          .max(512)
          .meta({
            description:
              'A custom description of the allow list. The description can contain as many as 512 characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^.+$/)
          .min(1)
          .max(128)
          .meta({
            description:
              'A custom name for the allow list. The name can contain as many as 128 characters.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allow-lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ ignoreJobChecks: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
