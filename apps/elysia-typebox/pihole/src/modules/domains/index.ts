import { Elysia, t } from 'elysia'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .get('/domains/:type/:kind/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.get_domainParams,
    detail: { tags: [], operationId: 'get_domain' },
  })
  .put('/domains/:type/:kind/:domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.replace_domainParams,
    body: DomainsModel.replace_domainBody,
    response: {
      200: DomainsModel.replace_domainResponse200,
      400: DomainsModel.replace_domainResponse400,
      401: DomainsModel.replace_domainResponse401,
    },
    detail: {
      tags: ['Domain management'],
      summary: 'Replace domain',
      description:
        'Items may be updated by replacing them. `{type}`, `{kind}`, and `{domain}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n\nYou can move existing domains to another list type/kind by `PUT`ting the domain to the new destination by specifying the optional fields `type` and `kind`.\nExample:\nUse `PUT allow/exact/abc.com` with `type="deny", kind="exact"` to change `abc.com` from exact denied to exact allowed. Make sure to always specify *both* values.\n\nWhen adding/replacing a regular expression, ensure that `{domain}` is properly URI-escaped.\n',
      operationId: 'replace_domain',
    },
  })
  .delete('/domains/:type/:kind/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.delete_domainParams,
    response: {
      204: t.Void(),
      400: DomainsModel.delete_domainResponse400,
      401: DomainsModel.delete_domainResponse401,
      404: DomainsModel.delete_domainResponse404,
    },
    detail: {
      tags: ['Domain management'],
      summary: 'Delete domain',
      description: '*Note:* There will be no content on success.\n',
      operationId: 'delete_domain',
    },
  })
  .get('/domains/:type/:kind', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.get_type_kind_domainsParams,
    detail: { tags: [], operationId: 'get_type_kind_domains' },
  })
  .post('/domains/:type/:kind', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.add_domainParams,
    body: DomainsModel.add_domainBody,
    response: {
      201: DomainsModel.add_domainResponse201,
      400: DomainsModel.add_domainResponse400,
      401: DomainsModel.add_domainResponse401,
    },
    detail: {
      tags: ['Domain management'],
      summary: 'Add new domain',
      description:
        'Creates a new domain in the `domains` object. This may be either an exact domain or a regex, depending on `{kind}`.\nBoth `{type}` and `{kind}` are mandatory for this endpoint.\nThe `{domain}` itself is specified in the request body (POST JSON).\n\nOn success, a new resource is created at `/domains/{type}/{kind}/{domain}`.\n\nThe `database_error` with message `The item is already present` error indicates that the same entry (`domain`, `type`, `kind`) already exists.\n\nWhen adding a regular expression, ensure the request body is properly JSON-escaped.\n',
      operationId: 'add_domain',
    },
  })
  .get('/domains/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.get_type_domainsParams,
    detail: { tags: [], operationId: 'get_type_domains' },
  })
  .get('/domains', () => { throw new Error('Not implemented') }, { detail: { tags: [], operationId: 'get_domains' } })
