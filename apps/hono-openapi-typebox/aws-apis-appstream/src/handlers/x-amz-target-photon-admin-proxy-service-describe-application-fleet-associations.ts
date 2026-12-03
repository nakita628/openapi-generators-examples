import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeApplicationFleetAssociationsResultSchema,
  DescribeApplicationFleetAssociationsRequestSchema,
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

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    describeRoute({
      operationId: 'DescribeApplicationFleetAssociations',
      description:
        'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeApplicationFleetAssociationsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'PhotonAdminProxyService.DescribeApplicationFleetAssociations',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DescribeApplicationFleetAssociationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
