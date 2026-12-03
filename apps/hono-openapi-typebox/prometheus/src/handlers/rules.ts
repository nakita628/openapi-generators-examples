import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, RulesOutputBodySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(RulesOutputBodySchema)),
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
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
    toStandardSchemaV1(
      Type.Object({
        type: Type.Optional(Type.String()),
        'rule_name[]': Type.Optional(Type.Array(Type.String())),
        'rule_group[]': Type.Optional(Type.Array(Type.String())),
        'file[]': Type.Optional(Type.Array(Type.String())),
        'match[]': Type.Optional(Type.Array(Type.String())),
        exclude_alerts: Type.Optional(Type.String()),
        group_limit: Type.Optional(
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
        group_next_token: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
