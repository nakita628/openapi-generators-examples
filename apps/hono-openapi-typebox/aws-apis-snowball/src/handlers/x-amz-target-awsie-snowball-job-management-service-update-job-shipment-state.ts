import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  UpdateJobShipmentStateResultSchema,
  UpdateJobShipmentStateRequestSchema,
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

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobShipmentStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    describeRoute({
      operationId: 'UpdateJobShipmentState',
      description: 'Updates the state when a shipment state changes to a different state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateJobShipmentStateResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidResourceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidJobStateExceptionSchema)),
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
          'x-amz-target': Type.Literal('AWSIESnowballJobManagementService.UpdateJobShipmentState'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateJobShipmentStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
