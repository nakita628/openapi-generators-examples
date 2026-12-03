import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  TagValueSchema,
  IdempotencyExceptionSchema,
  DuplicateResourceExceptionSchema,
  CreateContactFlowModuleResponseSchema,
  InvalidContactFlowModuleExceptionSchema,
  DeleteContactFlowModuleResponseSchema,
  DescribeContactFlowModuleResponseSchema,
  UpdateContactFlowModuleContentResponseSchema,
  UpdateContactFlowModuleMetadataResponseSchema,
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

export const contactFlowModulesHandler = new Hono()
  .put(
    '/contact-flow-modules/:InstanceId',
    describeRoute({
      operationId: 'CreateContactFlowModule',
      description: 'Creates a flow module for the specified Amazon Connect instance. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateContactFlowModuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidContactFlowModuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidContactFlowModuleExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DuplicateResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateResourceExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '488': {
          description: 'IdempotencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdempotencyExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
      ),
    ),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 127,
            description: 'The name of the flow module.',
          }),
          Description: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 500,
              description: 'The description of the flow module. ',
            }),
          ),
          Content: Type.String({
            minLength: 1,
            maxLength: 256000,
            description: 'The content of the flow module.',
          }),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 50,
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
          ClientToken: Type.Optional(
            Type.String({
              maxLength: 500,
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    describeRoute({
      operationId: 'DescribeContactFlowModule',
      description: 'Describes the specified flow module.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeContactFlowModuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
          ContactFlowModuleId: Type.String({ minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId',
    describeRoute({
      operationId: 'DeleteContactFlowModule',
      description: 'Deletes the specified flow module.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteContactFlowModuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
          ContactFlowModuleId: Type.String({ minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/content',
    describeRoute({
      operationId: 'UpdateContactFlowModuleContent',
      description: 'Updates specified flow module for the specified Amazon Connect instance. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateContactFlowModuleContentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidContactFlowModuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidContactFlowModuleExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
          ContactFlowModuleId: Type.String({ minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Content: Type.String({
            minLength: 1,
            maxLength: 256000,
            description: 'The content of the flow module.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact-flow-modules/:InstanceId/:ContactFlowModuleId/metadata',
    describeRoute({
      operationId: 'UpdateContactFlowModuleMetadata',
      description: 'Updates metadata about specified flow module.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateContactFlowModuleMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DuplicateResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateResourceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
          ContactFlowModuleId: Type.String({ minLength: 1, maxLength: 256 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 1,
              maxLength: 127,
              description: 'The name of the flow module.',
            }),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '.*\\S.*',
              minLength: 0,
              maxLength: 500,
              description: 'The description of the flow module.',
            }),
          ),
          State: Type.Optional(
            Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
              description: 'The state of flow module.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
