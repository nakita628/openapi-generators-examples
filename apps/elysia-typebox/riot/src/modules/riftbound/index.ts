import { Elysia, t } from 'elysia'
import {
  RiftboundContentV1CardArtDTOSchema,
  RiftboundContentV1CardDTOSchema,
  RiftboundContentV1CardStatsDTOSchema,
  RiftboundContentV1RiftboundContentDTOSchema,
  RiftboundContentV1SetDTOSchema,
} from '../../components/schemas'
import { RiftboundModel } from './model'

export const riftbound = new Elysia()
  .model({
    RiftboundContentV1CardArtDTO: RiftboundContentV1CardArtDTOSchema,
    RiftboundContentV1CardDTO: RiftboundContentV1CardDTOSchema,
    RiftboundContentV1CardStatsDTO: RiftboundContentV1CardStatsDTOSchema,
    RiftboundContentV1RiftboundContentDTO: RiftboundContentV1RiftboundContentDTOSchema,
    RiftboundContentV1SetDTO: RiftboundContentV1SetDTOSchema,
  })
  .get('/riftbound/content/v1/contents', ({ query }) => { throw new Error('Not implemented') }, {
    query: RiftboundModel.riftboundContentV1GetContentQuery,
    response: {
      200: 'RiftboundContentV1RiftboundContentDTO',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['riftbound-content-v1'],
      summary: 'Get riftbound content',
      description: 'Get riftbound content',
      operationId: 'riftbound-content-v1.getContent',
    },
  })
