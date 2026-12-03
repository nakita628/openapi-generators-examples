import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutopilotConfigurationSchema,
  SchedulerConfigurationSchema,
  BadRequestResponseResponse,
  DeleteOperatorRaftPeerResponseResponse,
  ForbiddenResponseResponse,
  GetOperatorAutopilotConfigurationResponseResponse,
  GetOperatorAutopilotHealthResponseResponse,
  GetOperatorRaftConfigurationResponseResponse,
  GetOperatorSchedulerConfigurationResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostOperatorSchedulerConfigurationResponseResponse,
  PutOperatorAutopilotConfigurationResponseResponse,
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

export const operatorHandler = new Hono()
  .get(
    '/operator/autopilot/configuration',
    describeRoute({
      operationId: 'GetOperatorAutopilotConfiguration',
      responses: {
        '200': GetOperatorAutopilotConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          wait: Type.Optional(Type.String()),
          stale: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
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
          next_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          index: Type.Optional(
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
          'x-nomad-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/operator/autopilot/configuration',
    describeRoute({
      operationId: 'PutOperatorAutopilotConfiguration',
      responses: {
        '200': PutOperatorAutopilotConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AutopilotConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/autopilot/health',
    describeRoute({
      operationId: 'GetOperatorAutopilotHealth',
      responses: {
        '200': GetOperatorAutopilotHealthResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          wait: Type.Optional(Type.String()),
          stale: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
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
          next_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          index: Type.Optional(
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
          'x-nomad-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/raft/configuration',
    describeRoute({
      operationId: 'GetOperatorRaftConfiguration',
      responses: {
        '200': GetOperatorRaftConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          wait: Type.Optional(Type.String()),
          stale: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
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
          next_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          index: Type.Optional(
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
          'x-nomad-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/operator/raft/peer',
    describeRoute({
      operationId: 'DeleteOperatorRaftPeer',
      responses: {
        '200': DeleteOperatorRaftPeerResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/scheduler/configuration',
    describeRoute({
      operationId: 'GetOperatorSchedulerConfiguration',
      responses: {
        '200': GetOperatorSchedulerConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          wait: Type.Optional(Type.String()),
          stale: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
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
          next_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          index: Type.Optional(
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
          'x-nomad-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operator/scheduler/configuration',
    describeRoute({
      operationId: 'PostOperatorSchedulerConfiguration',
      responses: {
        '200': PostOperatorSchedulerConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SchedulerConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
