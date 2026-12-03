import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channels: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A short description of the User Group.')),
      ),
      handle: v.optional(
        v.pipe(
          v.string(),
          v.description('A mention handle. Must be unique among channels, users and User Groups.'),
        ),
      ),
      include_count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include the number of users in the User Group.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A name for the User Group. Must be unique among User Groups.'),
        ),
      ),
      usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to update.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
