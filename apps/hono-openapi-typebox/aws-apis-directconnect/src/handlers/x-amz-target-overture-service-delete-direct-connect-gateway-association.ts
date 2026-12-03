import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
  DeleteDirectConnectGatewayAssociationRequestSchema,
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

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    describeRoute({
      operationId: 'DeleteDirectConnectGatewayAssociation',
      description:
        '<p>Deletes the association between the specified Direct Connect gateway and virtual private gateway.</p> <p>We recommend that you specify the <code>associationID</code> to delete the association. Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can specify the <code>virtualGatewayId</code> and <code>directConnectGatewayId</code> to delete an association.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteDirectConnectGatewayAssociationResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DirectConnectServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectConnectServerExceptionSchema)),
            },
          },
        },
        '481': {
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
          'x-amz-target': Type.Literal('OvertureService.DeleteDirectConnectGatewayAssociation'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteDirectConnectGatewayAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
