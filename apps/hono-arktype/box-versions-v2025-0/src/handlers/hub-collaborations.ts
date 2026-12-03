import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationUpdateRequestSchema,
} from '../components'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    sValidator(
      'query',
      type({
        hub_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubCollaborationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', type({ hub_collaboration_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', type({ hub_collaboration_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubCollaborationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    sValidator('param', type({ hub_collaboration_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
