import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidNextTokenExceptionSchema,
  ListOnPremisesInstancesOutputSchema,
  ListOnPremisesInstancesInputSchema,
  InvalidRegistrationStatusExceptionSchema,
  InvalidTagFilterExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
  describeRoute({
    operationId: 'ListOnPremisesInstances',
    description:
      '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListOnPremisesInstancesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRegistrationStatusException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRegistrationStatusExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidTagFilterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTagFilterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.ListOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
