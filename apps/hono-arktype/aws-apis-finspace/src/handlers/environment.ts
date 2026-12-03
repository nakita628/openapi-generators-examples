import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagValueSchema,
  SamlMetadataDocumentSchema,
  UrlSchema,
  UrnSchema,
  FederationProviderNameSchema,
  AttributeMapSchema,
  EmailIdSchema,
  NameStringSchema,
  DataBundleArnSchema,
} from '../components'

export const environmentHandler = new Hono()
  .get(
    '/environment',
    sValidator(
      'query',
      type({
        'nextToken?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environment',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the FinSpace environment to be created.'),
        'description?': type('string')
          .and(/^[a-zA-Z0-9. ]{1,1000}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the FinSpace environment to be created.'),
        'kmsKeyId?': type('string')
          .and(/^[a-zA-Z-0-9-:\/]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The KMS key id to encrypt your data in the FinSpace environment.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Add tags to your FinSpace environment.',
        ),
        'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
        'federationParameters?': type({
          'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
            type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
          ),
          'samlMetadataURL?': type(UrlSchema).and(
            type('unknown').describe(
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
            ),
          ),
          'applicationCallBackURL?': type(UrlSchema).and(
            type('unknown').describe(
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
            ),
          ),
          'federationURN?': type(UrnSchema).and(
            type('unknown').describe(
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
            ),
          ),
          'federationProviderName?': type(FederationProviderNameSchema).and(
            type('unknown').describe('Name of the identity provider (IdP).'),
          ),
          'attributeMap?': type(AttributeMapSchema).and(
            type('unknown').describe(
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
            ),
          ),
        }).describe('Configuration information when authentication mode is FEDERATED.'),
        'superuserParameters?': type({
          'emailAddress?': type(EmailIdSchema).and(
            type('unknown').describe('The email address of the superuser.'),
          ),
          'firstName?': type(NameStringSchema).and(
            type('unknown').describe('The first name of the superuser.'),
          ),
          'lastName?': type(NameStringSchema).and(
            type('unknown').describe('The last name of the superuser.'),
          ),
        }).describe('Configuration information for the superuser.'),
        'dataBundles?': type(DataBundleArnSchema)
          .array()
          .describe(
            '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environment/:environmentId',
    sValidator(
      'param',
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environment/:environmentId',
    sValidator(
      'param',
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the environment.'),
        'description?': type('string')
          .and(/^[a-zA-Z0-9. ]{1,1000}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the environment.'),
        'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
        'federationParameters?': type({
          'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
            type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
          ),
          'samlMetadataURL?': type(UrlSchema).and(
            type('unknown').describe(
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
            ),
          ),
          'applicationCallBackURL?': type(UrlSchema).and(
            type('unknown').describe(
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
            ),
          ),
          'federationURN?': type(UrnSchema).and(
            type('unknown').describe(
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
            ),
          ),
          'federationProviderName?': type(FederationProviderNameSchema).and(
            type('unknown').describe('Name of the identity provider (IdP).'),
          ),
          'attributeMap?': type(AttributeMapSchema).and(
            type('unknown').describe(
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
            ),
          ),
        }).describe('Configuration information when authentication mode is FEDERATED.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environment/:environmentId',
    sValidator(
      'param',
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
