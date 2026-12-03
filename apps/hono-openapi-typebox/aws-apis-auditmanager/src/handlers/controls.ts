import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateControlResponseSchema,
  CreateControlMappingSourceSchema,
  DeleteControlResponseSchema,
  GetControlResponseSchema,
  UpdateControlResponseSchema,
  ControlMappingSourceSchema,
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

export const controlsHandler = new Hono()
  .post(
    '/controls',
    describeRoute({
      operationId: 'CreateControl',
      description: ' Creates a new custom control in Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateControlResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[^\\\\]*$',
            minLength: 1,
            maxLength: 300,
            description: ' The name of the control. ',
          }),
          description: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: ' The description of the control. ',
            }),
          ),
          testingInformation: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: ' The steps to follow to determine if the control is satisfied. ',
            }),
          ),
          actionPlanTitle: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 300,
              description: ' The title of the action plan for remediating the control. ',
            }),
          ),
          actionPlanInstructions: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: " The recommended actions to carry out if the control isn't fulfilled. ",
            }),
          ),
          controlMappingSources: Type.Array(CreateControlMappingSourceSchema, {
            minItems: 1,
            description: ' The data mapping sources for the control. ',
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 0,
              maxProperties: 50,
              description: ' The tags that are associated with the control. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/controls/:controlId',
    describeRoute({
      operationId: 'GetControl',
      description: ' Returns a control from Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetControlResponseSchema)) },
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          controlId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
          }),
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
  .put(
    '/controls/:controlId',
    describeRoute({
      operationId: 'UpdateControl',
      description: ' Updates a custom control in Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateControlResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          controlId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
          }),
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
          name: Type.String({
            pattern: '^[^\\\\]*$',
            minLength: 1,
            maxLength: 300,
            description: ' The name of the updated control. ',
          }),
          description: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: ' The optional description of the control. ',
            }),
          ),
          testingInformation: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: ' The steps that you should follow to determine if the control is met. ',
            }),
          ),
          actionPlanTitle: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 300,
              description: ' The title of the action plan for remediating the control. ',
            }),
          ),
          actionPlanInstructions: Type.Optional(
            Type.String({
              pattern: '^[\\w\\W\\s\\S]*$',
              maxLength: 1000,
              description: " The recommended actions to carry out if the control isn't fulfilled. ",
            }),
          ),
          controlMappingSources: Type.Array(ControlMappingSourceSchema, {
            minItems: 1,
            description: ' The data mapping sources for the control. ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/controls/:controlId',
    describeRoute({
      operationId: 'DeleteControl',
      description: ' Deletes a custom control in Audit Manager. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteControlResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          controlId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
          }),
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
