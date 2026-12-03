import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FeaturesPaginatedSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeatureUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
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

export const featuresHandler = new Hono()
  .get(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'List all features',
      description:
        'This endpoint retrieves all existing features that represent entitlement components of your application.',
      operationId: 'findAllFeatures',
      responses: {
        '200': {
          description: 'List of features',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FeaturesPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search_term: Type.Optional(Type.String({ examples: ['seats'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'This endpoint creates a new feature representing an entitlement component of your application.',
      operationId: 'createFeature',
      responses: {
        '200': {
          description: 'Feature created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FeatureCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Retrieve a feature',
      description:
        'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
      operationId: 'findFeature',
      responses: {
        '200': {
          description: 'Feature',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
      operationId: 'updateFeature',
      responses: {
        '200': {
          description: 'Feature updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    ),
    validator('json', toStandardSchemaV1(FeatureUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
      operationId: 'destroyFeature',
      responses: {
        '200': {
          description: 'Feature deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a privilege',
      description:
        'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
      operationId: 'deleteFeaturePrivilege',
      responses: {
        '200': {
          description: 'The feature without the deleted privilege.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({ examples: ['seats'] }),
          privilege_code: Type.String({ examples: ['max_admins'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
