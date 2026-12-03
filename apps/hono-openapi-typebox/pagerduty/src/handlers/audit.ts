import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditRecordResponseSchemaSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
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

export const auditHandler = new Hono().get(
  '/audit/records',
  describeRoute({
    summary: 'List audit records',
    tags: ['Audit'],
    operationId: 'listAuditRecords',
    description:
      'List audit trail records matching provided query params or default criteria.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nOnly admins, account owners, or global API tokens on PagerDuty account [pricing plans](https://www.pagerduty.com/pricing) with the "Audit Trail" feature can access this endpoint.\n\nFor other role based access to audit records by resource ID, see the resource\'s API documentation.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    responses: {
      '200': {
        description: 'Records matching the query criteria.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
            examples: { response: { $ref: '#/components/examples/AuditRecordResponse' } },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '429': TooManyRequestsResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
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
        cursor: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        'root_resource_types[]': Type.Optional(
          Type.Union(
            [
              Type.Literal('users'),
              Type.Literal('teams'),
              Type.Literal('schedules'),
              Type.Literal('escalation_policies'),
              Type.Literal('services'),
              Type.Literal('ip_allow_lists'),
            ],
            { examples: ['users'] },
          ),
        ),
        actor_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('user_reference'),
              Type.Literal('api_key_reference'),
              Type.Literal('app_reference'),
            ],
            { examples: ['user_reference'] },
          ),
        ),
        actor_id: Type.Optional(Type.String({ examples: ['P123456'] })),
        method_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('browser'),
              Type.Literal('oauth'),
              Type.Literal('api_token'),
              Type.Literal('identity_provider'),
              Type.Literal('other'),
            ],
            {
              description:
                'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
            },
          ),
        ),
        method_truncated_token: Type.Optional(Type.String({ examples: ['3xyz'] })),
        'actions[]': Type.Optional(
          Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')], {
            description: 'The action executed on the aggregate\n',
          }),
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
