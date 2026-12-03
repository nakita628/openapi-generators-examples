import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  AssociateMacSecKeyResponseSchema,
  AssociateMacSecKeyRequestSchema,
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

export const xAmzTargetOvertureServiceAssociateMacSecKeyHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateMacSecKey',
  describeRoute({
    operationId: 'AssociateMacSecKey',
    description:
      '<p>Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with an Direct Connect dedicated connection.</p> <p>You must supply either the <code>secretARN,</code> or the CKN/CAK (<code>ckn</code> and <code>cak</code>) pair in the request.</p> <p>For information about MAC Security (MACsec) key considerations, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-key-consideration">MACsec pre-shared CKN/CAK key considerations </a> in the <i>Direct Connect User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssociateMacSecKeyResponseSchema)),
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
        'x-amz-target': Type.Literal('OvertureService.AssociateMacSecKey'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AssociateMacSecKeyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
