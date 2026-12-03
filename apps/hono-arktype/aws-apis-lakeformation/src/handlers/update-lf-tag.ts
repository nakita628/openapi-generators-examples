import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LFTagValueSchema } from '../components'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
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
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag for which to add or delete values.'),
      'TagValuesToDelete?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to delete from the LF-tag.'),
      'TagValuesToAdd?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to add from the LF-tag.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
