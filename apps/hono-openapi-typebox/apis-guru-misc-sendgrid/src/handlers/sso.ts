import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(SsoCertificateBodySchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            enabled: Type.Optional(
              Type.Boolean({ description: 'Indicates if the certificate is enabled.' }),
            ),
            integration_id: Type.String({
              description:
                'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            }),
            public_certificate: Type.String({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
          },
          {
            description: '',
            examples: [
              {
                enabled: false,
                integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                public_certificate: '<your x509 certificate>',
              },
            ],
          },
        ),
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
              schema: resolver(toStandardSchemaV1(SsoCertificateBodySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ cert_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SsoCertificateBodySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ cert_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ cert_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            enabled: Type.Optional(
              Type.Boolean({ description: 'Indicates whether or not the certificate is enabled.' }),
            ),
            integration_id: Type.Optional(
              Type.String({
                description: 'An ID that matches a certificate to a specific IdP integration.',
              }),
            ),
            public_certificate: Type.Optional(
              Type.String({
                description:
                  'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
              }),
            ),
          },
          {
            examples: [
              {
                enabled: false,
                intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
                public_certificate: '<your x509 certificate>',
              },
            ],
          },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(SsoIntegrationSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          si: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(SsoIntegrationSchema)),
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
    validator('json', toStandardSchemaV1(CreateIntegrationRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SsoIntegrationSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          si: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SsoIntegrationSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          si: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateIntegrationRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(SsoCertificateBodySchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ integration_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SsoTeammateResponseSchema)),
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
    validator('json', toStandardSchemaV1(SsoTeammateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SsoTeammatesPatchResponseSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String({ format: 'email' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            first_name: Type.Optional(Type.String()),
            is_admin: Type.Optional(Type.Boolean()),
            last_name: Type.Optional(Type.String()),
            scopes: Type.Optional(Type.Array(Type.String())),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
