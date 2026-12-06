import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/cloud/shares',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        remote: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Address of the remote'),
        ),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        name: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Name of the shared resource'),
        ),
        owner: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the receiver'),
        ),
        sharedBy: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the sender'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the user that receives the share'),
        ),
        remoteId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the remote'),
        ),
        sharedByFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the sender'),
        ),
        ownerFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the receiver'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/reshare',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the user that receives the share'),
        ),
        remoteId: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            0n,
          ),
          v.description('ID of the remote'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/permissions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        permissions: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('New permissions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/accept',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/decline',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/unshare',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/revoke',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/move',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        remote: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Address of the remote'),
        ),
        remote_id: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the remote'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
