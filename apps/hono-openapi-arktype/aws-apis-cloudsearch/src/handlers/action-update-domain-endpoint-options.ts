import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidTypeExceptionSchema,
  DisabledOperationExceptionSchema,
  UpdateDomainEndpointOptionsResponseSchema,
  TLSSecurityPolicySchema,
} from '../components'

export const actionUpdateDomainEndpointOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateDomainEndpointOptions',
    describeRoute({
      operationId: 'GET_UpdateDomainEndpointOptions',
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateDomainEndpointOptionsResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'DisabledOperationException',
          content: { 'text/xml': { schema: resolver(DisabledOperationExceptionSchema) } },
        },
        '486': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        DomainEndpointOptions: type({
          'EnforceHTTPS?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Whether the domain is HTTPS only enabled.')),
          'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
            type('unknown').describe('The minimum required TLS version'),
          ),
        }).describe("The domain's endpoint options."),
        Action: "'UpdateDomainEndpointOptions'",
        Version: "'2013-01-01'",
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateDomainEndpointOptions',
    describeRoute({
      operationId: 'POST_UpdateDomainEndpointOptions',
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateDomainEndpointOptionsResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'DisabledOperationException',
          content: { 'text/xml': { schema: resolver(DisabledOperationExceptionSchema) } },
        },
        '486': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'UpdateDomainEndpointOptions'", Version: "'2013-01-01'" })),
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
    (c) => { throw new Error('Not implemented') },
  )
