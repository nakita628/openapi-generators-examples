import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tHandler = new Hono()
  .get(
    '/t/:id/posts.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator('json', Type.Object({ 'post_ids[]': Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/-/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        topic: Type.Optional(
          Type.Object({
            title: Type.Optional(Type.String()),
            category_id: Type.Optional(Type.Integer()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({ user: Type.Optional(Type.String()), email: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite-group.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        group: Type.Optional(Type.String({ description: 'The name of the group to invite' })),
        should_notify: Type.Optional(
          Type.Boolean({ description: 'Whether to notify the group, it defaults to true' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([
          Type.Literal('closed'),
          Type.Literal('pinned'),
          Type.Literal('pinned_globally'),
          Type.Literal('archived'),
          Type.Literal('visible'),
        ]),
        enabled: Type.Union([Type.Literal('true'), Type.Literal('false')]),
        until: Type.Optional(
          Type.String({
            description: 'Only required for `pinned` and `pinned_globally`',
            examples: ['2030-12-31'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        notification_level: Type.Union([
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator('json', Type.Object({ timestamp: Type.String({ examples: ['1594291380'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        time: Type.Optional(Type.String({ examples: [''] })),
        status_type: Type.Optional(Type.String()),
        based_on_last_post: Type.Optional(Type.Boolean()),
        category_id: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    tbValidator('param', Type.Object({ external_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
