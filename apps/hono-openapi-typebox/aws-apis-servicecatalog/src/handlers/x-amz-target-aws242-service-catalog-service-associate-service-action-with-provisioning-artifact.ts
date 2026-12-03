import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  DuplicateResourceExceptionSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
  AssociateServiceActionWithProvisioningArtifactInputSchema,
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

export const xAmzTargetAws242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    describeRoute({
      operationId: 'AssociateServiceActionWithProvisioningArtifact',
      description: 'Associates a self-service action with a provisioning artifact.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AssociateServiceActionWithProvisioningArtifactOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DuplicateResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateResourceExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParametersException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParametersExceptionSchema)),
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
            'AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(AssociateServiceActionWithProvisioningArtifactInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
