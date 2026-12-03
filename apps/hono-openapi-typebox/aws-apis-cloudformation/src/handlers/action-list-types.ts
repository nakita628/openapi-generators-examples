import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CFNRegistryExceptionSchema,
  ListTypesOutputSchema,
  CategorySchema,
  PublisherIdSchema,
  TypeNamePrefixSchema,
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

export const actionListTypesHandler = new Hono()
  .get(
    '/#Action=ListTypes',
    describeRoute({
      operationId: 'GET_ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ListTypesOutputSchema)) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CFNRegistryExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Visibility: Type.Optional(Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')])),
          ProvisioningType: Type.Optional(
            Type.Union([
              Type.Literal('NON_PROVISIONABLE'),
              Type.Literal('IMMUTABLE'),
              Type.Literal('FULLY_MUTABLE'),
            ]),
          ),
          DeprecatedStatus: Type.Optional(
            Type.Union([Type.Literal('LIVE'), Type.Literal('DEPRECATED')]),
          ),
          Type: Type.Optional(
            Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
          ),
          Filters: Type.Optional(
            Type.Object(
              {
                Category: Type.Optional(
                  Type.Intersect([
                    CategorySchema,
                    Type.Any({
                      description:
                        '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                    }),
                  ]),
                ),
                PublisherId: Type.Optional(
                  Type.Intersect([
                    PublisherIdSchema,
                    Type.Any({
                      description:
                        "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                    }),
                  ]),
                ),
                TypeNamePrefix: Type.Optional(
                  Type.Intersect([
                    TypeNamePrefixSchema,
                    Type.Any({ description: 'A prefix to use as a filter for results.' }),
                  ]),
                ),
              },
              { description: 'Filter criteria to use in determining which extensions to return.' },
            ),
          ),
          MaxResults: Type.Optional(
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
          Action: Type.Literal('ListTypes'),
          Version: Type.Literal('2010-05-15'),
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
    '/#Action=ListTypes',
    describeRoute({
      operationId: 'POST_ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ListTypesOutputSchema)) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CFNRegistryExceptionSchema)) },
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
          Action: Type.Literal('ListTypes'),
          Version: Type.Literal('2010-05-15'),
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
