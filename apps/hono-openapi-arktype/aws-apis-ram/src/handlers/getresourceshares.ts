import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MalformedArnExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetResourceSharesResponseSchema,
  TagFilterSchema,
} from '../components'

export const getresourcesharesHandler = new Hono().post(
  '/getresourceshares',
  describeRoute({
    operationId: 'GetResourceShares',
    description:
      'Retrieves details about the resource shares that you own or that are shared with you.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourceSharesResponseSchema) } },
      },
      '480': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '481': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        ),
      'resourceShareStatus?': type(
        "'PENDING' | 'ACTIVE' | 'FAILED' | 'DELETING' | 'DELETED'",
      ).describe(
        'Specifies that you want to retrieve details of only those resource shares that have this status.',
      ),
      resourceOwner: type("'SELF' | 'OTHER-ACCOUNTS'").describe(
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      ),
      'name?': type('string').describe(
        'Specifies the name of an individual resource share that you want to retrieve details about.',
      ),
      'tagFilters?': type(TagFilterSchema)
        .array()
        .describe(
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'permissionArn?': type('string').describe(
        'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      ),
      'permissionVersion?': type('number.integer').describe(
        'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
