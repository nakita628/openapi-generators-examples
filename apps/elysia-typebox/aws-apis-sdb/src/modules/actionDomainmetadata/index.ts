import { Elysia, t } from 'elysia'
import { ActionDomainmetadataModel } from './model'

export const actionDomainmetadata = new Elysia()
  .get('/#Action=DomainMetadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDomainmetadataModel.GET_DomainMetadataQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      operationId: 'GET_DomainMetadata',
    },
  })
  .post('/#Action=DomainMetadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionDomainmetadataModel.POST_DomainMetadataQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      operationId: 'POST_DomainMetadata',
    },
  })
