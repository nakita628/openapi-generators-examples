import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  RunManuallySchema,
  TaskCreateRequestSchema,
  TaskUpdateRequestSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'after?': 'string',
        'user?': 'string',
        'org?': 'string',
        'orgID?': 'string',
        'status?': "'active' | 'inactive'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', TaskCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:taskID',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', TaskUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/labels',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/labels',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/labels/:labelID',
    sValidator('param', type({ taskID: 'string', labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/logs',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/members',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/members',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/members/:userID',
    sValidator('param', type({ userID: 'string', taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/owners',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/owners',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/owners/:userID',
    sValidator('param', type({ userID: 'string', taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs',
    sValidator('param', type({ taskID: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'afterTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs',
    sValidator('param', type({ taskID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', RunManuallySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID',
    sValidator('param', type({ taskID: 'string', runID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/runs/:runID',
    sValidator('param', type({ taskID: 'string', runID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    sValidator('param', type({ taskID: 'string', runID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    sValidator('param', type({ taskID: 'string', runID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
