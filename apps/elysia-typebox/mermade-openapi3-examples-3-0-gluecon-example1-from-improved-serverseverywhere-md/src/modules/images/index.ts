import { Elysia, t } from 'elysia'
import { ImagesModel } from './model'

export const images = new Elysia()
  .get('/images/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.getImagesByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'getImagesByFilename' },
  })
  .put('/images/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.putImagesByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'putImagesByFilename' },
  })
  .delete('/images/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.deleteImagesByFilenameParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'deleteImagesByFilename' },
  })
