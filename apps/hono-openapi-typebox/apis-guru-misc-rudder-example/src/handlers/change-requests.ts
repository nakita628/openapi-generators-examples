import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ChangeRequestSchema } from '../components'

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

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Get a change request details',
      operationId: 'changeRequestDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('changeRequestDetails', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ rules: Type.Array(ChangeRequestSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Get a change request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          changeRequestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Update a change request',
      operationId: 'updateChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateChangeRequest', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ rules: Type.Array(ChangeRequestSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Update a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          changeRequestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Change request description' })),
          name: Type.Optional(Type.String({ description: 'Change request name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Refuse a change request',
      operationId: 'declineChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('declineChangeRequest', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ rules: Type.Array(ChangeRequestSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Decline a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          changeRequestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    describeRoute({
      description: 'Accept a change request',
      operationId: 'acceptChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('acceptChangeRequest', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ rules: Type.Array(ChangeRequestSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Accept a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          changeRequestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('pending deployment'), Type.Literal('deployed')], {
              description: 'New status of the change request',
              examples: ['deployed'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
