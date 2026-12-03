import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LabelCreateRequestSchema,
  LabelUpdateSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  AuthorizationErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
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

export const labelsHandler = new Hono()
  .get(
    '/labels',
    describeRoute({
      operationId: 'GetLabels',
      tags: ['Labels'],
      summary: 'List all labels',
      responses: {
        '200': {
          description: 'Success. The response body contains a list of labels.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    describeRoute({
      operationId: 'PostLabels',
      tags: ['Labels'],
      summary: 'Create a label',
      responses: {
        '201': {
          description: 'Success. The label was created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(LabelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:labelID',
    describeRoute({
      operationId: 'GetLabelsID',
      tags: ['Labels'],
      summary: 'Retrieve a label',
      responses: {
        '200': {
          description: 'Success. The response body contains the label.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ labelID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    describeRoute({
      operationId: 'DeleteLabelsID',
      tags: ['Labels'],
      summary: 'Delete a label',
      responses: {
        '204': { description: 'Success. The delete was accepted.' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ labelID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    describeRoute({
      operationId: 'PatchLabelsID',
      tags: ['Labels'],
      summary: 'Update a label',
      responses: {
        '200': {
          description: 'Success. The response body contains the updated label.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ labelID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
