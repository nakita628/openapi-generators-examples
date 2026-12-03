import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  DomainLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  RegisterDomainResponseSchema,
  RegisterDomainRequestSchema,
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

export const xAmzTargetRoute53DomainsV20140515RegisterDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
  describeRoute({
    operationId: 'RegisterDomain',
    description:
      '<p>This operation registers a domain. Domains are registered either by Amazon Registrar (for .com, .net, and .org domains) or by our registrar associate, Gandi (for all other domains). For some top-level domains (TLDs), this operation requires extra parameters.</p> <p>When you register a domain, Amazon Route 53 does the following:</p> <ul> <li> <p>Creates a Route 53 hosted zone that has the same name as the domain. Route 53 assigns four name servers to your hosted zone and automatically updates your domain registration with the names of these name servers.</p> </li> <li> <p>Enables auto renew, so your domain registration will renew automatically each year. We\'ll notify you in advance of the renewal date so you can choose whether to renew the registration.</p> </li> <li> <p>Optionally enables privacy protection, so WHOIS queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you don\'t enable privacy protection, WHOIS queries return the information that you entered for the administrative, registrant, and technical contacts.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> </li> <li> <p>If registration is successful, returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant is notified by email.</p> </li> <li> <p>Charges your Amazon Web Services account an amount based on the top-level domain. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RegisterDomainResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnsupportedTLDSchema)) },
        },
      },
      '482': {
        description: 'DuplicateRequest',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateRequestSchema)) },
        },
      },
      '483': {
        description: 'TLDRulesViolation',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TLDRulesViolationSchema)) },
        },
      },
      '484': {
        description: 'DomainLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DomainLimitExceededSchema)) },
        },
      },
      '485': {
        description: 'OperationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationLimitExceededSchema)),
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
        'x-amz-target': Type.Literal('Route53Domains_v20140515.RegisterDomain'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RegisterDomainRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
