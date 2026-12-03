import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const exportHandler = new Hono()
  .delete(
    '/export/realm/:export_id',
    sValidator(
      'param',
      type({
        export_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/realm', (c) => { throw new Error('Not implemented') })
  .post(
    '/export/realm',
    sValidator(
      'form',
      type({
        'export_type?': type("'public' | 'full_with_consent' | 'full_without_consent'").describe(
          'Whether the data export should be public, full with consent,\nor full without consent.\n\n- `public` = Public data only export.\n- `full_with_consent` = Public and private data export (with consent), which includes\n  private data for users who have granted consent.\n- `full_without_consent` = All public and private data export, which includes private data for\n  all users. This option requires the organization to have\n  the `owner_full_content_access` feature enabled.\n\nIf not specified, defaults to `public`.\n\n**Changes**: Zulip 12.0 (feature level 449) changed the type of\nthis field from int to string with `1` being replaced by `public` and\n`2` being replaced by `full_with_consent`. The option `full_without_consent`\nwas added for full exports without member consent.\n\nNew in Zulip 10.0 (feature level 304). Previously,\nall export requests were public data exports.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/export/realm/consents', (c) => { throw new Error('Not implemented') })
