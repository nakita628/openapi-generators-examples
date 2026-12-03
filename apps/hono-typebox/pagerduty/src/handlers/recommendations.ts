import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RecommendedRuleDecisionSchema } from '../components'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/event_orchestrations/rules',
    tbValidator(
      'query',
      Type.Object({
        service_id: Type.Optional(Type.String()),
        'service_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'actions[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('suppress'),
              Type.Literal('severity'),
              Type.Literal('priority'),
            ]),
            { uniqueItems: true },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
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
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/dismiss',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), recommendation_id: Type.String() }),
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
    tbValidator('json', RecommendedRuleDecisionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/accept',
    tbValidator(
      'param',
      Type.Object({ service_id: Type.String(), recommendation_id: Type.String() }),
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
  .delete(
    '/recommendations/event_orchestrations/services/:service_id/accepted_rules/:rule_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), rule_id: Type.String() })),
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
