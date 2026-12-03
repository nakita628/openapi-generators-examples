import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  OncallSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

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

export const oncallsHandler = new Hono().get(
  '/oncalls',
  describeRoute({
    tags: ['On-Calls'],
    operationId: 'listOnCalls',
    description:
      'List the on-call entries during a given time range.\n\nAn on-call represents a contiguous unit of time for which a User will be on call for a given Escalation Policy and Escalation Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#on-calls)\n\nScoped OAuth requires: `oncalls.read`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
    summary: 'List all of the on-calls',
    responses: {
      '200': {
        description: 'A paginated array of on-call objects.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  PaginationSchema,
                  Type.Object({ oncalls: Type.Array(OncallSchema) }),
                ]),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  oncalls: [
                    {
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                      schedule: {
                        id: 'PI7DH85',
                        type: 'schedule_reference',
                        summary: 'Daily Engineering Rotation',
                        self: 'https://api.pagerduty.com/schedules/PI7DH85',
                        html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      },
                      escalation_policy: {
                        id: 'PT20YPA',
                        type: 'escalation_policy_reference',
                        summary: 'Engineering Escalation Policy',
                        self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      },
                      escalation_level: 2,
                      start: '2015-03-06T15:28:51-05:00',
                      end: '2015-03-07T15:28:51-05:00',
                    },
                  ],
                  limit: 25,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        time_zone: Type.Optional(Type.String()),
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
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('escalation_policies'),
            Type.Literal('users'),
            Type.Literal('schedules'),
          ]),
        ),
        'user_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'escalation_policy_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'schedule_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        earliest: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
