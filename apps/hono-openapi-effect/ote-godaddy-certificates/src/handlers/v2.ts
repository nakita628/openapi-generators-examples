import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CertificateSchema,
  CertificateBundleSchema,
  CertificateDetailV2Schema,
  CertificateSummariesV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ErrorSchema,
  ExternalAccountBindingSchema,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _429Response,
  _500Response,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    describeRoute({
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificates associated to an entitlement.',
      operationId: 'certificate_get_entitlement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CertificateSchema))),
            },
          },
          description: 'Certificate details retrieved',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Entitlement id not provided',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Search for certificate details by entitlement',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String,
          latest: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/certificates/download',
    describeRoute({
      operationId: 'certificate_download_entitlement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateBundleSchema)),
            },
          },
          description: 'Certificate retrieved',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Entitlement id not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Certificate state does not allow download',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Entitlement id not provided',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Download certificate by entitlement',
      tags: ['v1'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ entitlementId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates',
    describeRoute({
      description:
        'This method can be used to retrieve a list of certificates for a specified customer. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getCustomerCertificatesByCustomerId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateSummariesV2Schema)),
            },
          },
          description: 'Customer certificate information retrieved.',
        },
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: "Retrieve customer's certificates",
      tags: ['v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    describeRoute({
      description:
        'Use this endpoint to retrieve a key identifier and Hash-based Message Authentication Code (HMAC) key for Automated Certificate Management Environment (ACME) External Account Binding (EAB). These credentials can be used with an ACME client that supports EAB (ex. CertBot) to automate the issuance request and deployment of DV SSL certificates',
      operationId: 'getAcmeExternalAccountBinding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAccountBindingSchema)),
            },
          },
          description:
            'Acme key identifier and HMAC key for the external account binding. Directory URI is also provided for making ACME requests.',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Retrieves the external account binding for the specified customer',
      tags: ['v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    describeRoute({
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate. <ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getCertificateDetailByCertIdentifier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateDetailV2Schema)),
            },
          },
          description: 'Certificate details retrieved',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Retrieve individual certificate details',
      tags: ['v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    describeRoute({
      description:
        'This method can be used to retrieve the domain verification status for a certificate request.<ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>"',
      operationId: 'getDomainInformationByCertificateId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DomainVerificationSummarySchema)),
              ),
            },
          },
          description: 'Domain verification status list for specified certificateId.',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Retrieve domain verification status',
      tags: ['v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    describeRoute({
      description:
        'Retrieve detailed information for supplied domain, including domain verification details and Certificate Authority Authorization (CAA) verification details. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getDomainDetailsByDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainVerificationDetailSchema)),
            },
          },
          description:
            'Retrieve detailed information for supplied domain, including domain verification details and Certificate Authority Authorization (CAA) verification details.',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Retrieve detailed information for supplied domain',
      tags: ['v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          certificateId: Schema.String,
          domain: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
