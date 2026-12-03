import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  'country?': type('string').describe('Country name component.'),
  'formatted?': type('string').describe(
    'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
  ),
  'locality?': type('string').describe('City or locality component.'),
  'postal_code?': type('string').describe('Zip code or postal code component.'),
  'region?': type('string').describe('State, province, prefecture, or region component.'),
  'street_address?': type('string').describe(
    'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
  ),
})

export type Address = typeof AddressSchema.infer

export const ClientSchema = type({
  '@id?': type('string').describe("URL of the Client's JSON representation."),
  client_id: type('string').describe('OAuth 2.0 client identifier string.'),
  'client_name?': type('string').describe(
    'Human-readable string name of the client to be presented to the end-user during authorization.',
  ),
  'client_secret?': type('string').describe('OAuth 2.0 client secret string. '),
  'client_uri?': type('string').describe(
    'URL string of a web page providing information about the client.',
  ),
  'contacts?': type('unknown[]').describe(
    'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
  ),
  'grant_types?': type('unknown[]').describe(
    'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
  ),
  'jwks?': type('unknown[]').describe(
    "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
  ),
  'jwks_uri?': type('string').describe(
    "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
  ),
  'logo_email?': type('string').describe(
    'An email address used to generate a gravatar.com logo_uri.',
  ),
  'logo_uri?': type('string').describe('URL string that references a logo for the client.'),
  'policy_uri?': type('string').describe(
    'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
  ),
  'redirect_uris?': type('unknown[]').describe(
    'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
  ),
  'response_types?': type('unknown[]').describe(
    'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
  ),
  'scope?': type('string').describe(
    'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
  ),
  'software_id?': type('string').describe(
    'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
  ),
  'software_version?': type('string').describe(
    'A version identifier string for the client software identified by software_id.',
  ),
  'token_endpoint_auth_method?': type('string').describe(
    'String indicator of the requested authentication method for the token endpoint.',
  ),
  'tos_uri?': type('string').describe(
    'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
  ),
})

export type Client = typeof ClientSchema.infer

export const DomainSchema = type({
  '@id?': type('string').describe("The URL of the domain's JSON representation."),
  'logo?': type('string').describe(
    'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
  ),
  'members?': type('unknown[]').describe('The tenants included in a domain.'),
  'name?': type('string').describe('The displayed domain name.'),
  'profile?': type('string').describe("The URL of the domain's webpage."),
  'sub?': type('string').describe(
    'The fully qualified DNS name of the domain (e.g. phantauth.net).',
  ),
})

export type Domain = typeof DomainSchema.infer

export const FleetSchema = type({
  '@id?': type('string').describe("URL of the Fleet's JSON representation."),
  'logo?': type('string').describe(
    'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
  ),
  'logo_email?': type('string').describe(
    'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
  ),
  'members?': type('unknown[]').describe('The client objects included in a fleet.'),
  'name?': type('string').describe('The displayed fleet name.'),
  'profile?': type('string').describe('The URL of the Fleet profile.'),
  sub: type('string').describe(
    'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
  ),
})

export type Fleet = typeof FleetSchema.infer

export const TeamSchema = type({
  '@id?': type('string').describe("URL of the Teams's JSON representation."),
  'logo?': type('string').describe(
    'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
  ),
  'logo_email?': type('string').describe(
    'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
  ),
  'members?': type('unknown[]').describe('The user objects that generate a team member.'),
  'name?': type('string').describe('The displayed team name.'),
  'profile?': type('string').describe('The URL of the Team profile.'),
  sub: type('string').describe(
    'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
  ),
})

export type Team = typeof TeamSchema.infer

export const TenantSchema = type({
  '@id?': type('string').describe("The URL of the tenant's JSON representation."),
  'about?': type('string').describe(
    'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
  ),
  'attribution?': type('string').describe(
    'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
  ),
  'depot?': type('string').describe(
    "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
  ),
  'depots?': type('unknown[]').describe(
    'A list of resource types supported by the external CSV set in `depot`.',
  ),
  'domain?': type('boolean').describe(
    'True in the case of a domain tenant collecting several tenants, otherwise false.',
  ),
  'factories?': type('unknown[]').describe(
    'A list of resource types supported by the external generator set in `factory`.',
  ),
  'factory?': type('string').describe(
    'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
  ),
  'favicon?': type('string').describe(
    "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
  ),
  issuer: type('string').describe(
    'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
  ),
  'logo?': type('string').describe(
    "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
  ),
  'name?': type('string').describe(
    "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
  ),
  'script?': type('string').describe(
    'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
  ),
  'sheet?': type('string').describe(
    "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
  ),
  sub: type('string').describe(
    'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
  ),
  'subtenant?': type('boolean').describe(
    'True in the case of a tenant referred to in a domain tenant, otherwise false.',
  ),
  'summary?': type('string').describe(
    "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
  ),
  'template?': type('string').describe(
    'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
  ),
  'theme?': type('string').describe(
    "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
  ),
  'userinfo?': 'string',
  'website?': type('string').describe(
    "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
  ),
})

