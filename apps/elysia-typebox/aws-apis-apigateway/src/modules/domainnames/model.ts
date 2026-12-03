import { t, type UnwrapSchema } from 'elysia'
import {
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  PatchOperationSchema,
  StringSchema,
} from '../../components/schemas'

export const DomainnamesModel = {
  GetBasePathMappingsParams: t.Object({ domain_name: t.String() }),
  GetBasePathMappingsQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetBasePathMappingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBasePathMappingParams: t.Object({ domain_name: t.String() }),
  CreateBasePathMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBasePathMappingBody: t.Object({
    basePath: t.Optional(
      t.String({
        description:
          "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
      }),
    ),
    restApiId: t.String({ description: 'The string identifier of the associated RestApi.' }),
    stage: t.Optional(
      t.String({
        description:
          "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
      }),
    ),
  }),
  GetDomainNamesQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDomainNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainNameBody: t.Object({
    domainName: t.String({ description: 'The name of the DomainName resource.' }),
    certificateName: t.Optional(
      t.String({
        description:
          'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
      }),
    ),
    certificateBody: t.Optional(
      t.String({
        description:
          '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
      }),
    ),
    certificatePrivateKey: t.Optional(
      t.String({
        description:
          "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
      }),
    ),
    certificateChain: t.Optional(
      t.String({
        description:
          '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
      }),
    ),
    certificateArn: t.Optional(
      t.String({
        description:
          'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      }),
    ),
    regionalCertificateName: t.Optional(
      t.String({
        description:
          'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
      }),
    ),
    regionalCertificateArn: t.Optional(
      t.String({
        description:
          'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      }),
    ),
    endpointConfiguration: t.Optional(
      t.Object(
        {
          types: t.Optional(t.Intersect([ListOfEndpointTypeSchema, t.Unknown()])),
          vpcEndpointIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        },
        {
          description:
            'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
    securityPolicy: t.Optional(
      t.UnionEnum(['TLS_1_0', 'TLS_1_2'], {
        description:
          'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        default: undefined,
      }),
    ),
    mutualTlsAuthentication: t.Optional(
      t.Object(
        {
          truststoreUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          truststoreVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
        },
      ),
    ),
    ownershipVerificationCertificateArn: t.Optional(
      t.String({
        description:
          'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
      }),
    ),
  }),
  GetBasePathMappingParams: t.Object({ domain_name: t.String(), base_path: t.String() }),
  GetBasePathMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBasePathMappingParams: t.Object({ domain_name: t.String(), base_path: t.String() }),
  DeleteBasePathMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBasePathMappingParams: t.Object({ domain_name: t.String(), base_path: t.String() }),
  UpdateBasePathMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBasePathMappingBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetDomainNameParams: t.Object({ domain_name: t.String() }),
  GetDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDomainNameParams: t.Object({ domain_name: t.String() }),
  DeleteDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainNameParams: t.Object({ domain_name: t.String() }),
  UpdateDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainNameBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
} as const

export type DomainnamesModel = {
  [k in keyof typeof DomainnamesModel]: UnwrapSchema<(typeof DomainnamesModel)[k]>
}
