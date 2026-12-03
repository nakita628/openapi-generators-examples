import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeploymentAllocHealthRequestSchema,
  DeploymentPauseRequestSchema,
  DeploymentPromoteRequestSchema,
  DeploymentUnblockRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetDeploymentAllocationsResponseResponse,
  GetDeploymentResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostDeploymentAllocationHealthResponseResponse,
  PostDeploymentFailResponseResponse,
  PostDeploymentPauseResponseResponse,
  PostDeploymentPromoteResponseResponse,
  PostDeploymentUnblockResponseResponse,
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

export const deploymentHandler = new Hono()
  .get(
    '/deployment/:deploymentID',
    describeRoute({
      operationId: 'GetDeployment',
      responses: {
        '200': GetDeploymentResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    '/deployment/allocation-health/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentAllocationHealth',
      responses: {
        '200': PostDeploymentAllocationHealthResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    validator('json', toStandardSchemaV1(DeploymentAllocHealthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployment/allocations/:deploymentID',
    describeRoute({
      operationId: 'GetDeploymentAllocations',
      responses: {
        '200': GetDeploymentAllocationsResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    '/deployment/fail/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentFail',
      responses: {
        '200': PostDeploymentFailResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
  .post(
    '/deployment/pause/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentPause',
      responses: {
        '200': PostDeploymentPauseResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    validator('json', toStandardSchemaV1(DeploymentPauseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/promote/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentPromote',
      responses: {
        '200': PostDeploymentPromoteResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    validator('json', toStandardSchemaV1(DeploymentPromoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/unblock/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentUnblock',
      responses: {
        '200': PostDeploymentUnblockResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentID: Type.String() }))),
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
    validator('json', toStandardSchemaV1(DeploymentUnblockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
