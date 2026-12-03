import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestResponse,
  InadequatePrivilegesResponse,
  InternalServerErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    describeRoute({
      description:
        'Use the GCP Authenticator API to send an authentication\nrequest from a Google Cloud service to Conjur.\n\nFor more information, see [the documentation](https://docs.conjur.org/Latest/en/Content/Operations/Services/cjr-gcp-authn.htm).\n',
      operationId: 'getAccessTokenViaGCP',
      responses: {
        '200': { $ref: '#/paths/~1authn~1{account}~1login/get/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary:
        'Gets a short-lived access token for applications running in\nGoogle Cloud Platform.\n',
      tags: ['authentication'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
          'accept-encoding': Schema.optionalKey(Schema.Literal('base64')),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jwt: Schema.optionalKey(Schema.String) }).annotate({
          description: 'Google Cloud instance identity token',
          jsonSchemaExamples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    describeRoute({
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nThis operation only supports the GCP authenticator\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
      operationId: 'getGCPAuthenticatorStatus',
      responses: {
        '200': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
        '400': BadRequestResponse,
        '403': InadequatePrivilegesResponse,
        '404': { description: 'The service was not found' },
        '500': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
        '501': {
          $ref: '#/paths/~1{authenticator}~1{service_id}~1{account}~1status/get/responses/200',
        },
      },
      security: [{ conjurAuth: [] }],
      summary: 'Details whether an authentication service has been configured properly',
      tags: ['status'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
