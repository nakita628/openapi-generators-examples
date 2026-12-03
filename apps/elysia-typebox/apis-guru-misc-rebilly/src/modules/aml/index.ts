import { Elysia } from 'elysia'
import { AMLSchema, LinkSchema, SelfLinkSchema } from '../../components/schemas'
import { AmlModel } from './model'

export const aml = new Elysia()
  .model({ AML: AMLSchema, Link: LinkSchema, SelfLink: SelfLinkSchema })
  .get('/aml', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AmlModel.GetAmlEntryQuery,
    headers: AmlModel.GetAmlEntryHeaders,
    response: { 200: AmlModel.GetAmlEntryResponse200 },
    detail: {
      tags: ['AML'],
      summary: 'Search PEP/Sanctions/Adverse Media lists',
      description:
        'Search multiple PEP/Sanctions/Adverse Media lists with first and last name to find any blocklisted identities.\nPerforms a fuzzy search including soundex. Not all fields are guaranteed to be filled.\n',
      operationId: 'GetAmlEntry',
    },
  })
