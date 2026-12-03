import { t, type UnwrapSchema } from 'elysia'
import {
  AcmCertificateArnSchema,
  AllowAuthorizerOverrideSchema,
  AuthorizerNameSchema,
  TagSchema,
} from '../../components/schemas'

export const DomainconfigurationsModel = {
  DescribeDomainConfigurationParams: t.Object({
    domainConfigurationName: t.String({ pattern: '[\\w.:-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeDomainConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainConfigurationParams: t.Object({
    domainConfigurationName: t.String({ pattern: '[\\w.:-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateDomainConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainConfigurationBody: t.Object({
    authorizerConfig: t.Optional(
      t.Object(
        {
          defaultAuthorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
          allowAuthorizerOverride: t.Optional(
            t.Intersect([AllowAuthorizerOverrideSchema, t.Unknown()]),
          ),
        },
        { description: 'An object that specifies the authorization service for a domain.' },
      ),
    ),
    domainConfigurationStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description: 'The status to which the domain configuration should be updated.',
        default: undefined,
      }),
    ),
    removeAuthorizerConfig: t.Optional(
      t.Boolean({ description: 'Removes the authorization configuration from a domain.' }),
    ),
  }),
  CreateDomainConfigurationParams: t.Object({
    domainConfigurationName: t.String({ pattern: '[\\w.-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateDomainConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainConfigurationBody: t.Object({
    domainName: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 253,
        description: 'The name of the domain.',
      }),
    ),
    serverCertificateArns: t.Optional(
      t.Array(AcmCertificateArnSchema, {
        minItems: 0,
        maxItems: 1,
        description:
          'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
      }),
    ),
    validationCertificateArn: t.Optional(
      t.String({
        pattern:
          'arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+',
        minLength: 1,
        maxLength: 2048,
        description:
          'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
      }),
    ),
    authorizerConfig: t.Optional(
      t.Object(
        {
          defaultAuthorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
          allowAuthorizerOverride: t.Optional(
            t.Intersect([AllowAuthorizerOverrideSchema, t.Unknown()]),
          ),
        },
        { description: 'An object that specifies the authorization service for a domain.' },
      ),
    ),
    serviceType: t.Optional(
      t.UnionEnum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'], {
        description:
          '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
  }),
  DeleteDomainConfigurationParams: t.Object({
    domainConfigurationName: t.String({ pattern: '[\\w.-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteDomainConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainConfigurationsQuery: t.Object({
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    serviceType: t.Optional(
      t.UnionEnum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'], { default: undefined }),
    ),
  }),
  ListDomainConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DomainconfigurationsModel = {
  [k in keyof typeof DomainconfigurationsModel]: UnwrapSchema<(typeof DomainconfigurationsModel)[k]>
}
