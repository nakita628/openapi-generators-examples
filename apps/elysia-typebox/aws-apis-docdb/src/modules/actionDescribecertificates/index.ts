import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribecertificatesModel } from './model'

export const actionDescribecertificates = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecertificatesModel.GET_DescribeCertificatesQuery,
    headers: ActionDescribecertificatesModel.GET_DescribeCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.',
      operationId: 'GET_DescribeCertificates',
    },
  })
  .post('/#Action=DescribeCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecertificatesModel.POST_DescribeCertificatesQuery,
    headers: ActionDescribecertificatesModel.POST_DescribeCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.',
      operationId: 'POST_DescribeCertificates',
    },
  })
