import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringEmpty256Schema, String128Schema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn',
    sValidator(
      'param',
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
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
  .post(
    '/tags/:resourceArn',
    sValidator(
      'param',
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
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
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.record(v.string(), StringEmpty256Schema),
          v.description('The tags assigned to resources.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resourceArn#tagKeys',
    sValidator(
      'param',
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(String128Schema),
          v.minLength(0),
          v.maxLength(50),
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
