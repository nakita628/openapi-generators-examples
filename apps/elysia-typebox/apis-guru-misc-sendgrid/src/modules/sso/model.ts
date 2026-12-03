import { t, type UnwrapSchema } from 'elysia'
import { SsoCertificateBodySchema, SsoIntegrationSchema } from '../../components/schemas'

export const SsoModel = {
  POSTSsoCertificatesBody: t.Object(
    {
      enabled: t.Optional(t.Boolean({ description: 'Indicates if the certificate is enabled.' })),
      integration_id: t.String({
        description:
          'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
      }),
      public_certificate: t.String({
        description:
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
      }),
    },
    {
      example: {
        enabled: false,
        integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        public_certificate: '<your x509 certificate>',
      },
      description: '',
    },
  ),
  GETSsoCertificatesCertIdParams: t.Object({ cert_id: t.String() }),
  DELETESsoCertificatesCertIdParams: t.Object({ cert_id: t.String() }),
  PATCHSsoCertificatesCertIdParams: t.Object({ cert_id: t.String() }),
  PATCHSsoCertificatesCertIdBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'Indicates whether or not the certificate is enabled.' }),
      ),
      integration_id: t.Optional(
        t.String({
          description: 'An ID that matches a certificate to a specific IdP integration.',
        }),
      ),
      public_certificate: t.Optional(
        t.String({
          description:
            'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        }),
      ),
    },
    {
      example: {
        enabled: false,
        intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
        public_certificate: '<your x509 certificate>',
      },
    },
  ),
  GETSsoIntegrationsQuery: t.Object({ si: t.Optional(t.Boolean()) }),
  GETSsoIntegrationsResponse200: t.Array(SsoIntegrationSchema),
  GETSsoIntegrationsIdParams: t.Object({ integration_id: t.String() }),
  GETSsoIntegrationsIdQuery: t.Object({ si: t.Optional(t.Boolean()) }),
  DELETESsoIntegrationsIdParams: t.Object({ integration_id: t.String() }),
  PATCHSsoIntegrationsIdParams: t.Object({ integration_id: t.String() }),
  PATCHSsoIntegrationsIdQuery: t.Object({ si: t.Optional(t.Boolean()) }),
  GETSsoIntegrationsIntegrationIdCertificatesParams: t.Object({ integration_id: t.String() }),
  GETSsoIntegrationsIntegrationIdCertificatesResponse200: t.Array(SsoCertificateBodySchema),
  PATCHSsoTeammatesUsernameParams: t.Object({ username: t.String({ format: 'email' }) }),
  PATCHSsoTeammatesUsernameBody: t.Object(
    {
      first_name: t.Optional(t.String()),
      is_admin: t.Optional(t.Boolean()),
      last_name: t.Optional(t.String()),
      scopes: t.Optional(t.Array(t.String())),
    },
    {
      example: {
        email: 'jane_doe@example.com',
        first_name: 'Jane',
        is_admin: false,
        last_name: 'Doe',
        scopes: [
          'mail.batch.create',
          'mail.batch.delete',
          'mail.batch.read',
          'mail.batch.update',
          'mail.send',
        ],
      },
    },
  ),
} as const

export type SsoModel = { [k in keyof typeof SsoModel]: UnwrapSchema<(typeof SsoModel)[k]> }
