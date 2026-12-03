import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StateSchema, UserStatusSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/recipients',
    sValidator(
      'query',
      v.object({
        'filterRecipientTypeClasses[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1))),
              ),
            ),
          ),
        ),
        query: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '10',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        id: v.optional(v.nullable(v.string()), null),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/secret',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/state',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ state: v.pipe(StateSchema, v.description('New state of the share')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/user-status',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        userStatus: v.pipe(UserStatusSchema, v.description('New user status for the share')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the source'),
        ),
        value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the source')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
        instance: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/secret',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        secret: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Secret of the recipient'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/property',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the property'),
        ),
        value: v.optional(v.pipe(v.nullable(v.string()), v.description('Value of the property'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/permission',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        recipientClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        recipientValue: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        recipientInstance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        permissionClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission/preset',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        permissionPresetClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('New permission preset of the share'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        secret: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Secret of the share'),
        ),
        arguments: v.pipe(
          v.optional(v.record(v.string(), v.object({})), {}),
          v.description('Arguments for accessing the share'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/shares',
    sValidator(
      'query',
      v.object({
        filterSourceTypeClass: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterSourceTypeValue: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterState: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(StateSchema),
          ),
        ),
        filterUserStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UserStatusSchema),
          ),
        ),
        lastShareID: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '100',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
