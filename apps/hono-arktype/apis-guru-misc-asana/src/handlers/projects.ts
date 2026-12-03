import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  ProjectBriefRequestSchema,
  ProjectDuplicateRequestSchema,
  ProjectRequestSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionRequestSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
        'workspace?': 'string',
        'team?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:project_gid',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_gid',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addCustomFieldSetting',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': AddCustomFieldSettingRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addFollowers',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': AddFollowersRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addMembers',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': AddMembersRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/custom_field_settings',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/duplicate',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectDuplicateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_briefs',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectBriefRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/project_memberships',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'user?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/project_statuses',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_statuses',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectStatusBaseSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeCustomFieldSetting',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': RemoveCustomFieldSettingRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeFollowers',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': RemoveFollowersRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeMembers',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': RemoveMembersRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/saveAsTemplate',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectSaveAsTemplateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/sections',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': SectionRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections/insert',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectSectionInsertRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/task_counts',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/tasks',
    sValidator('param', type({ project_gid: 'string' })),
    sValidator(
      'query',
      type({
        'completed_since?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
