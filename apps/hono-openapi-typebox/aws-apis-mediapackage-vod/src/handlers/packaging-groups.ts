import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigureLogsResponseSchema,
  StringSchema,
  UnprocessableEntityExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  CreatePackagingGroupResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribePackagingGroupResponseSchema,
  ListPackagingGroupsResponseSchema,
  UpdatePackagingGroupResponseSchema,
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

export const packagingGroupsHandler = new Hono()
  .put(
    '/packaging_groups/:id/configure_logs',
    describeRoute({
      operationId: 'ConfigureLogs',
      description: "Changes the packaging group's properities to configure log subscription",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfigureLogsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          egressAccessLogs: Type.Optional(
            Type.Object(
              {
                LogGroupName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'Customize the log group name.' }),
                  ]),
                ),
              },
              { description: 'Configure egress access logging.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packaging_groups',
    describeRoute({
      operationId: 'ListPackagingGroups',
      description: 'Returns a collection of MediaPackage VOD PackagingGroup resources.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPackagingGroupsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packaging_groups',
    describeRoute({
      operationId: 'CreatePackagingGroup',
      description: 'Creates a new MediaPackage VOD PackagingGroup resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePackagingGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
          authorization: Type.Optional(
            Type.Object(
              {
                CdnIdentifierSecret: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                    }),
                  ]),
                ),
                SecretsRoleArn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                    }),
                  ]),
                ),
              },
              { description: 'CDN Authorization credentials' },
            ),
          ),
          egressAccessLogs: Type.Optional(
            Type.Object(
              {
                LogGroupName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'Customize the log group name.' }),
                  ]),
                ),
              },
              { description: 'Configure egress access logging.' },
            ),
          ),
          id: Type.String({ description: 'The ID of the PackagingGroup.' }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'A collection of tags associated with a resource',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packaging_groups/:id',
    describeRoute({
      operationId: 'DescribePackagingGroup',
      description: 'Returns a description of a MediaPackage VOD PackagingGroup resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribePackagingGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    '/packaging_groups/:id',
    describeRoute({
      operationId: 'UpdatePackagingGroup',
      description:
        "Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdatePackagingGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          authorization: Type.Optional(
            Type.Object(
              {
                CdnIdentifierSecret: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                    }),
                  ]),
                ),
                SecretsRoleArn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                    }),
                  ]),
                ),
              },
              { description: 'CDN Authorization credentials' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packaging_groups/:id',
    describeRoute({
      operationId: 'DeletePackagingGroup',
      description: 'Deletes a MediaPackage VOD PackagingGroup resource.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletePackagingGroupResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
