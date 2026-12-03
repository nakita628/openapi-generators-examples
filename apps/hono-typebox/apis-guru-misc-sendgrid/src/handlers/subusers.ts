import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MonitorSchema } from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers',
    tbValidator(
      'json',
      Type.Object(
        {
          email: Type.String({ format: 'email', description: 'The email address of the subuser.' }),
          ips: Type.Array(Type.String({ format: 'ipv4' }), {
            description: 'The IP addresses that should be assigned to this subuser.',
          }),
          password: Type.String({
            description: 'The password this subuser will use when logging into SendGrid.',
          }),
          username: Type.String({ description: 'The username for this subuser.' }),
        },
        {
          examples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/reputations',
    tbValidator('query', Type.Object({ usernames: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
        ),
        subusers: Type.String(),
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    tbValidator(
      'query',
      Type.Object({
        date: Type.String(),
        subuser: Type.Optional(Type.String()),
        sort_by_metric: Type.Optional(
          Type.Union(
            [
              Type.Literal('blocks'),
              Type.Literal('bounces'),
              Type.Literal('clicks'),
              Type.Literal('delivered'),
              Type.Literal('opens'),
              Type.Literal('requests'),
              Type.Literal('unique_clicks'),
              Type.Literal('unique_opens'),
              Type.Literal('unsubscribes'),
            ],
            { default: 'delivered' },
          ),
        ),
        sort_by_direction: Type.Optional(
          Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    tbValidator(
      'query',
      Type.Object({
        sort_by_direction: Type.Optional(
          Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
        ),
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        aggregated_by: Type.Optional(Type.String()),
        sort_by_metric: Type.Optional(Type.String({ default: 'delivered' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          disabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this subuser is disabled. True means disabled, False means enabled.',
            }),
          ),
        },
        { examples: [{ disabled: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    tbValidator(
      'json',
      Type.Array(Type.String({ format: 'ipv4' }), {
        description: 'The IP addresses you would like to assign to the subuser.',
        examples: [['127.0.0.1']],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    tbValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    tbValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    tbValidator('param', Type.Object({ subuser_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        date: Type.String(),
        sort_by_metric: Type.Optional(Type.String({ default: 'delivered' })),
        sort_by_direction: Type.Optional(
          Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
