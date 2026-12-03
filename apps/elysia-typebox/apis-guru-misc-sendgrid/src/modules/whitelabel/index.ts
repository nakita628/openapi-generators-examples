import { Elysia, t } from 'elysia'
import {
  AuthenticationDomainSchema,
  DomainAuthentication200ResponseSchema,
  DomainAuthenticationDomainSpfSchema,
  LinkBranding200ResponseSchema,
  ReverseDnsSchema,
} from '../../components/schemas'
import { WhitelabelModel } from './model'

export const whitelabel = new Elysia()
  .model({
    AuthenticationDomain: AuthenticationDomainSchema,
    DomainAuthentication200Response: DomainAuthentication200ResponseSchema,
    DomainAuthenticationDomainSpf: DomainAuthenticationDomainSpfSchema,
    LinkBranding200Response: LinkBranding200ResponseSchema,
    ReverseDns: ReverseDnsSchema,
  })
  .post('/whitelabel/dns/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: WhitelabelModel.POSTWhitelabelDnsEmailBody,
    response: { 204: t.Void(), 400: WhitelabelModel.POSTWhitelabelDnsEmailResponse400 },
    detail: {
      tags: ['Email CNAME records'],
      summary: 'Email DNS records to a co-worker',
      description:
        '**This endpoint is used to share DNS records with a colleagues**\n\nUse this endpoint to send SendGrid-generated DNS record information to a co-worker so they can enter it into your DNS provider to validate your domain and link branding. \n\nWhat type of records are sent will depend on whether you have chosen Automated Security or not. When using Automated Security, SendGrid provides you with three CNAME records. If you turn Automated Security off, you are instead given TXT and MX records.\n\nIf you pass a `link_id` to this endpoint, the generated email will supply the DNS records necessary to complete [Link Branding](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-link-branding/) setup. If you pass a `domain_id` to this endpoint, the generated email will supply the DNS records needed to complete [Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/). Passing both IDs will generate an email with the records needed to complete both setup steps.\n\nYou can retrieve all your domain IDs from the returned `id` fields for each domain using the "List all authenticated domains" endpoint. You can retrieve all of your link IDs using the "Retrieve all branded links" endpoint.',
      operationId: 'POST_whitelabel-dns-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/domains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelDomainsQuery,
    headers: WhitelabelModel.GETWhitelabelDomainsHeaders,
    response: { 200: 'DomainAuthentication200Response' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'List all authenticated domains',
      description:
        '**This endpoint allows you to retrieve a list of all domains you have authenticated.**',
      operationId: 'GET_whitelabel-domains',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/domains', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WhitelabelModel.POSTWhitelabelDomainsHeaders,
    body: WhitelabelModel.POSTWhitelabelDomainsBody,
    response: { 201: 'AuthenticationDomain' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Authenticate a domain',
      description:
        '**This endpoint allows you to authenticate a domain.**\n\nIf you are authenticating a domain for a subuser, you have two options:\n1. Use the "username" parameter. This allows you to authenticate a domain on behalf of your subuser. This means the subuser is able to see and modify the authenticated domain.\n2. Use the Association workflow (see Associate Domain section). This allows you to authenticate a domain created by the parent to a subuser. This means the subuser will default to the assigned domain, but will not be able to see or modify that authenticated domain. However, if the subuser authenticates their own domain it will overwrite the assigned domain.',
      operationId: 'POST_whitelabel-domains',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/domains/default', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelDomainsDefaultQuery,
    headers: WhitelabelModel.GETWhitelabelDomainsDefaultHeaders,
    response: { 200: 'DomainAuthentication200Response' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Get the default authentication',
      description:
        '**This endpoint allows you to retrieve the default authentication for a domain.**\n\nWhen creating or updating a domain authentication, you can set the domain as a default. The default domain will be used to send all mail. If you have multiple authenticated domains, the authenticated domain matching the domain of the From address will be used, and the default will be overridden.\n\nThis endpoint will return a default domain and its details only if a default is set. You are not required to set a default. If you do not set a default domain, this endpoint will return general information about your domain authentication status.',
      operationId: 'GET_whitelabel-domains-default',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/domains/subuser', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelDomainsSubuserQuery,
    response: { 200: 'DomainAuthenticationDomainSpf' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'List the authenticated domain associated with the given user.',
      description:
        "**This endpoint allows you to retrieve all of the authenticated domains that have been assigned to a specific subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'GET_whitelabel-domains-subuser',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/domains/subuser', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.DELETEWhitelabelDomainsSubuserQuery,
    response: { 204: WhitelabelModel.DELETEWhitelabelDomainsSubuserResponse204 },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Disassociate an authenticated domain from a given user.',
      description:
        "**This endpoint allows you to disassociate a specific authenticated domain from a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'DELETE_whitelabel-domains-subuser',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/domains/:domain_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.GETWhitelabelDomainsDomainIdParams,
    headers: WhitelabelModel.GETWhitelabelDomainsDomainIdHeaders,
    response: { 200: 'AuthenticationDomain' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Retrieve an authenticated domain',
      description: '**This endpoint allows you to retrieve a specific authenticated domain.**',
      operationId: 'GET_whitelabel-domains-domain_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/domains/:domain_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.DELETEWhitelabelDomainsDomainIdParams,
    headers: WhitelabelModel.DELETEWhitelabelDomainsDomainIdHeaders,
    response: { 204: WhitelabelModel.DELETEWhitelabelDomainsDomainIdResponse204 },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Delete an authenticated domain.',
      description: '**This endpoint allows you to delete an authenticated domain.**',
      operationId: 'DELETE_whitelabel-domains-domain_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/whitelabel/domains/:domain_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.PATCHWhitelabelDomainsDomainIdParams,
    headers: WhitelabelModel.PATCHWhitelabelDomainsDomainIdHeaders,
    body: WhitelabelModel.PATCHWhitelabelDomainsDomainIdBody,
    response: { 200: 'DomainAuthentication200Response' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Update an authenticated domain',
      description:
        '**This endpoint allows you to update the settings for an authenticated domain.**',
      operationId: 'PATCH_whitelabel-domains-domain_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/domains/:domain_id/subuser', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelDomainsDomainIdSubuserParams,
    body: WhitelabelModel.POSTWhitelabelDomainsDomainIdSubuserBody,
    response: { 201: 'DomainAuthenticationDomainSpf' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Associate an authenticated domain with a given user.',
      description:
        "**This endpoint allows you to associate a specific authenticated domain with a subuser.**\n\nAuthenticated domains can be associated with (i.e. assigned to) subusers from a parent account. This functionality allows subusers to send mail using their parent's domain authentication. To associate an authenticated domain with a subuser, the parent account must first authenticate and validate the domain. The parent may then associate the authenticated domain via the subuser management tools.",
      operationId: 'POST_whitelabel-domains-domain_id-subuser',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/domains/:domain_id/ips', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelDomainsIdIpsParams,
    headers: WhitelabelModel.POSTWhitelabelDomainsIdIpsHeaders,
    body: WhitelabelModel.POSTWhitelabelDomainsIdIpsBody,
    response: { 200: 'DomainAuthenticationDomainSpf' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Add an IP to an authenticated domain',
      description: '**This endpoint allows you to add an IP address to an authenticated domain.**',
      operationId: 'POST_whitelabel-domains-id-ips',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/domains/:domain_id/ips/:ip', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.DELETEWhitelabelDomainsIdIpsIpParams,
    headers: WhitelabelModel.DELETEWhitelabelDomainsIdIpsIpHeaders,
    response: { 200: 'DomainAuthenticationDomainSpf' },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Remove an IP from an authenticated domain.',
      description:
        "**This endpoint allows you to remove an IP address from that domain's authentication.**",
      operationId: 'DELETE_whitelabel-domains-id-ips-ip',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/domains/:domain_id/validate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelDomainsIdValidateParams,
    headers: WhitelabelModel.POSTWhitelabelDomainsIdValidateHeaders,
    response: {
      200: WhitelabelModel.POSTWhitelabelDomainsIdValidateResponse200,
      500: WhitelabelModel.POSTWhitelabelDomainsIdValidateResponse500,
    },
    detail: {
      tags: ['Domain Authentication'],
      summary: 'Validate a domain authentication.',
      description:
        '**This endpoint allows you to validate an authenticated domain. If it fails, it will return an error message describing why the domain could not be validated.**',
      operationId: 'POST_whitelabel-domains-id-validate',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/ips', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelIpsQuery,
    headers: WhitelabelModel.GETWhitelabelIpsHeaders,
    response: { 200: WhitelabelModel.GETWhitelabelIpsResponse200 },
    detail: {
      tags: ['Reverse DNS'],
      summary: 'Retrieve all reverse DNS records',
      description:
        '**This endpoint allows you to retrieve all of the Reverse DNS records created by this account.**\n\nYou may include a search key by using the `ip` query string parameter. This enables you to perform a prefix search for a given IP segment (e.g., `?ip="192."`).\n\nUse the `limit` query string parameter to reduce the number of records returned. All records will be returned if you have fewer records than the specified limit.\n\nThe `offset` query string parameter allows you to specify a non-zero index from which records will be returned. For example, if you have ten records, `?offset=5` will return the last five records (at indexes 5 through 9). The list starts at index zero.',
      operationId: 'GET_whitelabel-ips',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/ips', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WhitelabelModel.POSTWhitelabelIpsHeaders,
    body: WhitelabelModel.POSTWhitelabelIpsBody,
    response: { 201: 'ReverseDns' },
    detail: {
      tags: ['Reverse DNS'],
      summary: 'Set up reverse DNS',
      description: '**This endpoint allows you to set up reverse DNS.**',
      operationId: 'POST_whitelabel-ips',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/ips/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.GETWhitelabelIpsIdParams,
    headers: WhitelabelModel.GETWhitelabelIpsIdHeaders,
    response: { 200: 'ReverseDns' },
    detail: {
      tags: ['Reverse DNS'],
      summary: 'Retrieve a reverse DNS record',
      description:
        '**This endpoint allows you to retrieve a reverse DNS record.**\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'GET_whitelabel-ips-id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/ips/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.DELETEWhitelabelIpsIdParams,
    headers: WhitelabelModel.DELETEWhitelabelIpsIdHeaders,
    response: { 204: WhitelabelModel.DELETEWhitelabelIpsIdResponse204 },
    detail: {
      tags: ['Reverse DNS'],
      summary: 'Delete a reverse DNS record',
      description:
        '**This endpoint allows you to delete a reverse DNS record.**\n\nA call to this endpoint will respond with a 204 status code if the deletion was successful.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'DELETE_whitelabel-ips-id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/ips/:id/validate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelIpsIdValidateParams,
    headers: WhitelabelModel.POSTWhitelabelIpsIdValidateHeaders,
    response: {
      200: WhitelabelModel.POSTWhitelabelIpsIdValidateResponse200,
      404: WhitelabelModel.POSTWhitelabelIpsIdValidateResponse404,
      500: WhitelabelModel.POSTWhitelabelIpsIdValidateResponse500,
    },
    detail: {
      tags: ['Reverse DNS'],
      summary: 'Validate a reverse DNS record',
      description:
        '**This endpoint allows you to validate a reverse DNS record.**\n\nAlways check the `valid` property of the response’s `validation_results.a_record` object. This field will indicate whether it was possible to validate the reverse DNS record. If the `validation_results.a_record.valid` is `false`, this indicates only that Twilio SendGrid could not determine the validity your reverse DNS record — it may still be valid.\n\nIf validity couldn’t be determined, you can check the value of `validation_results.a_record.reason` to find out why.\n\nYou can retrieve the IDs associated with all your reverse DNS records using the "Retrieve all reverse DNS records" endpoint.',
      operationId: 'POST_whitelabel-ips-id-validate',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/links', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelLinksQuery,
    headers: WhitelabelModel.GETWhitelabelLinksHeaders,
    response: { 200: WhitelabelModel.GETWhitelabelLinksResponse200 },
    detail: {
      tags: ['Link branding'],
      summary: 'Retrieve all branded links',
      description:
        '**This endpoint allows you to retrieve all branded links**.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/links', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WhitelabelModel.POSTWhitelabelLinksHeaders,
    body: WhitelabelModel.POSTWhitelabelLinksBody,
    response: { 201: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: 'Create a branded link',
      description:
        '**This endpoint allows you to create a new branded link.**\n\nTo create the link branding, supply the root domain and, optionally, the subdomain — these go into separate fields in your request body. The root domain should match your FROM email address. If you provide a  subdomain, it must be different from the subdomain you used for authenticating your domain.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'POST_whitelabel-links',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/links/default', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelLinksDefaultQuery,
    headers: WhitelabelModel.GETWhitelabelLinksDefaultHeaders,
    response: { 200: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: 'Retrieve the default branded link',
      description:
        '**This endpoint allows you to retrieve the default branded link.**\n\nThe default branded link is the actual URL to be used when sending messages. If you have more than one branded link, the default is determined by the following order:\n\n* The validated branded link marked as `default` (set when you call the "Create a branded link" endpoint or by calling the "Update a branded link" endpoint on an existing link)\n* Legacy branded links (migrated from the whitelabel wizard)\n* Default SendGrid-branded links (i.e., `100.ct.sendgrid.net`)\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links-default',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/links/subuser', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.GETWhitelabelLinksSubuserQuery,
    response: { 200: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: "Retrieve a subuser's branded link",
      description:
        "**This endpoint allows you to retrieve the branded link associated with a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and then validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
      operationId: 'GET_whitelabel-links-subuser',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/links/subuser', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhitelabelModel.DELETEWhitelabelLinksSubuserQuery,
    response: { 204: WhitelabelModel.DELETEWhitelabelLinksSubuserResponse204 },
    detail: {
      tags: ['Link branding'],
      summary: 'Disassociate a branded link from a subuser',
      description:
        "**This endpoint allows you to take a branded link away from a subuser.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).\n\nYour request will receive a response with a 204 status code if the disassociation was successful.",
      operationId: 'DELETE_whitelabel-links-subuser',
      security: [{ Authorization: [] }],
    },
  })
  .get('/whitelabel/links/:link_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.GETWhitelabelLinksIdParams,
    headers: WhitelabelModel.GETWhitelabelLinksIdHeaders,
    response: { 200: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: 'Retrieve a branded link',
      description:
        '**This endpoint allows you to retrieve a specific branded link by providing its ID.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'GET_whitelabel-links-id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/whitelabel/links/:link_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.DELETEWhitelabelLinksIdParams,
    headers: WhitelabelModel.DELETEWhitelabelLinksIdHeaders,
    response: { 204: WhitelabelModel.DELETEWhitelabelLinksIdResponse204 },
    detail: {
      tags: ['Link branding'],
      summary: 'Delete a branded link',
      description:
        '**This endpoint allows you to delete a branded link.**\n\nYour request will receive a response with a 204 status code if the deletion was successful. The call does not return the link\'s details, so if you wish to record these make sure you call the  "Retrieve a branded link" endpoint *before* you request its deletion.\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'DELETE_whitelabel-links-id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/whitelabel/links/:link_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.PATCHWhitelabelLinksIdParams,
    headers: WhitelabelModel.PATCHWhitelabelLinksIdHeaders,
    body: WhitelabelModel.PATCHWhitelabelLinksIdBody,
    response: { 200: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: 'Update a branded link',
      description:
        "**This endpoint allows you to update a specific branded link. You can use this endpoint to change a branded link's default status.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.",
      operationId: 'PATCH_whitelabel-links-id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/links/:link_id/validate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelLinksIdValidateParams,
    headers: WhitelabelModel.POSTWhitelabelLinksIdValidateHeaders,
    response: {
      200: WhitelabelModel.POSTWhitelabelLinksIdValidateResponse200,
      500: WhitelabelModel.POSTWhitelabelLinksIdValidateResponse500,
    },
    detail: {
      tags: ['Link branding'],
      summary: 'Validate a branded link',
      description:
        '**This endpoint allows you to validate a branded link.**\n\nYou can submit this request as one of your subusers if you include their ID in the `on-behalf-of` header in the request.',
      operationId: 'POST_whitelabel-links-id-validate',
      security: [{ Authorization: [] }],
    },
  })
  .post('/whitelabel/links/:link_id/subuser', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WhitelabelModel.POSTWhitelabelLinksLinkIdSubuserParams,
    body: WhitelabelModel.POSTWhitelabelLinksLinkIdSubuserBody,
    response: { 200: 'LinkBranding200Response' },
    detail: {
      tags: ['Link branding'],
      summary: 'Associate a branded link with a subuser',
      description:
        "**This endpoint allows you to associate a branded link with a subuser account.**\n\nLink branding can be associated with subusers from the parent account. This functionality allows subusers to send mail using their parent's link branding. To associate link branding, the parent account must first create a branded link and validate it. The parent may then associate that branded link with a subuser via the API or the [Subuser Management page of the Twilio SendGrid App](https://app.sendgrid.com/settings/subusers).",
      operationId: 'POST_whitelabel-links-link_id-subuser',
      security: [{ Authorization: [] }],
    },
  })
