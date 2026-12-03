import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RuleTriggerRequestSchema,
  RuleTriggerResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  describeRoute({
    summary: 'Trigger a rule',
    description:
      'Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.',
    tags: ['Rules'],
    operationId: 'triggerRule',
    responses: {
      '200': {
        description: 'Successfully triggered a rule.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ data: Type.Optional(RuleTriggerResponseSchema) })),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ rule_trigger_gid: Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(Type.Object({ data: Type.Optional(RuleTriggerRequestSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
