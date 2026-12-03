import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetResourceShareAssociationsResponseSchema,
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

export const getresourceshareassociationsHandler = new Hono().post(
  '/getresourceshareassociations',
  describeRoute({
    operationId: 'GetResourceShareAssociations',
    description:
      'Retrieves the lists of resources and principals that associated for resource shares that you own.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetResourceShareAssociationsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnknownResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnknownResourceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'MalformedArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MalformedArnExceptionSchema)) },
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
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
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
        associationType: Type.Union([Type.Literal('PRINCIPAL'), Type.Literal('RESOURCE')], {
          description:
            '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
        }),
        resourceShareArns: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
          }),
        ),
        resourceArn: Type.Optional(
          Type.String({
            description:
              '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
          }),
        ),
        principal: Type.Optional(
          Type.String({
            description:
              '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
          }),
        ),
        associationStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('ASSOCIATING'),
              Type.Literal('ASSOCIATED'),
              Type.Literal('FAILED'),
              Type.Literal('DISASSOCIATING'),
              Type.Literal('DISASSOCIATED'),
            ],
            {
              description:
                'Specifies that you want to retrieve only associations that have this status.',
            },
          ),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 500,
            description:
              'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