export type Tenant = typeof TenantSchema.infer

export const UserSchema = type({
  '@id?': type('string').describe("The URL of the user's JSON representation."),
  'address?': AddressSchema,
  'birthdate?': type('string').describe(
    "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
  ),
  'email?': type('string').describe("The user's preferred email address."),
  'email_verified?': type('boolean').describe(
    "True if the user's e-mail address has been verified; otherwise false.",
  ),
  'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
  'gender?': type('string').describe(
    "The enduser's gender. Possible values are: female, male, and unknown.",
  ),
  'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
  'locale?': type('string').describe(
    "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
  ),
  'me?': type('string').describe("The simplified URL of the user's profile page."),
  'middle_name?': type('string').describe("The user's middle name(s)."),
  'name?': type('string').describe(
    "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
  ),
  'nickname?': type('string').describe(
    'A casual name of the User that may or may not be the same as the given_name.',
  ),
  'password?': type('string').describe("The user's generated password."),
  'phone_number?': type('string').describe("The user's preferred telephone number."),
  'phone_number_verified?': type('boolean').describe(
    "True if the enduser's phone number has been verified; otherwise false.",
  ),
  'picture?': type('string').describe("The URL of the user's profile picture."),
  'preferred_username?': type('string').describe(
    'A shorthand name by which the user wishes to be referred to at the Relying Party.',
  ),
  'profile?': type('string').describe("The URL of the user's profile page."),
  sub: type('string').describe('Subject - User identifier at the issuer.'),
  'uid?': type('string').describe("The user's simplified, shortened identifier at the Issuer."),
  'updated_at?': type('number').describe(
    "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
  ),
  'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
  'website?': type('string').describe("The URL of the user's webpage or blog."),
  'zoneinfo?': type('string').describe(
    "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
  ),
})

export type User = typeof UserSchema.infer

export const postClientHandler = defineHandler({
  json: {
    '~standard': type({
      '@id?': type('string').describe("URL of the Client's JSON representation."),
      client_id: type('string').describe('OAuth 2.0 client identifier string.'),
      'client_name?': type('string').describe(
        'Human-readable string name of the client to be presented to the end-user during authorization.',
      ),
      'client_secret?': type('string').describe('OAuth 2.0 client secret string. '),
      'client_uri?': type('string').describe(
        'URL string of a web page providing information about the client.',
      ),
      'contacts?': type('unknown[]').describe(
        'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
      ),
      'grant_types?': type('unknown[]').describe(
        'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
      ),
      'jwks?': type('unknown[]').describe(
        "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
      ),
      'jwks_uri?': type('string').describe(
        "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
      ),
      'logo_email?': type('string').describe(
        'An email address used to generate a gravatar.com logo_uri.',
      ),
      'logo_uri?': type('string').describe('URL string that references a logo for the client.'),
      'policy_uri?': type('string').describe(
        'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
      ),
      'redirect_uris?': type('unknown[]').describe(
        'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
      ),
      'response_types?': type('unknown[]').describe(
        'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
      ),
      'scope?': type('string').describe(
        'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
      ),
      'software_id?': type('string').describe(
        'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
      ),
      'software_version?': type('string').describe(
        'A version identifier string for the client software identified by software_id.',
      ),
      'token_endpoint_auth_method?': type('string').describe(
        'String indicator of the requested authentication method for the token endpoint.',
      ),
      'tos_uri?': type('string').describe(
        'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
      ),
    })['~standard'],
  },
})

