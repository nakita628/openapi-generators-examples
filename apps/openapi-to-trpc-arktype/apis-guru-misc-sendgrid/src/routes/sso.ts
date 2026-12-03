import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateIntegrationRequestSchema,
  SsoCertificateBodySchema,
  SsoIntegrationSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  postSsoCertificates: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe('Indicates if the certificate is enabled.'),
        integration_id: type('string').describe(
          'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
        ),
        public_certificate: type('string').describe(
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        ),
      }).describe(''),
    )
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoCertificatesCertId: t.procedure
    .input(type({ cert_id: 'string' }))
    .output(SsoCertificateBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoCertificatesCertId: t.procedure
    .input(type({ cert_id: 'string' }))
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoCertificatesCertId: t.procedure
    .input(
      type({
        cert_id: 'string',
        'enabled?': type('boolean').describe(
          'Indicates whether or not the certificate is enabled.',
        ),
        'integration_id?': type('string').describe(
          'An ID that matches a certificate to a specific IdP integration.',
        ),
        'public_certificate?': type('string').describe(
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrations: t.procedure
    .input(type({ 'si?': 'boolean' }))
    .output(type(SsoIntegrationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoIntegrations: t.procedure
    .input(CreateIntegrationRequestSchema)
    .output(SsoIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsId: t.procedure
    .input(type({ id: 'string', 'si?': 'boolean' }))
    .output(SsoIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoIntegrationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSsoIntegrationsId: t.procedure
    .input(
      type({
        id: 'string',
        'si?': 'boolean',
        'completed_integration?': type('boolean').describe(
          'Indicates if the integration is complete.',
        ),
        enabled: type('boolean').describe('Indicates if the integration is enabled.'),
        entity_id: type('string').describe(
          'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
        ),
        name: type('string').describe(
          'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
        ),
        signin_url: type('string').describe(
          'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
        ),
        signout_url: type('string').describe(
          'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
        ),
      }),
    )
    .output(SsoIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsIntegrationIdCertificates: t.procedure
    .input(type({ integration_id: 'string' }))
    .output(type(SsoCertificateBodySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoTeammates: t.procedure
    .input(SsoTeammateRequestSchema)
    .output(SsoTeammateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoTeammatesUsername: t.procedure
    .input(
      type({
        username: 'string.email',
        'first_name?': 'string',
        'is_admin?': 'boolean',
        'last_name?': 'string',
        'scopes?': 'string[]',
      }),
    )
    .output(SsoTeammatesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
