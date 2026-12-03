import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('mobile'), Type.Literal('web')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/session_configurations',
    tbValidator(
      'query',
      Type.Object({ type: Type.Union([Type.Literal('mobile'), Type.Literal('web')]) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        session_configuration: Type.Object({
          absolute_session_ttl: Type.Integer({
            minimum: 600,
            maximum: 18144000,
            description: 'Absolute session time to live in seconds',
            examples: [3600],
          }),
          idle_session_ttl: Type.Integer({
            minimum: 60,
            maximum: 15552000,
            description: 'Idle session time to live in seconds',
            examples: [600],
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session_configurations',
    tbValidator(
      'query',
      Type.Object({ type: Type.Union([Type.Literal('mobile'), Type.Literal('web')]) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
