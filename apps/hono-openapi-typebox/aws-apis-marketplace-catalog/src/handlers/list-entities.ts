import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  FilterSchema,
  SortBySchema,
  SortOrderSchema,
  ListEntitiesResponseSchema,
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

export const listEntitiesHandler = new Hono().post(
  '/ListEntities',
  describeRoute({
    operationId: 'ListEntities',
    description: 'Provides the list of entities of a given type.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListEntitiesResponseSchema)) },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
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
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        Catalog: Type.String({
          pattern: '^[a-zA-Z]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        }),
        EntityType: Type.String({
          pattern: '^[a-zA-Z]+$',
          minLength: 1,
          maxLength: 255,
          description: 'The type of entities to retrieve.',
        }),
        FilterList: Type.Optional(
          Type.Array(FilterSchema, {
            minItems: 1,
            maxItems: 8,
            description:
              'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
          }),
        ),
        Sort: Type.Optional(
          Type.Object(
            {
              SortBy: Type.Optional(
                Type.Intersect([
                  SortBySchema,
                  Type.Any({
                    description:
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  }),
                ]),
              ),
              SortOrder: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
            },
          ),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[\\w+=.:@\\-\\/]$',
            minLength: 1,
            maxLength: 2048,
            description:
              'The value of the next token, if it exists. Null if there are no more results.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description:
              "Specifies the upper limit of the elements on a single page. If a value isn't provided, the default value is 20.",
          }),
        ),
        OwnershipType: Type.Optional(
          Type.Union([Type.Literal('SELF'), Type.Literal('SHARED')], { description: '' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