export const getClientClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("URL of the Client's JSON representation."),
      client_id: type('string').describe('OAuth 2.0 client identifier string.'),
      'client_name?': type('string').describe(
        'Human-readable string name of the client to be presented to the end-user during authorization.',
      ),
      'client_secret?': type('string').describe('OAuth 2.0 client secret string. '),
      'client_uri?': type('string').describe(
        'URL string of a web page providing information about the client.',
      ),
      'contacts?': type('unknown[]').describe(
        'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
      ),
      'grant_types?': type('unknown[]').describe(
        'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
      ),
      'jwks?': type('unknown[]').describe(
        "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
      ),
      'jwks_uri?': type('string').describe(
        "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
      ),
      'logo_email?': type('string').describe(
        'An email address used to generate a gravatar.com logo_uri.',
      ),
      'logo_uri?': type('string').describe('URL string that references a logo for the client.'),
      'policy_uri?': type('string').describe(
        'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
      ),
      'redirect_uris?': type('unknown[]').describe(
        'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
      ),
      'response_types?': type('unknown[]').describe(
        'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
      ),
      'scope?': type('string').describe(
        'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
      ),
      'software_id?': type('string').describe(
        'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
      ),
      'software_version?': type('string').describe(
        'A version identifier string for the client software identified by software_id.',
      ),
      'token_endpoint_auth_method?': type('string').describe(
        'String indicator of the requested authentication method for the token endpoint.',
      ),
      'tos_uri?': type('string').describe(
        'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
      ),
    })['~standard'],
  },
})

export const getClientClientIdTokenKindHandler = defineHandler({
  param: {
    '~standard': type({
      client_id: 'string',
      kind: type.enumerated("'registration'", "'selfie'", "'plain'"),
    })['~standard'],
  },
})

export const getDomainDomainnameHandler = defineHandler({
  param: { '~standard': type({ domainname: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("The URL of the domain's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
      ),
      'members?': type('unknown[]').describe('The tenants included in a domain.'),
      'name?': type('string').describe('The displayed domain name.'),
      'profile?': type('string').describe("The URL of the domain's webpage."),
      'sub?': type('string').describe(
        'The fully qualified DNS name of the domain (e.g. phantauth.net).',
      ),
    })['~standard'],
  },
})

