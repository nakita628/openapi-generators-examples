import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DedicatedIPSchema,
  DedicatedIPPOSTSchema,
  DedicatedIPPATCHSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _402PaymentRequiredResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    describeRoute({
      summary: 'List dedicated IPs',
      description: 'List dedicated IP sets for a workspace.\n',
      operationId: 'list-dedicated-ips',
      tags: ['Dedicated IPs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DedicatedIPSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ ownerId: Type.String(), environmentId: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dedicated-ips',
    describeRoute({
      summary: 'Create dedicated IP set',
      description:
        'Create a dedicated IP set. Provisioning an IP set is asynchronous. The response returns immediately with `status: CREATING` and `ips: []`. When provisioning completes, status changes to `RUNNING` and `ips` contains your assigned addresses.\n\nIf `environmentIds` is omitted or empty, this IP set applies to all services in the workspace in the selected region. Otherwise, it applies only to services in the listed environments in that region.\n',
      operationId: 'create-dedicated-ip',
      tags: ['Dedicated IPs'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DedicatedIPSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '403': _403ForbiddenResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DedicatedIPPOSTSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dedicated-ips/:dedicatedIpId',
    describeRoute({
      summary: 'Retrieve dedicated IP set',
      description: 'Retrieve the dedicated IP set with the provided ID.',
      operationId: 'retrieve-dedicated-ip',
      tags: ['Dedicated IPs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DedicatedIPSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dedicatedIpId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    describeRoute({
      summary: 'Delete dedicated IP set',
      description: 'Delete the dedicated IP set with the provided ID.\n',
      operationId: 'delete-dedicated-ip',
      tags: ['Dedicated IPs'],
      responses: {
        '204': { description: 'Dedicated IP deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dedicatedIpId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    describeRoute({
      summary: 'Update dedicated IP set',
      description:
        'Update the dedicated IP set with the provided ID. All fields are optional. Omitted fields are left unchanged. To switch from environment-scoped to workspace-scoped, provide `environmentIds: []`.\n',
      operationId: 'update-dedicated-ip',
      tags: ['Dedicated IPs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DedicatedIPSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dedicatedIpId: Type.String() }))),
    validator('json', toStandardSchemaV1(DedicatedIPPATCHSchema)),
    (c) => { throw new Error('Not implemented') },
  )
