import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        type: v.string(),
        'rule_name[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'rule_group[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'file[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'match[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude_alerts: v.string(),
        group_limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_next_token: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
