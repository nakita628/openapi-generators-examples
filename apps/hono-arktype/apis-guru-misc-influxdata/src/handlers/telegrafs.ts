import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  TelegrafRequestSchema,
} from '../components'

export const telegrafsHandler = new Hono()
  .get(
    '/telegrafs',
    sValidator('query', type({ 'orgID?': 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', TelegrafRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator(
      'header',
      type({
        'zap-trace-span?': 'string',
        'accept?': "'application/toml' | 'application/json' | 'application/octet-stream'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/telegrafs/:telegrafID',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', TelegrafRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/labels',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/labels',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/labels/:labelID',
    sValidator('param', type({ telegrafID: 'string', labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/members',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/members',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/members/:userID',
    sValidator('param', type({ userID: 'string', telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/owners',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/owners',
    sValidator('param', type({ telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/owners/:userID',
    sValidator('param', type({ userID: 'string', telegrafID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
