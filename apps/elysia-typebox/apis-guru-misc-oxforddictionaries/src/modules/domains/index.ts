import { Elysia, t } from 'elysia'
import { UtilityLabelsSchema } from '../../components/schemas'
import { DomainsModel } from './model'

export const domains = new Elysia()
  .model({ UtilityLabels: UtilityLabelsSchema })
  .get('/domains/:source_domains_language/:target_domains_language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsBySource_domains_languageByTarget_domains_languageParams,
    headers: DomainsModel.getDomainsBySource_domains_languageByTarget_domains_languageHeaders,
    response: { 200: 'UtilityLabels', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available domains in a bilingual dataset',
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given bilingual language dataset.\n',
      operationId: 'getDomainsBySource_domains_languageByTarget_domains_language',
    },
  })
  .get('/domains/:source_domains_language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainsModel.getDomainsBySource_domains_languageParams,
    headers: DomainsModel.getDomainsBySource_domains_languageHeaders,
    response: { 200: 'UtilityLabels', 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available domains in a monolingual dataset',
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given monolingual language dataset.\n',
      operationId: 'getDomainsBySource_domains_language',
    },
  })