export const getFleetFleetnameHandler = defineHandler({
  param: { '~standard': type({ fleetname: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("URL of the Fleet's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      ),
      'logo_email?': type('string').describe(
        'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
      ),
      'members?': type('unknown[]').describe('The client objects included in a fleet.'),
      'name?': type('string').describe('The displayed fleet name.'),
      'profile?': type('string').describe('The URL of the Fleet profile.'),
      sub: type('string').describe(
        'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
      ),
    })['~standard'],
  },
})

export const getTeamTeamnameHandler = defineHandler({
  param: { '~standard': type({ teamname: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("URL of the Teams's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      ),
      'logo_email?': type('string').describe(
        'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
      ),
      'members?': type('unknown[]').describe('The user objects that generate a team member.'),
      'name?': type('string').describe('The displayed team name.'),
      'profile?': type('string').describe('The URL of the Team profile.'),
      sub: type('string').describe(
        'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
      ),
    })['~standard'],
  },
})

export const getTenantTenantnameHandler = defineHandler({
  param: { '~standard': type({ tenantname: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("The URL of the tenant's JSON representation."),
      'about?': type('string').describe(
        'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
      ),
      'attribution?': type('string').describe(
        'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
      ),
      'depot?': type('string').describe(
        "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
      ),
      'depots?': type('unknown[]').describe(
        'A list of resource types supported by the external CSV set in `depot`.',
      ),
      'domain?': type('boolean').describe(
        'True in the case of a domain tenant collecting several tenants, otherwise false.',
      ),
      'factories?': type('unknown[]').describe(
        'A list of resource types supported by the external generator set in `factory`.',
      ),
      'factory?': type('string').describe(
        'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
      ),
      'favicon?': type('string').describe(
        "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
      ),
      issuer: type('string').describe(
        'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
      ),
      'logo?': type('string').describe(
        "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
      ),
      'name?': type('string').describe(
        "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
      ),
      'script?': type('string').describe(
        'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
      ),
      'sheet?': type('string').describe(
        "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
      ),
      sub: type('string').describe(
        'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
      ),
      'subtenant?': type('boolean').describe(
        'True in the case of a tenant referred to in a domain tenant, otherwise false.',
      ),
      'summary?': type('string').describe(
        "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
      ),
      'template?': type('string').describe(
        'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
      ),
      'theme?': type('string').describe(
        "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
      ),
      'userinfo?': 'string',
      'website?': type('string').describe(
        "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
      ),
    })['~standard'],
  },
})

export const postUserHandler = defineHandler({
  json: {
    '~standard': type({
      '@id?': type('string').describe("The URL of the user's JSON representation."),
      'address?': type({
        'country?': type('string').describe('Country name component.'),
        'formatted?': type('string').describe(
          'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
        ),
        'locality?': type('string').describe('City or locality component.'),
        'postal_code?': type('string').describe('Zip code or postal code component.'),
        'region?': type('string').describe('State, province, prefecture, or region component.'),
        'street_address?': type('string').describe(
          'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
        ),
      }).describe("The user's preferred postal address."),
      'birthdate?': type('string').describe(
        "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
      ),
      'email?': type('string').describe("The user's preferred email address."),
      'email_verified?': type('boolean').describe(
        "True if the user's e-mail address has been verified; otherwise false.",
      ),
      'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
      'gender?': type('string').describe(
        "The enduser's gender. Possible values are: female, male, and unknown.",
      ),
      'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
      'locale?': type('string').describe(
        "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
      ),
      'me?': type('string').describe("The simplified URL of the user's profile page."),
      'middle_name?': type('string').describe("The user's middle name(s)."),
      'name?': type('string').describe(
        "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
      ),
      'nickname?': type('string').describe(
        'A casual name of the User that may or may not be the same as the given_name.',
      ),
      'password?': type('string').describe("The user's generated password."),
      'phone_number?': type('string').describe("The user's preferred telephone number."),
      'phone_number_verified?': type('boolean').describe(
        "True if the enduser's phone number has been verified; otherwise false.",
      ),
      'picture?': type('string').describe("The URL of the user's profile picture."),
      'preferred_username?': type('string').describe(
        'A shorthand name by which the user wishes to be referred to at the Relying Party.',
      ),
      'profile?': type('string').describe("The URL of the user's profile page."),
      sub: type('string').describe('Subject - User identifier at the issuer.'),
      'uid?': type('string').describe("The user's simplified, shortened identifier at the Issuer."),
      'updated_at?': type('number').describe(
        "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      ),
      'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
      'website?': type('string').describe("The URL of the user's webpage or blog."),
      'zoneinfo?': type('string').describe(
        "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
      ),
    })['~standard'],
  },
})

export const getUserUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      '@id?': type('string').describe("The URL of the user's JSON representation."),
      'address?': type({
        'country?': type('string').describe('Country name component.'),
        'formatted?': type('string').describe(
          'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
        ),
        'locality?': type('string').describe('City or locality component.'),
        'postal_code?': type('string').describe('Zip code or postal code component.'),
        'region?': type('string').describe('State, province, prefecture, or region component.'),
        'street_address?': type('string').describe(
          'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
        ),
      }).describe("The user's preferred postal address."),
      'birthdate?': type('string').describe(
        "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
      ),
      'email?': type('string').describe("The user's preferred email address."),
      'email_verified?': type('boolean').describe(
        "True if the user's e-mail address has been verified; otherwise false.",
      ),
      'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
      'gender?': type('string').describe(
        "The enduser's gender. Possible values are: female, male, and unknown.",
      ),
      'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
      'locale?': type('string').describe(
        "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
      ),
      'me?': type('string').describe("The simplified URL of the user's profile page."),
      'middle_name?': type('string').describe("The user's middle name(s)."),
      'name?': type('string').describe(
        "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
      ),
      'nickname?': type('string').describe(
        'A casual name of the User that may or may not be the same as the given_name.',
      ),
      'password?': type('string').describe("The user's generated password."),
      'phone_number?': type('string').describe("The user's preferred telephone number."),
      'phone_number_verified?': type('boolean').describe(
        "True if the enduser's phone number has been verified; otherwise false.",
      ),
      'picture?': type('string').describe("The URL of the user's profile picture."),
      'preferred_username?': type('string').describe(
        'A shorthand name by which the user wishes to be referred to at the Relying Party.',
      ),
      'profile?': type('string').describe("The URL of the user's profile page."),
      sub: type('string').describe('Subject - User identifier at the issuer.'),
      'uid?': type('string').describe("The user's simplified, shortened identifier at the Issuer."),
      'updated_at?': type('number').describe(
        "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
      ),
      'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
      'website?': type('string').describe("The URL of the user's webpage or blog."),
      'zoneinfo?': type('string').describe(
        "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
      ),
    })['~standard'],
  },
})

export const getUserUsernameTokenKindHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      kind: type.enumerated(
        "'access'",
        "'refresh'",
        "'authorization'",
        "'id'",
        "'selfie'",
        "'plain'",
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'scope?': 'string' })['~standard'] },
})
