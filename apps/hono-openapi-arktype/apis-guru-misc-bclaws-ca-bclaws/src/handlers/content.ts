import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const contentHandler = new Hono()
  .get(
    '/content/:aspectId',
    describeRoute({
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        "Describes the documents and directories available within a specific 'aspect' (content group) of the BCLaws library",
      tags: ['content'],
    }),
    validator(
      'param',
      type({
        aspectId:
          "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/:aspectId/:civixDocumentId',
    describeRoute({
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Lists the metadata available for the specified index or directory from the BCLaws legislative respository',
      tags: ['content'],
    }),
    validator(
      'param',
      type({
        aspectId:
          "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
        civixDocumentId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
