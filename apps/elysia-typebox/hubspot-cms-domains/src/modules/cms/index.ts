import { Elysia, t } from 'elysia'
import {
  CollectionResponseWithTotalDomainSchema,
  DomainSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    CollectionResponseWithTotalDomain: CollectionResponseWithTotalDomainSchema,
    Domain: DomainSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
  })
  .get('/cms/domains/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsDomains202609CmsDomainsV3Query,
    response: { 200: 'CollectionResponseWithTotalDomain', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Domains',
      description:
        'Retrieve a list of content domains associated with your HubSpot account. This endpoint allows filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and reviewing the domains configured in your CMS.',
      operationId: 'get-/cms/domains/2026-09_/cms/domains/v3',
      security: [
        { oauth2: ['cms.domains.read'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.domains.write'] },
        { oauth2: ['cms.knowledge_base.settings.read'] },
        { oauth2: ['cms.knowledge_base.settings.write'] },
      ],
    },
  })
  .get('/cms/domains/2026-09/:domainId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsDomains202609DomainIdGetByIdParams,
    response: { 200: 'Domain', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get a single domain',
      description: 'Returns a single domains with the id specified.',
      operationId: 'get-/cms/domains/2026-09/{domainId}_getById',
      security: [
        { oauth2: ['cms.domains.read'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.domains.write'] },
        { oauth2: ['cms.knowledge_base.settings.read'] },
        { oauth2: ['cms.knowledge_base.settings.write'] },
      ],
    },
  })
