import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConnectionSchema,
  AllocateHostedConnectionRequestSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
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

export const xAmzTargetOvertureServiceAllocateHostedConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateHostedConnection',
  describeRoute({
    operationId: 'AllocateHostedConnection',
    description:
      '<p>Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects.</p> <p>Allocates a VLAN number and a specified amount of capacity (bandwidth) for use by a hosted connection on the specified interconnect or LAG of interconnects. Amazon Web Services polices the hosted connection for the specified capacity and the Direct Connect Partner must also police the hosted connection for the specified capacity.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) } },
      },
      '480': {
        description: 'DuplicateTagKeysException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '482': {
        description: 'DirectConnectServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectConnectServerExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DirectConnectClientException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectConnectClientExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('OvertureService.AllocateHostedConnection'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AllocateHostedConnectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
