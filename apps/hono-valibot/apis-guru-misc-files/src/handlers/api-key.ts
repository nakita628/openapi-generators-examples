import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiKeyHandler = new Hono()
  .get('/api_key', (c) => { throw new Error('Not implemented') })
  .delete('/api_key', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api_key',
    sValidator(
      'form',
      v.partial(
        v.object({
          expires_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('API Key expiration date'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Internal name for the API Key.  For your use.'),
            v.metadata({ examples: ['My Main API Key'] }),
          ),
          permission_set: v.pipe(
            v.picklist([
              'none',
              'full',
              'desktop_app',
              'sync_app',
              'office_integration',
              'mobile_app',
            ]),
            v.description(
              'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
            ),
            v.metadata({ examples: ['full'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
