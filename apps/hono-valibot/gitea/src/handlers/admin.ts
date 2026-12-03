import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOrgOptionSchema,
  CreateRepoOptionSchema,
  CreateUserOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditUserOptionSchema,
  RenameUserOptionSchema,
  UpdateVariableOptionSchema,
  UserBadgeOptionSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/actions/jobs',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runners',
    sValidator(
      'query',
      v.partial(
        v.object({
          disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/actions/runners/registration-token', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/actions/runners/:runner_id',
    sValidator('param', v.object({ runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/runners/:runner_id',
    sValidator('param', v.object({ runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/actions/runners/:runner_id',
    sValidator('param', v.object({ runner_id: v.string() })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runs',
    sValidator(
      'query',
      v.partial(
        v.object({
          event: v.string(),
          branch: v.string(),
          status: v.string(),
          actor: v.string(),
          head_sha: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/variables',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/variables/:variablename',
    sValidator('param', v.object({ variablename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/actions/variables/:variablename',
    sValidator('param', v.object({ variablename: v.string() })),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/actions/variables/:variablename',
    sValidator('param', v.object({ variablename: v.string() })),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/variables/:variablename',
    sValidator('param', v.object({ variablename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/cron',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/cron/:task', sValidator('param', v.object({ task: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/emails',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/emails/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/hooks',
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(v.picklist(['system', 'default', 'all']), 'system'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/hooks', sValidator('json', CreateHookOptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/hooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/hooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/hooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/orgs',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/packages',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ]),
          q: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          source_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          login_name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          order: v.string(),
          q: v.string(),
          visibility: v.string(),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_admin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_restricted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_2fa_enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          is_prohibit_login: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/users', sValidator('json', CreateUserOptionSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          purge: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', EditUserOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:username/badges',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/badges',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', UserBadgeOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/badges',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', UserBadgeOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/keys',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', CreateKeyOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/keys/:id',
    sValidator(
      'param',
      v.object({
        username: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/orgs',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', CreateOrgOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/rename',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', RenameUserOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/repos',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', CreateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
