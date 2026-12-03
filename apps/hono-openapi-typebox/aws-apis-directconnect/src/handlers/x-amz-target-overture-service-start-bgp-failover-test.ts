import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  StartBgpFailoverTestResponseSchema,
  StartBgpFailoverTestRequestSchema,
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

export const xAmzTargetOvertureServiceStartBgpFailoverTestHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.StartBgpFailoverTest',
  describeRoute({
    operationId: 'StartBgpFailoverTest',
    description:
      '<p>Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages.</p> <p>You can run the test on public, private, transit, and hosted virtual interfaces.</p> <p>You can use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_ListVirtualInterfaceTestHistory.html">ListVirtualInterfaceTestHistory</a> to view the virtual interface test history.</p> <p>If you need to stop the test before the test interval completes, use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_StopBgpFailoverTest.html">StopBgpFailoverTest</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartBgpFailoverTestResponseSchema)),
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
        'x-amz-target': Type.Literal('OvertureService.StartBgpFailoverTest'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(StartBgpFailoverTestRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
