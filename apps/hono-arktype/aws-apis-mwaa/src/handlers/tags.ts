import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagValueSchema, TagKeySchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:ResourceArn',
    sValidator(
      'param',
      type({
        ResourceArn: type('string')
          .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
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
    '/tags/:ResourceArn',
    sValidator(
      'param',
      type({
        ResourceArn: type('string')
          .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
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
    sValidator(
      'json',
      type({
        Tags: type({ '[string]': TagValueSchema }).describe(
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:ResourceArn#tagKeys',
    sValidator(
      'param',
      type({
        ResourceArn: type('string')
          .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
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
