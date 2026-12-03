import { Elysia, t } from 'elysia'
import { V2Model } from './model'

export const v2 = new Elysia()
  .post('/v2/providers/addon-matomo/resources', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['all'], summary: 'Create Matomo addon', operationId: 'createMatomo' },
  })
  .delete('/v2/providers/addon-matomo/resources/:matomoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteMatomoParams,
    response: { default: t.Void() },
    detail: { tags: ['all'], summary: 'Delete Matomo addon', operationId: 'deleteMatomo' },
  })
