import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcmCertificateArnSchema,
  AllowAuthorizerOverrideSchema,
  AuthorizerNameSchema,
  CreateDomainConfigurationResponseSchema,
  DeleteDomainConfigurationResponseSchema,
  DescribeDomainConfigurationResponseSchema,
  ListDomainConfigurationsResponseSchema,
  TagSchema,
  UpdateDomainConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainConfigurationsRouter = t.router({
  getDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      type({
        domainConfigurationName: type('string')
          .and(/[\w.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeDomainConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      type({
        domainConfigurationName: type('string')
          .and(/[\w.:-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'authorizerConfig?': type({
          'defaultAuthorizerName?': type(AuthorizerNameSchema).and(
            type('unknown').describe(
              'The name of the authorization service for a domain configuration.',
            ),
          ),
          'allowAuthorizerOverride?': type(AllowAuthorizerOverrideSchema).and(
            type('unknown').describe(
              "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
            ),
          ),
        }).describe('An object that specifies the authorization service for a domain.'),
        'domainConfigurationStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'The status to which the domain configuration should be updated.',
        ),
        'removeAuthorizerConfig?': type('boolean').describe(
          'Removes the authorization configuration from a domain.',
        ),
      }),
    )
    .output(UpdateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      type({
        domainConfigurationName: type('string')
          .and(/[\w.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'domainName?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
          .describe('The name of the domain.'),
        'serverCertificateArns?': type(type(AcmCertificateArnSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
          ),
        'validationCertificateArn?': type('string')
          .and(
            /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
          ),
        'authorizerConfig?': type({
          'defaultAuthorizerName?': type(AuthorizerNameSchema).and(
            type('unknown').describe(
              'The name of the authorization service for a domain configuration.',
            ),
          ),
          'allowAuthorizerOverride?': type(AllowAuthorizerOverrideSchema).and(
            type('unknown').describe(
              "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
            ),
          ),
        }).describe('An object that specifies the authorization service for a domain.'),
        'serviceType?': type("'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'").describe(
          '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
      }),
    )
    .output(CreateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      type({
        domainConfigurationName: type('string')
          .and(/[\w.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainConfigurations: t.procedure
    .input(
      type({
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'serviceType?': "'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'",
      }),
    )
    .output(ListDomainConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
