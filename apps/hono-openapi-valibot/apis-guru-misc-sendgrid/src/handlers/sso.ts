import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateIntegrationRequestSchema,
  SsoCertificateBodySchema,
  SsoIntegrationSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
  TraitSingleSignOnErrorsTrait400Response,
  TraitSingleSignOnErrorsTrait401Response,
  TraitSingleSignOnErrorsTrait403Response,
  TraitSingleSignOnErrorsTrait429Response,
  TraitSingleSignOnErrorsTrait500Response,
} from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    describeRoute({
      description: '**This endpoint allows you to create an SSO certificate.**',
      operationId: 'POST_sso-certificates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 66138975,
                    intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    not_after: 1621289880,
                    not_before: 1621289880,
                    public_certificate: '<your x509 certificate>',
                  },
                },
              },
              schema: resolver(SsoCertificateBodySchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Create an SSO Certificate',
      tags: ['Certificates'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          enabled: v.optional(
            v.pipe(v.boolean(), v.description('Indicates if the certificate is enabled.')),
          ),
          integration_id: v.pipe(
            v.string(),
            v.description(
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            ),
          ),
          public_certificate: v.pipe(
            v.string(),
            v.description(
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/certificates/:cert_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve an individual SSO certificate.**',
      operationId: 'GET_sso-certificates-cert_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 66138975,
                    intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    not_after: 1621289880,
                    not_before: 1621289880,
                    public_certificate: '<your x509 certificate>',
                  },
                },
              },
              schema: resolver(SsoCertificateBodySchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Get an SSO Certificate',
      tags: ['Certificates'],
    }),
    validator('param', v.object({ cert_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/certificates/:cert_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete an SSO certificate.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'DELETE_sso-certificates-cert_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 66138975,
                    intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    not_after: 1621289880,
                    not_before: 1621289880,
                    public_certificate: '<your x509 certificate>',
                  },
                },
              },
              schema: resolver(SsoCertificateBodySchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Delete an SSO Certificate',
      tags: ['Certificates'],
    }),
    validator('param', v.object({ cert_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/certificates/:cert_id',
    describeRoute({
      description:
        '**This endpoint allows you to update an existing certificate by ID.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'PATCH_sso-certificates-cert_id',
      responses: {
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Update SSO Certificate',
      tags: ['Certificates'],
    }),
    validator('param', v.object({ cert_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not the certificate is enabled.'),
            ),
            integration_id: v.pipe(
              v.string(),
              v.description('An ID that matches a certificate to a specific IdP integration.'),
            ),
            public_certificate: v.pipe(
              v.string(),
              v.description(
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              enabled: false,
              intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all SSO integrations tied to your Twilio SendGrid account.**\n\nThe IDs returned by this endpoint can be used by the APIs additional endpoints to modify your SSO integrations.',
      operationId: 'GET_sso-integrations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      audience_url:
                        'https://api.sendgrid.com/v3/public/sso/saml/response/id/b0b98502-9408-4b24-9e3d-31ed7cb15312',
                      completed_integration: true,
                      enabled: true,
                      entity_id: 'http://www.okta.com/${org.externalKey}',
                      id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                      last_updated: 1621288520,
                      name: 'Twilio SendGrid',
                      signin_url:
                        'https://example.okta.com/home/examplecompany/yokpGWsmpRUcuvXFb4x6/nfaVADNhuHvvReAEV4x6',
                      signout_url: 'https://example.okta.com/login/signout?fromURI=exampleappurl',
                      single_signon_url:
                        'https://api.sendgrid.com/v3/public/sso/saml/response/id/b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    },
                  ],
                },
              },
              schema: resolver(v.array(SsoIntegrationSchema)),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Get All SSO Integrations',
      tags: ['Single Sign-On Settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/integrations',
    describeRoute({
      description: '**This endpoint allows you to create an SSO integration.**',
      operationId: 'POST_sso-integrations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    entity_id: 'http://www.okta.com/${org.externalKey}',
                    last_updated: 1621288964,
                    name: 'Twilio SendGrid',
                    signin_url:
                      'https://example.okta.com/home/examplecompany/yokpGWsmpRUcuvXFb4x6/nfaVADNhuHvvReAEV4x6',
                    signout_url: 'https://example.okta.com/login/signout?fromURI=exampleappurl',
                  },
                },
              },
              schema: resolver(SsoIntegrationSchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Create an SSO Integration',
      tags: ['Single Sign-On Settings'],
    }),
    validator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve an SSO integration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'GET_sso-integrations-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audience_url:
                      'https://api.sendgrid.com/v3/public/sso/saml/response/id/b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    completed_integration: true,
                    enabled: true,
                    entity_id: 'http://www.okta.com/${org.externalKey}',
                    id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    last_updated: 1621288964,
                    name: 'Twilio SendGrid',
                    signin_url:
                      'https://example.okta.com/home/examplecompany/yokpGWsmpRUcuvXFb4x6/nfaVADNhuHvvReAEV4x6',
                    signout_url: 'https://example.okta.com/login/signout?fromURI=exampleappurl',
                  },
                },
              },
              schema: resolver(SsoIntegrationSchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Get an SSO Integration',
      tags: ['Single Sign-On Settings'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/integrations/:id',
    describeRoute({
      description:
        '**This endpoint allows you to delete an IdP configuration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'DELETE_sso-integrations-id',
      responses: {
        '204': { description: '' },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Delete an SSO Integration',
      tags: ['Single Sign-On Settings'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/integrations/:id',
    describeRoute({
      description:
        '**This endpoint allows you to modify an exisiting SSO integration.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
      operationId: 'PATCH_sso-integrations-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audience_url:
                      'https://api.sendgrid.com/v3/public/sso/saml/response/id/b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    enabled: true,
                    entity_id: 'http://www.okta.com/${org.externalKey}',
                    id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                    last_updated: 1621288964,
                    name: 'Twilio SendGrid',
                    signin_url:
                      'https://example.okta.com/home/examplecompany/yokpGWsmpRUcuvXFb4x6/nfaVADNhuHvvReAEV4x6',
                    signout_url: 'https://example.okta.com/login/signout?fromURI=exampleappurl',
                    single_signon_url:
                      'https://api.sendgrid.com/v3/public/sso/saml/response/id/b0b98502-9408-4b24-9e3d-31ed7cb15312',
                  },
                },
              },
              schema: resolver(SsoIntegrationSchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Update an SSO Integration',
      tags: ['Single Sign-On Settings'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all your IdP configurations by configuration ID.**\n\nThe `integration_id` expected by this endpoint is the `id` returned in the response by the "Get All SSO Integrations" endpoint.',
      operationId: 'GET_sso-integrations-integration_id-certificates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 66138975,
                      intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                      not_after: 1621289880,
                      not_before: 1621289880,
                      public_certificate: '<your x509 certificate>',
                    },
                  ],
                },
              },
              schema: resolver(v.array(SsoCertificateBodySchema)),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Get All SSO Certificates by Integration',
      tags: ['Certificates'],
    }),
    validator('param', v.object({ integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/teammates',
    describeRoute({
      description:
        '**This endpoint allows you to create an SSO Teammate.**\n\nThe email provided for this user will also function as the Teammate’s username.',
      operationId: 'POST_sso-teammates',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'jane_doe@example.com',
                    first_name: 'Jane',
                    is_read_only: true,
                    is_sso: true,
                    last_name: 'Doe',
                    username: 'jane_doe@example.com',
                  },
                },
              },
              schema: resolver(SsoTeammateResponseSchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Create SSO Teammate',
      tags: ['Single Sign-On Teammates'],
    }),
    validator('json', SsoTeammateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/teammates/:username',
    describeRoute({
      description:
        '**This endpoint allows you to modify an existing SSO Teammate.**\n\nTo turn a teammate into an admin, the request body should contain the `is_admin` field set to `true`. Otherwise, set `is_admin` to false and pass in all the scopes that a teammate should have.\n\nOnly the parent user and Teammates with admin permissions can update another Teammate’s permissions. Admin users can only update permissions.',
      operationId: 'PATCH_sso-teammates-username',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Country: 'United States',
                    address: '1234 Fake St.',
                    address2: 'Suite 5',
                    city: 'San Francisco',
                    email: 'jane_doe@example.com',
                    first_name: 'Jane',
                    is_admin: false,
                    is_sso: true,
                    last_name: 'Doe',
                    phone: '+15555555555',
                    state: 'CA',
                    user_type: 'teammate',
                    username: 'jane_doe@example.com',
                    zip: '94105',
                  },
                },
              },
              schema: resolver(SsoTeammatesPatchResponseSchema),
            },
          },
          description: '',
        },
        '400': TraitSingleSignOnErrorsTrait400Response,
        '401': TraitSingleSignOnErrorsTrait401Response,
        '403': TraitSingleSignOnErrorsTrait403Response,
        '429': TraitSingleSignOnErrorsTrait429Response,
        '500': TraitSingleSignOnErrorsTrait500Response,
      },
      summary: 'Edit an SSO Teammate',
      tags: ['Single Sign-On Teammates'],
    }),
    validator('param', v.object({ username: v.pipe(v.string(), v.email()) })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            first_name: v.string(),
            is_admin: v.boolean(),
            last_name: v.string(),
            scopes: v.array(v.string()),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
