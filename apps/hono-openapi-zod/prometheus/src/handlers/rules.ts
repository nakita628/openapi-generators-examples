import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      type: z.string().exactOptional(),
      'rule_name[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'rule_group[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'file[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_alerts: z.string().exactOptional(),
      group_limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      group_next_token: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
