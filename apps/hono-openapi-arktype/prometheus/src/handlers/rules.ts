import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, RulesOutputBodySchema } from '../components'

export const rulesHandler = new Hono().get(
  '/rules',
  describeRoute({
    tags: ['rules'],
    summary: 'Get alerting and recording rules',
    operationId: 'rules',
    responses: {
      '200': {
        description: 'Rules retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(RulesOutputBodySchema),
            examples: {
              ruleGroups: {
                summary: 'Alerting and recording rules',
                value: {
                  data: {
                    groups: [
                      {
                        evaluationTime: 0.000561635,
                        file: '/etc/prometheus/rules/ansible_managed.yml',
                        interval: 15,
                        lastEvaluation: '2026-01-02T13:36:56.874Z',
                        limit: 0,
                        name: 'ansible managed alert rules',
                        rules: [
                          {
                            annotations: {
                              description:
                                'This is an alert meant to ensure that the entire alerting pipeline is functional. This alert is always firing, therefore it should always be firing in Alertmanager and always fire against a receiver. There are integrations with various notification mechanisms that send a notification when this alert is not firing. For example the "DeadMansSnitch" integration in PagerDuty.',
                              summary: 'Ensure entire alerting pipeline is functional',
                            },
                            duration: 600,
                            evaluationTime: 0.000356688,
                            health: 'ok',
                            keepFiringFor: 0,
                            labels: { severity: 'warning' },
                            lastEvaluation: '2026-01-02T13:36:56.874Z',
                            name: 'Watchdog',
                            query: 'vector(1)',
                            state: 'firing',
                            type: 'alerting',
                          },
                        ],
                      },
                    ],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving rules.',
        content: {
          'application/json': {
            schema: resolver(ErrorSchema),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'type?': 'string',
      'rule_name[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'rule_group[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'file[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'match[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude_alerts?': 'string',
      'group_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'group_next_token?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
